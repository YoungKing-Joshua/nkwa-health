<?php

namespace App\Policies;

use App\Models\AppointmentRequest;
use App\Models\User;

/**
 * The front desk (admin + receptionist) handles website requests. Doctors do not.
 */
class AppointmentRequestPolicy
{
    public function viewAny(User $user): bool
    {
        return ! $user->isDoctor();
    }

    // Confirming (booking) and declining both count as "handling" a pending request.
    public function update(User $user, AppointmentRequest $request): bool
    {
        return ! $user->isDoctor() && $request->isPending();
    }
}
