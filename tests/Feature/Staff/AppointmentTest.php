<?php

namespace Tests\Feature\Staff;

use App\Enums\AppointmentStatus;
use App\Models\Appointment;
use App\Models\Patient;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AppointmentTest extends TestCase
{
    use RefreshDatabase;

    private User $reception;

    private User $doctor;

    private Patient $patient;

    protected function setUp(): void
    {
        parent::setUp();

        $this->reception = User::factory()->receptionist()->create();
        $this->doctor = User::factory()->doctor()->create();
        $this->patient = Patient::factory()->create();
    }

    /** @return array<string, mixed> */
    private function booking(array $overrides = []): array
    {
        return array_merge([
            'patient_id' => $this->patient->id,
            'doctor_id' => $this->doctor->id,
            'date' => now()->addDay()->format('Y-m-d'),
            'time' => '10:00',
            'duration_minutes' => 30,
            'reason' => 'Check-up',
        ], $overrides);
    }

    public function test_receptionist_can_book_an_appointment(): void
    {
        $this->actingAs($this->reception)->post(route('appointments.store'), $this->booking())->assertRedirect();

        $appointment = Appointment::firstOrFail();
        $this->assertSame('10:00', $appointment->starts_at->format('H:i'));
        $this->assertSame('10:30', $appointment->ends_at->format('H:i'));
        $this->assertSame($this->reception->id, $appointment->created_by);
        $this->assertSame(AppointmentStatus::Scheduled, $appointment->status);
    }

    public function test_doctors_cannot_book_appointments(): void
    {
        $this->actingAs($this->doctor)->post(route('appointments.store'), $this->booking())->assertForbidden();
    }

    public function test_cannot_book_in_the_past(): void
    {
        $this->actingAs($this->reception)
            ->post(route('appointments.store'), $this->booking(['date' => now()->subDay()->format('Y-m-d')]))
            ->assertSessionHasErrors('time');
    }

    public function test_cannot_double_book_a_doctor_but_back_to_back_is_fine(): void
    {
        $this->actingAs($this->reception)->post(route('appointments.store'), $this->booking());

        // 10:15 overlaps the 10:00-10:30 slot.
        $this->actingAs($this->reception)
            ->post(route('appointments.store'), $this->booking(['time' => '10:15']))
            ->assertSessionHasErrors('time');

        // 10:30 starts exactly when the first ends.
        $this->actingAs($this->reception)
            ->post(route('appointments.store'), $this->booking(['time' => '10:30']))
            ->assertSessionDoesntHaveErrors();

        $this->assertSame(2, Appointment::count());
    }

    public function test_reschedule_can_keep_same_slot_but_not_take_another_booking(): void
    {
        $first = Appointment::factory()->for($this->patient)->for($this->doctor, 'doctor')->at(now()->addDay()->setTime(10, 0)->toDateTimeString())->create();
        Appointment::factory()->for($this->doctor, 'doctor')->at(now()->addDay()->setTime(11, 0)->toDateTimeString())->create();
        $payload = $this->booking();
        unset($payload['patient_id']);

        // Same time as itself: allowed (it must not clash with itself).
        $this->actingAs($this->reception)->put(route('appointments.update', $first), $payload)->assertSessionDoesntHaveErrors();

        // Onto the 11:00 booking: refused.
        $this->actingAs($this->reception)
            ->put(route('appointments.update', $first), [...$payload, 'time' => '11:00'])
            ->assertSessionHasErrors('time');

        // Moving to a free time works.
        $this->actingAs($this->reception)->put(route('appointments.update', $first), [...$payload, 'time' => '14:00'])->assertRedirect();
        $this->assertSame('14:00', $first->fresh()->starts_at->format('H:i'));
    }

    public function test_cancelled_appointments_free_the_slot_and_cannot_be_rescheduled(): void
    {
        $appointment = Appointment::factory()->for($this->doctor, 'doctor')->at(now()->addDay()->setTime(10, 0)->toDateTimeString())->create();

        $this->actingAs($this->reception)
            ->patch(route('appointments.cancel', $appointment), ['cancellation_reason' => 'Patient unwell'])
            ->assertRedirect();

        $this->assertSame(AppointmentStatus::Cancelled, $appointment->fresh()->status);
        $this->assertSame('Patient unwell', $appointment->fresh()->cancellation_reason);

        $this->actingAs($this->reception)->get(route('appointments.edit', $appointment))->assertForbidden();
        $this->actingAs($this->reception)->post(route('appointments.store'), $this->booking())->assertSessionDoesntHaveErrors();
    }

    public function test_daily_view_lists_the_requested_day(): void
    {
        $day = now()->addDays(2)->setTime(9, 0);
        Appointment::factory()->for($this->doctor, 'doctor')->at($day->toDateTimeString())->create();
        Appointment::factory()->at($day->addHour()->toDateTimeString())->create(); // another doctor
        Appointment::factory()->for($this->doctor, 'doctor')->at($day->addDay()->toDateTimeString())->create(); // another day

        $this->actingAs($this->reception)->get(route('appointments.index', ['date' => $day->format('Y-m-d')]))
            ->assertInertia(fn (Assert $page) => $page->component('staff/appointments/index')->has('appointments', 2));
    }

    public function test_doctors_only_see_their_own_appointments(): void
    {
        $day = now()->addDays(2)->setTime(9, 0);
        $mine = Appointment::factory()->for($this->doctor, 'doctor')->at($day->toDateTimeString())->create();
        Appointment::factory()->at($day->addHour()->toDateTimeString())->create(); // another doctor

        $this->actingAs($this->doctor)->get(route('appointments.index', ['date' => $day->format('Y-m-d')]))
            ->assertInertia(fn (Assert $page) => $page->has('appointments', 1)->where('appointments.0.id', $mine->id));
    }

    public function test_doctor_can_cancel_own_but_not_someone_elses(): void
    {
        $mine = Appointment::factory()->for($this->doctor, 'doctor')->create();
        $other = Appointment::factory()->create();

        $this->actingAs($this->doctor)->patch(route('appointments.cancel', $mine))->assertRedirect();
        $this->actingAs($this->doctor)->patch(route('appointments.cancel', $other))->assertForbidden();
    }

    public function test_invalid_date_in_url_falls_back_to_today(): void
    {
        $this->actingAs($this->reception)->get(route('appointments.index', ['date' => 'not-a-date']))
            ->assertInertia(fn (Assert $page) => $page->where('date', now()->format('Y-m-d')));
    }
}
