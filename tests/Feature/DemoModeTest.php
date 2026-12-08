<?php

namespace Tests\Feature;

use App\Enums\Role;
use App\Models\Patient;
use App\Models\User;
use Database\Seeders\UserSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

/**
 * Demo mode (APP_DEMO) must add one-click logins and a few locks, and must change nothing when it is off.
 */
class DemoModeTest extends TestCase
{
    use RefreshDatabase;

    private function demoOn(): void
    {
        config(['demo.enabled' => true]);
    }

    private function staffPayload(): array
    {
        return [
            'name' => 'Dr Ama Mensah',
            'email' => 'ama@example.test',
            'role' => 'doctor',
            'specialty' => 'Paediatrics',
            'password' => 'a-long-password-1',
        ];
    }

    public function test_proxy_trust_is_off_unless_configured(): void
    {
        $this->assertNull(config('demo.trusted_proxies'));
    }

    // ---- Normal mode (flag off, the default) -------------------------------------------------

    public function test_demo_mode_is_off_by_default(): void
    {
        $this->assertFalse(config('demo.enabled'));
    }

    public function test_normal_mode_offers_no_demo_login(): void
    {
        $this->seed(UserSeeder::class);

        $this->get(route('login'))->assertInertia(fn (Assert $page) => $page
            ->component('auth/login')
            ->where('demoAccounts', null));

        $this->post(route('demo.login', 'admin'))->assertNotFound();
        $this->assertGuest();
    }

    public function test_normal_mode_still_allows_staff_creation_and_password_changes(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)->post(route('staff.store'), $this->staffPayload())->assertRedirect(route('staff.index'));
        $this->assertDatabaseHas('users', ['email' => 'ama@example.test']);

        $this->actingAs($admin)->put(route('user-password.update'), [
            'current_password' => 'password',
            'password' => 'new-password',
            'password_confirmation' => 'new-password',
        ])->assertSessionHasNoErrors();
        $this->assertTrue(password_verify('new-password', $admin->fresh()->password));
    }

    // ---- Demo mode ---------------------------------------------------------------------------

    public function test_login_page_lists_one_button_per_role_in_demo_mode(): void
    {
        $this->demoOn();

        $this->get(route('login'))->assertInertia(fn (Assert $page) => $page
            ->component('auth/login')
            ->has('demoAccounts', 3)
            ->where('demoAccounts.0.role', 'admin')
            ->where('demoAccounts.1.role', 'doctor')
            ->where('demoAccounts.2.role', 'receptionist')
            // Only labels: no emails or passwords are sent to the browser.
            ->missing('demoAccounts.0.email'));
    }

    public function test_each_demo_button_signs_in_the_matching_sample_account(): void
    {
        $this->demoOn();
        $this->seed(UserSeeder::class);

        foreach ([Role::Admin, Role::Doctor, Role::Receptionist] as $role) {
            $this->post(route('demo.login', $role->value))->assertRedirect(route('dashboard'));
            $this->assertSame($role, auth()->user()->role);
            $this->assertStringEndsWith('@nkwa.test', auth()->user()->email);
            auth()->logout();
        }
    }

    public function test_demo_login_with_an_unknown_role_is_not_found(): void
    {
        $this->demoOn();
        $this->seed(UserSeeder::class);

        $this->post(route('demo.login', 'superuser'))->assertNotFound();
        $this->assertGuest();
    }

    public function test_demo_login_without_seeded_accounts_explains_itself(): void
    {
        $this->demoOn();

        $this->post(route('demo.login', 'admin'))->assertRedirect(route('login'))->assertSessionHasErrors('email');
        $this->assertGuest();
    }

    public function test_demo_login_is_for_guests_only(): void
    {
        $this->demoOn();
        $this->seed(UserSeeder::class);

        $this->actingAs(User::where('email', 'doctor1@nkwa.test')->first())
            ->post(route('demo.login', 'admin'))
            ->assertRedirect();
        $this->assertSame('doctor1@nkwa.test', auth()->user()->email);
    }

    public function test_demo_mode_blocks_creating_staff(): void
    {
        $this->demoOn();
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)->get(route('staff.create'))->assertRedirect(route('dashboard'));
        $this->actingAs($admin)->post(route('staff.store'), $this->staffPayload())->assertRedirect();

        $this->assertDatabaseMissing('users', ['email' => 'ama@example.test']);
        $this->assertSame(1, User::count());
    }

    public function test_demo_mode_blocks_editing_staff_accounts(): void
    {
        $this->demoOn();
        $admin = User::factory()->admin()->create();
        $doctor = User::factory()->doctor()->create(['name' => 'Dr Original']);

        $this->actingAs($admin)->put(route('staff.update', $doctor), [
            ...$this->staffPayload(), 'email' => $doctor->email, 'name' => 'Changed', 'password' => 'hijacked-pass-9',
        ])->assertRedirect();

        $this->assertSame('Dr Original', $doctor->fresh()->name);
        $this->assertFalse(password_verify('hijacked-pass-9', $doctor->fresh()->password));
    }

    public function test_demo_mode_blocks_password_and_profile_changes_with_a_friendly_message(): void
    {
        $this->demoOn();
        $user = User::factory()->receptionist()->create();
        $originalHash = $user->password;

        $response = $this->actingAs($user)->from(route('security.edit'))->put(route('user-password.update'), [
            'current_password' => 'password',
            'password' => 'new-password',
            'password_confirmation' => 'new-password',
        ]);

        $response->assertRedirect(route('security.edit'));
        $this->assertSame($originalHash, $user->fresh()->password);

        $this->actingAs($user)->patch(route('profile.update'), ['name' => 'Renamed', 'email' => 'renamed@example.test']);
        $this->assertNotSame('renamed@example.test', $user->fresh()->email);
    }

    public function test_demo_mode_blocks_two_factor_changes_and_answers_json_with_the_message(): void
    {
        $this->demoOn();
        $user = User::factory()->admin()->create();

        $this->actingAs($user)->postJson('/user/two-factor-authentication')
            ->assertForbidden()
            ->assertJson(['message' => config('demo.message')]);

        $this->assertNull($user->fresh()->two_factor_secret);
    }

    public function test_demo_mode_blocks_password_resets(): void
    {
        $this->demoOn();
        $user = User::factory()->admin()->create();

        $this->post(route('password.update'), [
            'token' => 'x', 'email' => $user->email, 'password' => 'new-password', 'password_confirmation' => 'new-password',
        ]);

        $this->assertFalse(password_verify('new-password', $user->fresh()->password));
    }

    public function test_everything_else_works_normally_in_demo_mode(): void
    {
        $this->demoOn();
        $receptionist = User::factory()->receptionist()->create();

        $this->actingAs($receptionist)->post(route('patients.store'), [
            'first_name' => 'Efua', 'last_name' => 'Boateng', 'date_of_birth' => '1990-04-12',
            'sex' => 'female', 'phone' => '+233 20 555 0101',
        ])->assertRedirect();
        $this->assertSame(1, Patient::count());

        $this->actingAs($receptionist)->get(route('patients.index'))->assertOk();
        $this->actingAs(User::factory()->admin()->create())->get(route('staff.index'))->assertOk();
    }
}
