<?php

namespace App\Http\Controllers\Staff;

use App\Enums\Role;
use App\Http\Controllers\Controller;
use App\Http\Requests\Staff\Accounts\StaffRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Admin-only management of staff accounts (create / edit / list).
 */
class StaffController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', User::class);

        return Inertia::render('staff/accounts/index', [
            'staff' => User::orderBy('name')->get(['id', 'name', 'email', 'role', 'specialty']),
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', User::class);

        return Inertia::render('staff/accounts/form', ['roles' => Role::options(), 'staff' => null]);
    }

    public function store(StaffRequest $request): RedirectResponse
    {
        // Admin-created accounts are trusted, so mark the email as verified.
        User::create([...$request->validated(), 'email_verified_at' => now()]);

        $this->toast('Staff account created.');

        return to_route('staff.index');
    }

    // {staff} in the route is resolved to a User model automatically (route model binding).
    public function edit(User $staff): Response
    {
        $this->authorize('update', $staff);

        return Inertia::render('staff/accounts/form', [
            'roles' => Role::options(),
            'staff' => $staff->only(['id', 'name', 'email', 'role', 'specialty']),
        ]);
    }

    public function update(StaffRequest $request, User $staff): RedirectResponse
    {
        $data = $request->validated();

        // Blank password means "keep the current one".
        if (blank($data['password'] ?? null)) {
            unset($data['password']);
        }

        $staff->update($data);

        $this->toast('Staff account updated.');

        return to_route('staff.index');
    }
}
