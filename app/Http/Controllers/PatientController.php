<?php

namespace App\Http\Controllers;

use App\Enums\Sex;
use App\Http\Requests\Patients\PatientRequest;
use App\Http\Resources\AppointmentResource;
use App\Models\Patient;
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

        return Inertia::render('patients/index', [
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

        return Inertia::render('patients/form', ['patient' => null, 'sexes' => Sex::options()]);
    }

    public function store(PatientRequest $request): RedirectResponse
    {
        $patient = Patient::create($request->validated());

        $this->toast('Patient registered.');

        return to_route('patients.show', $patient);
    }

    // {patient} in the URL is turned into a Patient model by Laravel (route model binding).
    public function show(Patient $patient): Response
    {
        $this->authorize('view', $patient);

        $appointments = $patient->appointments()
            ->with('doctor')
            ->latest('starts_at')
            ->limit(20)
            ->get();

        return Inertia::render('patients/show', [
            'patient' => $patient,
            'appointments' => AppointmentResource::collection($appointments)->resolve(),
        ]);
    }

    public function edit(Patient $patient): Response
    {
        $this->authorize('update', $patient);

        return Inertia::render('patients/form', ['patient' => $patient, 'sexes' => Sex::options()]);
    }

    public function update(PatientRequest $request, Patient $patient): RedirectResponse
    {
        $patient->update($request->validated());

        $this->toast('Patient updated.');

        return to_route('patients.show', $patient);
    }
}
