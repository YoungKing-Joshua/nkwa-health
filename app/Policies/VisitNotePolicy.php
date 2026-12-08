<?php

namespace App\Policies;

use App\Enums\AppointmentStatus;
use App\Models\Appointment;
use App\Models\User;
use App\Models\VisitNote;

/**
 * Clinical notes are private to clinical staff:
 *  - doctors and admins can read notes;
 *  - receptionists cannot see them at all;
 *  - only the appointment's own doctor can write or edit a note.
 */
class VisitNotePolicy
{
    // Used for the "visit history" on a patient's page.
    public function viewAny(User $user): bool
    {
        return $user->isDoctor() || $user->isAdmin();
    }

    public function view(User $user, VisitNote $note): bool
    {
        return $this->viewAny($user);
    }

    /**
     * May this user write a note for this appointment? (Policy methods can take extra arguments.)
     */
    public function create(User $user, Appointment $appointment): bool
    {
        return $user->isDoctor()
            && $appointment->doctor_id === $user->id
            && $appointment->status !== AppointmentStatus::Cancelled
            // Can't write up a visit that hasn't happened yet (today's visits are fine).
            && $appointment->starts_at->lte(now()->endOfDay());
    }

    public function update(User $user, VisitNote $note): bool
    {
        return $user->isDoctor() && $note->doctor_id === $user->id;
    }
}
