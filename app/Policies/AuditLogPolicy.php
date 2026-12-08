<?php

namespace App\Policies;

use App\Models\User;

/**
 * Only admins may read the audit log. Nobody can edit or delete entries (no such methods).
 */
class AuditLogPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isAdmin();
    }
}
