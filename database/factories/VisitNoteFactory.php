<?php

namespace Database\Factories;

use App\Models\Appointment;
use App\Models\VisitNote;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<VisitNote>
 */
class VisitNoteFactory extends Factory
{
    public function definition(): array
    {
        return [
            'appointment_id' => Appointment::factory(),
            // Copy patient/doctor from the appointment so the three always agree.
            'patient_id' => fn (array $attrs) => Appointment::query()->whereKey($attrs['appointment_id'])->value('patient_id'),
            'doctor_id' => fn (array $attrs) => Appointment::query()->whereKey($attrs['appointment_id'])->value('doctor_id'),
            'blood_pressure' => fake()->numberBetween(100, 150).'/'.fake()->numberBetween(60, 95),
            'temperature_c' => fake()->randomFloat(1, 36, 39.5),
            'pulse_bpm' => fake()->numberBetween(55, 110),
            'weight_kg' => fake()->randomFloat(1, 45, 105),
            'complaint' => fake()->randomElement([
                'Fever and chills for three days.',
                'Persistent dry cough, mild chest tightness.',
                'Headaches and dizziness, worse in the evening.',
                'Lower back pain after lifting heavy objects.',
                'Routine review of blood pressure medication.',
            ]),
            'examination' => fake()->randomElement(['Temperature raised, throat mildly inflamed.', 'Chest clear, no wheeze.', 'BP elevated, otherwise normal exam.', 'Tender lumbar muscles, no neurological deficit.']),
            'diagnosis' => fake()->randomElement(['Uncomplicated malaria', 'Upper respiratory tract infection', 'Hypertension', 'Muscle strain', 'Tension headache']),
            'treatment_plan' => fake()->randomElement(['Rest, fluids, review in one week.', 'Prescribed course as discussed; return if symptoms worsen.', 'Lifestyle advice; recheck BP in two weeks.']),
        ];
    }
}
