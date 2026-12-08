<?php

namespace Database\Factories;

use App\Enums\PreferredTime;
use App\Enums\RequestStatus;
use App\Enums\Service;
use App\Models\AppointmentRequest;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * Fake website requests (fictional names, 555 phone numbers).
 *
 * @extends Factory<AppointmentRequest>
 */
class AppointmentRequestFactory extends Factory
{
    public function definition(): array
    {
        $phone = '+233 24 555 '.fake()->numerify('####');

        // Next weekday that is at least 2 days away (the clinic is closed at weekends).
        $date = now()->addDays(2);
        while ($date->isWeekend()) {
            $date = $date->addDay();
        }

        return [
            'name' => fake()->randomElement(['Ama', 'Kofi', 'Efua', 'Yaw', 'Abena', 'Kwesi', 'Adwoa', 'Nana']).' '.fake()->randomElement(['Mensah', 'Owusu', 'Boateng', 'Asante', 'Appiah', 'Osei']),
            'phone' => $phone,
            'phone_key' => preg_replace('/\D+/', '', $phone),
            'service' => fake()->randomElement(Service::cases()),
            'preferred_date' => $date->format('Y-m-d'),
            'preferred_time' => fake()->randomElement(PreferredTime::cases()),
            'status' => RequestStatus::Pending,
        ];
    }

    public function declined(): static
    {
        return $this->state(['status' => RequestStatus::Declined, 'decline_reason' => 'Fully booked that week', 'handled_at' => now()]);
    }
}
