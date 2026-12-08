<?php

namespace Database\Factories;

use App\Enums\AppointmentStatus;
use App\Models\Appointment;
use App\Models\Patient;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Appointment>
 */
class AppointmentFactory extends Factory
{
    public function definition(): array
    {
        // Tomorrow, on the hour between 09:00 and 16:00.
        $start = now()->addDay()->setTime(fake()->numberBetween(9, 16), 0);

        return [
            'patient_id' => Patient::factory(),
            'doctor_id' => User::factory()->doctor(),
            'created_by' => User::factory()->receptionist(),
            'starts_at' => $start,
            'ends_at' => $start->addMinutes(30),
            'reason' => fake()->randomElement(['Fever and headache', 'Routine check-up', 'Blood pressure review', 'Follow-up visit', 'Cough for two weeks', 'Antenatal visit']),
            'status' => AppointmentStatus::Scheduled,
        ];
    }

    public function at(string $datetime, int $minutes = 30): static
    {
        $start = now()->parse($datetime);

        return $this->state(['starts_at' => $start, 'ends_at' => $start->addMinutes($minutes)]);
    }

    public function cancelled(): static
    {
        return $this->state(['status' => AppointmentStatus::Cancelled, 'cancellation_reason' => 'Patient called to cancel']);
    }
}
