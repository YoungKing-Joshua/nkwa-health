<?php

namespace App\Http\Controllers\Staff;

use App\Enums\AppointmentStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Staff\Appointments\AppointmentRequest;
use App\Http\Requests\Staff\Appointments\CancelAppointmentRequest;
use App\Http\Resources\Staff\AppointmentResource;
use App\Models\Appointment;
use App\Models\Patient;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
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
        ]);
    }

    public function create(Request $request): Response
    {
        $this->authorize('create', Appointment::class);

        // Arriving from a patient's page: ?patient=12 pre-selects them.
        $patient = Patient::find($request->integer('patient'));

        return Inertia::render('staff/appointments/form', [
            'appointment' => null,
            'patient' => $patient?->only(['id', 'full_name', 'patient_number']),
            'doctors' => User::doctors()->orderBy('name')->get(['id', 'name']),
            'defaultDate' => $this->dateFromRequest($request)->format('Y-m-d'),
        ]);
    }

    public function store(AppointmentRequest $request): RedirectResponse
    {
        $appointment = Appointment::create([
            ...$request->appointmentData(),
            'patient_id' => (int) $request->input('patient_id'),
            'created_by' => $request->user()->id,
        ]);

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
    public function update(AppointmentRequest $request, Appointment $appointment): RedirectResponse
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
