<?php

namespace App\Http\Middleware;

use App\Enums\Role;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Route middleware: only let users with one of the given roles through.
 *
 * Usage in routes:  ->middleware('role:admin,doctor')
 * The alias "role" is registered in bootstrap/app.php.
 */
class EnsureUserHasRole
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        $allowed = collect($roles)->map(fn (string $role) => Role::from($role));

        abort_unless($user && $allowed->contains($user->role), 403);

        return $next($request);
    }
}
