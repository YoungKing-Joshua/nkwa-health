<?php

namespace Tests\Feature\Staff;

use App\Models\Patient;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PatientTest extends TestCase
{
    use RefreshDatabase;

    /** @return array<string, string> */
    private function validData(array $overrides = []): array
    {
        return array_merge([
            'first_name' => 'Efua',
            'last_name' => 'Boateng',
            'date_of_birth' => '1990-04-12',
            'sex' => 'female',
            'phone' => '+233 20 555 0101',
        ], $overrides);
    }

    public function test_guests_cannot_see_patients(): void
    {
        $this->get(route('patients.index'))->assertRedirect(route('login'));
    }

    public function test_every_role_can_register_a_patient_and_gets_a_patient_number(): void
    {
        foreach (['admin', 'doctor', 'receptionist'] as $role) {
            $user = User::factory()->{$role}()->create();

            $this->actingAs($user)->post(route('patients.store'), $this->validData())->assertRedirect();
        }

        $this->assertSame(3, Patient::count());
        $this->assertMatchesRegularExpression('/^P-\d{5}$/', Patient::first()->patient_number);
    }

    public function test_registration_validates_input(): void
    {
        $this->actingAs(User::factory()->receptionist()->create())
            ->post(route('patients.store'), ['first_name' => '', 'date_of_birth' => '2999-01-01', 'sex' => 'robot'])
            ->assertSessionHasErrors(['first_name', 'last_name', 'date_of_birth', 'sex', 'phone']);
    }

    public function test_search_matches_name_number_and_phone(): void
    {
        $user = User::factory()->receptionist()->create();
        $ama = Patient::factory()->create(['first_name' => 'Ama', 'last_name' => 'Mensah', 'phone' => '+233 20 555 1111']);
        Patient::factory()->create(['first_name' => 'Kofi', 'last_name' => 'Owusu', 'phone' => '+233 20 555 2222']);

        foreach (['ama mensah', 'Mensah', '1111', $ama->fresh()->patient_number] as $term) {
            $this->actingAs($user)->get(route('patients.index', ['q' => $term]))
                ->assertInertia(fn (Assert $page) => $page
                    ->component('staff/patients/index')
                    ->has('patients.data', 1)
                    ->where('patients.data.0.id', $ama->id));
        }
    }

    public function test_patient_can_be_viewed_and_edited(): void
    {
        $user = User::factory()->doctor()->create();
        $patient = Patient::factory()->create();

        $this->actingAs($user)->get(route('patients.show', $patient))->assertOk();
        $this->actingAs($user)->get(route('patients.edit', $patient))->assertOk();

        $this->actingAs($user)
            ->put(route('patients.update', $patient), $this->validData(['first_name' => 'Updated']))
            ->assertRedirect(route('patients.show', $patient));

        $this->assertSame('Updated', $patient->fresh()->first_name);
    }
}
