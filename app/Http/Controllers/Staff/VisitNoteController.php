<?php

namespace App\Http\Controllers\Staff;

use App\Enums\AppointmentStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Staff\VisitNotes\VisitNoteRequest;
use App\Models\Appointment;
use App\Models\VisitNote;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

/**
 * One visit note per appointment. The same two routes handle writing a new
 * note and editing an existing one.
 */
class VisitNoteController extends Controller
{
    public function edit(Request $request, Appointment $appointment): Response
    {
        $note = $appointment->visitNote;
        $user = $request->user();

        // Who may open this page? Readers of notes (doctors/admins), plus the owner when starting a note.
        if ($note) {
            $this->authorize('view', $note);
        } else {
            $this->authorize('create', [VisitNote::class, $appointment]);
        }

        $appointment->load(['patient', 'doctor']);

        return Inertia::render('staff/visit-notes/edit', [
            'appointment' => [
                'id' => $appointment->id,
                'date' => $appointment->starts_at->format('Y-m-d'),
                'time' => $appointment->starts_at->format('H:i'),
                'reason' => $appointment->reason,
                'doctor' => $appointment->doctor->name,
            ],
            'patient' => $appointment->patient->only(['id', 'full_name', 'patient_number', 'age', 'sex', 'allergies', 'medical_history']),
            'note' => $note,
            // Admins can read but not change a note.
            'canEdit' => $note ? $user->can('update', $note) : true,
        ]);
    }

    public function update(VisitNoteRequest $request, Appointment $appointment): RedirectResponse
    {
        // A transaction makes the note and the status change succeed or fail together.
        DB::transaction(function () use ($request, $appointment) {
            VisitNote::updateOrCreate(
                ['appointment_id' => $appointment->id],
                [
                    ...$request->validated(),
                    'patient_id' => $appointment->patient_id,
                    'doctor_id' => $appointment->doctor_id,
                ],
            );

            $appointment->update(['status' => AppointmentStatus::Completed]);
        });

        $this->toast('Visit note saved.');

        return to_route('patients.show', $appointment->patient_id);
    }
}
