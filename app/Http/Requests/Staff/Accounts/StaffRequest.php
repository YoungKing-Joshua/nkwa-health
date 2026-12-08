<?php

namespace App\Http\Requests\Staff\Accounts;

use App\Enums\Role;
use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

/**
 * Validates creating and editing a staff account.
 * A FormRequest runs authorize() and rules() before the controller method is called.
 */
class StaffRequest extends FormRequest
{
    public function authorize(): bool
    {
        // On update the route has a {staff} user; on create it does not.
        $staff = $this->staff();

        return $staff
            ? $this->user()->can('update', $staff)
            : $this->user()->can('create', User::class);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $staff = $this->staff();

        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($staff?->id)],
            'role' => ['required', Rule::enum(Role::class)],
            'specialty' => ['nullable', 'string', 'max:255'],
            // Password is required for new accounts, optional (leave blank to keep) when editing.
            'password' => [$staff ? 'nullable' : 'required', 'string', Password::default()],
        ];
    }

    /**
     * The staff member being edited (null when creating a new one).
     */
    private function staff(): ?User
    {
        $staff = $this->route('staff');

        return $staff instanceof User ? $staff : null;
    }

    /**
     * An admin cannot change their own role (prevents locking everyone out).
     *
     * @return array<int, callable>
     */
    public function after(): array
    {
        return [
            function ($validator) {
                $staff = $this->staff();

                if ($staff && $staff->is($this->user()) && $this->input('role') !== $staff->role->value) {
                    $validator->errors()->add('role', 'You cannot change your own role.');
                }
            },
        ];
    }
}
