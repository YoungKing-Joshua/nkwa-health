<?php

namespace App\Policies;

use App\Enums\Role;
use App\Models\User;

/**
 * Policies hold the "who is allowed to do what" rules for one model.
 * Laravel finds this class automatically because it is named <Model>Policy.
 * Controllers call them with $this->authorize('update', $user) or Gate checks.
 */
class UserPolicy
{
    // Staff accounts are managed by admins only.
    public function viewAny(User $user): bool
    {
        return $user->role === Role::Admin;
    }

    public function create(User $user): bool
    {
        return $user->role === Role::Admin;
    }

    public function update(User $user, User $target): bool
    {
        return $user->role === Role::Admin;
    }
}
