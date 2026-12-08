<?php

namespace Tests\Feature\Staff;

use App\Enums\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StaffTest extends TestCase
{
    use RefreshDatabase;

    public function test_only_admins_can_view_staff_list(): void
    {
        $this->actingAs(User::factory()->doctor()->create())->get(route('staff.index'))->assertForbidden();
        $this->actingAs(User::factory()->receptionist()->create())->get(route('staff.index'))->assertForbidden();
        $this->actingAs(User::factory()->admin()->create())->get(route('staff.index'))->assertOk();
    }

    public function test_admin_can_create_a_doctor(): void
    {
        $this->actingAs(User::factory()->admin()->create())
            ->post(route('staff.store'), [
                'name' => 'Dr Ama Mensah',
                'email' => 'ama@example.test',
                'role' => 'doctor',
                'specialty' => 'Paediatrics',
                'password' => 'a-long-password-1',
            ])
            ->assertRedirect(route('staff.index'));

        $this->assertDatabaseHas('users', ['email' => 'ama@example.test', 'role' => 'doctor']);
    }

    public function test_admin_cannot_change_their_own_role(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)
            ->put(route('staff.update', $admin), [
                'name' => $admin->name,
                'email' => $admin->email,
                'role' => 'receptionist',
            ])
            ->assertSessionHasErrors('role');

        $this->assertSame(Role::Admin, $admin->fresh()->role);
    }

    public function test_blank_password_keeps_existing_password(): void
    {
        $admin = User::factory()->admin()->create();
        $staff = User::factory()->receptionist()->create();
        $oldHash = $staff->password;

        $this->actingAs($admin)
            ->put(route('staff.update', $staff), [
                'name' => 'Renamed',
                'email' => $staff->email,
                'role' => 'receptionist',
                'password' => '',
            ])
            ->assertRedirect(route('staff.index'));

        $this->assertSame($oldHash, $staff->fresh()->password);
        $this->assertSame('Renamed', $staff->fresh()->name);
    }
}
