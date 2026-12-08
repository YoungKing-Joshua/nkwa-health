<?php

namespace App\Policies;

use App\Models\Appointment;
use App\Models\User;

/**
 * Who can do what with appointments:
 *  - admin + receptionist: book, reschedule, cancel anything (the front desk runs the diary)
 *  - doctor: sees and may cancel only their own appointments
 */
class AppointmentPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Appointment $appointment): bool
    {
        return ! $user->isDoctor() || $appointment->doctor_id === $user->id;
    }

    public function create(User $user): bool
    {
        return ! $user->isDoctor();
    }

    // "update" covers rescheduling. Finished or cancelled appointments are locked.
    public function update(User $user, Appointment $appointment): bool
    {
        return ! $user->isDoctor() && $appointment->isScheduled();
    }

    public function cancel(User $user, Appointment $appointment): bool
    {
        return $appointment->isScheduled() && $this->view($user, $appointment);
    }
}
