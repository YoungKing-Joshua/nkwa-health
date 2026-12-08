<?php

namespace Tests\Feature\Staff;

use App\Enums\AppointmentStatus;
use App\Models\Appointment;
use App\Models\AuditLog;
use App\Models\Patient;
use App\Models\User;
use App\Models\VisitNote;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class VisitNoteTest extends TestCase
{
    use RefreshDatabase;

    private User $doctor;

    private Appointment $appointment;

    protected function setUp(): void
    {
        parent::setUp();

        $this->doctor = User::factory()->doctor()->create();
        $this->appointment = Appointment::factory()
            ->for($this->doctor, 'doctor')
            ->at(now()->subHour()->toDateTimeString())
            ->create();
    }

    /** @return array<string, mixed> */
    private function note(array $overrides = []): array
    {
        return array_merge(['complaint' => 'Fever for 3 days', 'diagnosis' => 'Malaria', 'blood_pressure' => '120/80'], $overrides);
    }

    public function test_doctor_saves_a_note_and_the_appointment_is_completed(): void
    {
        $this->actingAs($this->doctor)
            ->put(route('visit-notes.update', $this->appointment), $this->note())
            ->assertRedirect(route('patients.show', $this->appointment->patient_id));

        $note = VisitNote::firstOrFail();
        $this->assertSame($this->appointment->patient_id, $note->patient_id);
        $this->assertSame($this->doctor->id, $note->doctor_id);
        $this->assertSame(AppointmentStatus::Completed, $this->appointment->fresh()->status);
    }

    public function test_saving_again_edits_the_same_note(): void
    {
        $this->actingAs($this->doctor)->put(route('visit-notes.update', $this->appointment), $this->note());
        $this->actingAs($this->doctor)->put(route('visit-notes.update', $this->appointment), $this->note(['diagnosis' => 'Typhoid']));

        $this->assertSame(1, VisitNote::count());
        $this->assertSame('Typhoid', VisitNote::first()->diagnosis);
    }

    public function test_note_changes_appear_in_the_patients_audit_trail(): void
    {
        $this->actingAs($this->doctor)->put(route('visit-notes.update', $this->appointment), $this->note());

        $log = AuditLog::where('auditable_type', 'visit_note')->orWhere('auditable_type', VisitNote::class)->firstOrFail();
        $this->assertSame($this->appointment->patient_id, $log->patient_id);
        $this->assertSame($this->doctor->id, $log->user_id);
    }

    public function test_other_doctors_receptionists_and_admins_cannot_write_notes(): void
    {
        foreach ([User::factory()->doctor()->create(), User::factory()->receptionist()->create(), User::factory()->admin()->create()] as $user) {
            $this->actingAs($user)->put(route('visit-notes.update', $this->appointment), $this->note())->assertForbidden();
        }

        $this->assertSame(0, VisitNote::count());
    }

    public function test_receptionists_cannot_read_notes_but_admins_can(): void
    {
        VisitNote::factory()->create(['appointment_id' => $this->appointment->id]);

        $this->actingAs(User::factory()->receptionist()->create())->get(route('visit-notes.edit', $this->appointment))->assertForbidden();
        $this->actingAs(User::factory()->admin()->create())->get(route('visit-notes.edit', $this->appointment))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->where('canEdit', false));
    }

    public function test_patient_page_hides_visit_history_from_receptionists(): void
    {
        $patient = Patient::find($this->appointment->patient_id);
        VisitNote::factory()->create(['appointment_id' => $this->appointment->id]);

        $this->actingAs(User::factory()->receptionist()->create())->get(route('patients.show', $patient))
            ->assertInertia(fn (Assert $page) => $page->where('visitNotes', null));
    }

    public function test_patient_page_shows_visit_history_to_doctors(): void
    {
        $patient = Patient::find($this->appointment->patient_id);
        VisitNote::factory()->create(['appointment_id' => $this->appointment->id]);

        $this->actingAs($this->doctor)->get(route('patients.show', $patient))
            ->assertInertia(fn (Assert $page) => $page->has('visitNotes', 1));
    }

    public function test_cannot_write_a_note_for_a_future_or_cancelled_appointment(): void
    {
        $future = Appointment::factory()->for($this->doctor, 'doctor')->at(now()->addDays(3)->toDateTimeString())->create();
        $cancelled = Appointment::factory()->for($this->doctor, 'doctor')->cancelled()->at(now()->subHour()->toDateTimeString())->create();

        $this->actingAs($this->doctor)->put(route('visit-notes.update', $future), $this->note())->assertForbidden();
        $this->actingAs($this->doctor)->put(route('visit-notes.update', $cancelled), $this->note())->assertForbidden();
    }

    public function test_complaint_is_required_and_blood_pressure_format_checked(): void
    {
        $this->actingAs($this->doctor)
            ->put(route('visit-notes.update', $this->appointment), ['complaint' => '', 'blood_pressure' => 'high'])
            ->assertSessionHasErrors(['complaint', 'blood_pressure']);
    }
}
