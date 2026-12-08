<?php

namespace App\Policies;

use App\Models\Patient;
use App\Models\User;

/**
 * Every clinic role may register, view and edit patients.
 * There is deliberately no delete rule: patient records are never deleted in this MVP.
 * (Any method not defined here is denied by default.)
 */
class PatientPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Patient $patient): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, Patient $patient): bool
    {
        return true;
    }
}
