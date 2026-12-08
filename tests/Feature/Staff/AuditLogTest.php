<?php

namespace Tests\Feature\Staff;

use App\Models\AuditLog;
use App\Models\Patient;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuditLogTest extends TestCase
{
    use RefreshDatabase;

    public function test_creating_and_updating_a_patient_is_logged_with_the_user(): void
    {
        $user = User::factory()->receptionist()->create();

        $this->actingAs($user)->post(route('patients.store'), [
            'first_name' => 'Efua', 'last_name' => 'Boateng', 'date_of_birth' => '1990-04-12',
            'sex' => 'female', 'phone' => '+233 20 555 0101',
        ]);
        $patient = Patient::firstOrFail();

        $this->actingAs($user)->put(route('patients.update', $patient), [
            'first_name' => 'Efua', 'last_name' => 'Boateng', 'date_of_birth' => '1990-04-12',
            'sex' => 'female', 'phone' => '+233 20 555 9999',
        ]);

        $this->assertSame(2, AuditLog::count());

        $update = AuditLog::where('event', 'updated')->firstOrFail();
        $this->assertSame($user->id, $update->user_id);
        $this->assertSame($patient->id, $update->patient_id);
        $this->assertSame(['phone' => '+233 20 555 0101'], $update->old_values);
        $this->assertSame(['phone' => '+233 20 555 9999'], $update->new_values);
    }

    public function test_saving_without_changes_writes_nothing(): void
    {
        $patient = Patient::factory()->create();
        $count = AuditLog::count();

        $patient->update(['first_name' => $patient->first_name]);

        $this->assertSame($count, AuditLog::count());
    }

    public function test_only_admins_can_read_the_audit_log(): void
    {
        $this->actingAs(User::factory()->doctor()->create())->get(route('audit-log.index'))->assertForbidden();
        $this->actingAs(User::factory()->receptionist()->create())->get(route('audit-log.index'))->assertForbidden();
        $this->actingAs(User::factory()->admin()->create())->get(route('audit-log.index'))->assertOk();
    }

    public function test_seeding_helper_can_skip_auditing(): void
    {
        Patient::withoutAuditing(fn () => Patient::factory()->create());

        $this->assertSame(0, AuditLog::count());
    }
}
