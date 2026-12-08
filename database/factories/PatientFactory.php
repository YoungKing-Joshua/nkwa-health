<?php

namespace Database\Factories;

use App\Enums\Sex;
use App\Models\Patient;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * Generates FAKE patients only (random invented data - never real people).
 *
 * @extends Factory<Patient>
 */
class PatientFactory extends Factory
{
    public function definition(): array
    {
        return [
            'first_name' => fake()->firstName(),
            'last_name' => fake()->lastName(),
            'date_of_birth' => fake()->dateTimeBetween('-85 years', '-1 month')->format('Y-m-d'),
            'sex' => fake()->randomElement(Sex::cases()),
            // 555-style numbers can never belong to a real person.
            'phone' => '+233 20 555 '.fake()->numerify('####'),
            'email' => fake()->boolean(60) ? fake()->unique()->safeEmail() : null,
            'address' => fake()->streetAddress(),
            'city' => fake()->randomElement(['Accra', 'Kumasi', 'Tamale', 'Takoradi', 'Cape Coast']),
            'emergency_contact_name' => fake()->name(),
            'emergency_contact_phone' => '+233 24 555 '.fake()->numerify('####'),
            'blood_group' => fake()->randomElement(['A+', 'A-', 'B+', 'B-', 'AB+', 'O+', 'O-']),
            'allergies' => fake()->boolean(30) ? fake()->randomElement(['Penicillin', 'Peanuts', 'Sulfa drugs', 'Latex', 'Shellfish']) : null,
            'medical_history' => fake()->boolean(40) ? fake()->randomElement(['Hypertension', 'Type 2 diabetes', 'Asthma', 'Sickle cell trait', 'Previous malaria (2023)']) : null,
        ];
    }
}
