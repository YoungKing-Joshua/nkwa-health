<?php

namespace App\Http\Controllers\Staff;

use App\Enums\Sex;
use App\Http\Controllers\Controller;
use App\Http\Requests\Staff\Patients\PatientRequest;
use App\Http\Resources\Staff\AppointmentResource;
use App\Models\Patient;
use App\Models\VisitNote;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PatientController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Patient::class);

        $patients = Patient::query()
            ->search($request->query('q'))
            ->orderBy('last_name')
            ->orderBy('first_name')
            ->paginate(15)
            ->withQueryString(); // keep ?q=... on the pagination links

        return Inertia::render('staff/patients/index', [
            'patients' => $patients,
            'search' => (string) $request->query('q', ''),
        ]);
    }

    /**
     * Small JSON search used by the patient picker on the appointment form.
     */
    public function lookup(Request $request): JsonResponse
    {
        $this->authorize('viewAny', Patient::class);

        $patients = Patient::search($request->query('q'))
            ->orderBy('last_name')
            ->limit(8)
            ->get(['id', 'first_name', 'last_name', 'patient_number', 'date_of_birth']);

        return response()->json($patients->map(fn (Patient $p) => [
            'id' => $p->id,
            'full_name' => $p->full_name,
            'patient_number' => $p->patient_number,
            'age' => $p->age,
        ]));
    }

    public function create(): Response
    {
        $this->authorize('create', Patient::class);

        return Inertia::render('staff/patients/form', ['patient' => null, 'sexes' => Sex::options()]);
    }

    public function store(PatientRequest $request): RedirectResponse
    {
        $patient = Patient::create($request->validated());

        $this->toast('Patient registered.');

        return to_route('patients.show', $patient);
    }

    // {patient} in the URL is turned into a Patient model by Laravel (route model binding).
    public function show(Request $request, Patient $patient): Response
    {
        $this->authorize('view', $patient);

        $appointments = $patient->appointments()
            ->with('doctor')
            ->latest('starts_at')
            ->limit(20)
            ->get();

        // Clinical notes are only sent to users allowed to read them (not receptionists).
        $visitNotes = $request->user()->can('viewAny', VisitNote::class)
            ? $patient->visitNotes()->with('doctor:id,name')->latest()->limit(20)->get()->map(fn (VisitNote $note) => [
                'appointment_id' => $note->appointment_id,
                'date' => $note->created_at->format('Y-m-d'),
                'doctor' => $note->doctor->name,
                'complaint' => $note->complaint,
                'diagnosis' => $note->diagnosis,
            ])
            : null;

        return Inertia::render('staff/patients/show', [
            'patient' => $patient,
            'appointments' => AppointmentResource::collection($appointments)->resolve(),
            'visitNotes' => $visitNotes,
        ]);
    }

    public function edit(Patient $patient): Response
    {
        $this->authorize('update', $patient);

        return Inertia::render('staff/patients/form', ['patient' => $patient, 'sexes' => Sex::options()]);
    }

    public function update(PatientRequest $request, Patient $patient): RedirectResponse
    {
        $patient->update($request->validated());

        $this->toast('Patient updated.');

        return to_route('patients.show', $patient);
    }
}
