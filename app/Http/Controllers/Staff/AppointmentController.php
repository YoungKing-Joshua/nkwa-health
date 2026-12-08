<?php

namespace App\Http\Controllers\Staff;

use App\Enums\AppointmentStatus;
use App\Enums\RequestStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Staff\Appointments\CancelAppointmentRequest;
use App\Http\Requests\Staff\Appointments\SaveAppointmentRequest;
use App\Http\Resources\Staff\AppointmentRequestResource;
use App\Http\Resources\Staff\AppointmentResource;
use App\Models\Appointment;
use App\Models\AppointmentRequest;
use App\Models\Patient;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class AppointmentController extends Controller
{
    /**
     * The daily view: all appointments on one date, optionally for one doctor.
     */
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Appointment::class);

        $user = $request->user();
        $date = $this->dateFromRequest($request);

        // Doctors only ever see their own diary; the front desk can filter by doctor.
        $doctorId = $user->isDoctor() ? $user->id : ($request->integer('doctor') ?: null);

        $appointments = Appointment::query()
            ->with(['patient', 'doctor', 'visitNote'])
            ->onDate($date)
            ->forDoctor($doctorId)
            ->orderBy('starts_at')
            ->get();

        return Inertia::render('staff/appointments/index', [
            'date' => $date->format('Y-m-d'),
            'doctorId' => $doctorId,
            'appointments' => AppointmentResource::collection($appointments)->resolve(),
            'doctors' => User::doctors()->orderBy('name')->get(['id', 'name']),
            // Pending requests from the public website, oldest first (front desk only).
            'requests' => $user->can('viewAny', AppointmentRequest::class)
                ? AppointmentRequestResource::collection(
                    AppointmentRequest::query()->where('status', RequestStatus::Pending->value)->oldest()->get()
                )->resolve()
                : [],
        ]);
    }

    public function create(Request $request): Response|RedirectResponse
    {
        $this->authorize('create', Appointment::class);

        // Arriving from a patient's page: ?patient=12 pre-selects them.
        $patient = Patient::find($request->integer('patient'));

        // Arriving from a website request: ?request=7 pre-fills the date, time and reason.
        $websiteRequest = AppointmentRequest::find($request->integer('request'));

        if ($websiteRequest) {
            if (! $request->user()->can('update', $websiteRequest)) {
                $this->toast('That request has already been handled.', 'info');

                return to_route('appointments.index');
            }

            $date = $websiteRequest->preferred_date->format('Y-m-d');
        }

        return Inertia::render('staff/appointments/form', [
            'appointment' => null,
            'patient' => $patient?->only(['id', 'full_name', 'patient_number']),
            'doctors' => User::doctors()->orderBy('name')->get(['id', 'name']),
            'defaultDate' => $date ?? $this->dateFromRequest($request)->format('Y-m-d'),
            'websiteRequest' => $websiteRequest ? [
                ...AppointmentRequestResource::make($websiteRequest)->resolve(),
                'suggested_time' => $websiteRequest->preferred_time->suggestedTime(),
            ] : null,
        ]);
    }

    public function store(SaveAppointmentRequest $request): RedirectResponse
    {
        // A transaction: the booking and the request's "confirmed" status succeed or fail together.
        $appointment = DB::transaction(function () use ($request) {
            $appointment = Appointment::create([
                ...$request->appointmentData(),
                'patient_id' => (int) $request->input('patient_id'),
                'created_by' => $request->user()->id,
            ]);

            // Booking from a website request marks that request as confirmed.
            $websiteRequest = AppointmentRequest::query()
                ->whereKey($request->integer('appointment_request_id'))
                ->where('status', RequestStatus::Pending->value)
                ->first();

            $websiteRequest?->update([
                'status' => RequestStatus::Confirmed,
                'appointment_id' => $appointment->id,
                'handled_by' => $request->user()->id,
                'handled_at' => now(),
            ]);

            return $appointment;
        });

        $this->toast('Appointment booked.');

        return to_route('appointments.index', ['date' => $appointment->starts_at->format('Y-m-d')]);
    }

    public function edit(Appointment $appointment): Response
    {
        $this->authorize('update', $appointment);

        $appointment->load(['patient', 'doctor']);

        return Inertia::render('staff/appointments/form', [
            'appointment' => AppointmentResource::make($appointment)->resolve(),
            'patient' => $appointment->patient->only(['id', 'full_name', 'patient_number']),
            'doctors' => User::doctors()->orderBy('name')->get(['id', 'name']),
            'defaultDate' => $appointment->starts_at->format('Y-m-d'),
        ]);
    }

    /**
     * Rescheduling = updating the doctor / time of an existing appointment.
     */
    public function update(SaveAppointmentRequest $request, Appointment $appointment): RedirectResponse
    {
        $appointment->update($request->appointmentData());

        $this->toast('Appointment rescheduled.');

        return to_route('appointments.index', ['date' => $appointment->starts_at->format('Y-m-d')]);
    }

    public function cancel(CancelAppointmentRequest $request, Appointment $appointment): RedirectResponse
    {
        $appointment->update([
            'status' => AppointmentStatus::Cancelled,
            'cancellation_reason' => $request->input('cancellation_reason'),
        ]);

        $this->toast('Appointment cancelled.');

        return back();
    }

    private function dateFromRequest(Request $request): CarbonImmutable
    {
        $value = $request->query('date');

        // Fall back to today if ?date= is missing or not a valid Y-m-d date.
        if (is_string($value) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $value) === 1) {
            try {
                return CarbonImmutable::createFromFormat('Y-m-d', $value)->startOfDay();
            } catch (\Throwable) {
                // fall through to today
            }
        }

        return CarbonImmutable::today();
    }
}
