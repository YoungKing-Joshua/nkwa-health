<?php

namespace Database\Seeders;

use App\Enums\AppointmentStatus;
use App\Models\Appointment;
use App\Models\Patient;
use App\Models\User;
use App\Models\VisitNote;
use Carbon\CarbonInterface;
use Illuminate\Database\Seeder;

/**
 * Fills the diary from two weeks ago to two weeks ahead.
 *  - past appointments are mostly completed with a visit note (some cancelled / no note)
 *  - future ones are scheduled (a few cancelled)
 * Each doctor gets distinct hourly slots per day, so nobody is double-booked.
 */
class AppointmentSeeder extends Seeder
{
    public function run(): void
    {
        $doctors = User::doctors()->get();
        $patientIds = Patient::pluck('id');
        $frontDesk = User::where('role', 'receptionist')->pluck('id');

        VisitNote::withoutAuditing(function () use ($doctors, $patientIds, $frontDesk) {
            for ($offset = -14; $offset <= 14; $offset++) {
                $day = now()->addDays($offset)->startOfDay();

                if ($day->isWeekend()) {
                    continue;
                }

                foreach ($doctors as $doctor) {
                    // 4-6 different hours between 08:00 and 16:00 for this doctor today.
                    $hours = collect(range(8, 16))->shuffle()->take(fake()->numberBetween(4, 6))->sort();

                    foreach ($hours as $hour) {
                        $this->createAppointment($doctor, $patientIds->random(), $frontDesk->random(), $day->setTime($hour, fake()->randomElement([0, 30])));
                    }
                }
            }
        });
    }

    private function createAppointment(User $doctor, int $patientId, int $createdBy, CarbonInterface $start): void
    {
        $isPast = $start->isPast();

        $status = match (true) {
            fake()->boolean(8) => AppointmentStatus::Cancelled,
            $isPast => AppointmentStatus::Completed,
            default => AppointmentStatus::Scheduled,
        };

        $appointment = Appointment::factory()->create([
            'patient_id' => $patientId,
            'doctor_id' => $doctor->id,
            'created_by' => $createdBy,
            'starts_at' => $start,
            'ends_at' => $start->addMinutes(30),
            'status' => $status,
            'cancellation_reason' => $status === AppointmentStatus::Cancelled
                ? fake()->randomElement(['Patient called to cancel', 'Patient unwell', 'Rescheduling requested', null])
                : null,
        ]);

        if ($status === AppointmentStatus::Completed) {
            VisitNote::factory()->create(['appointment_id' => $appointment->id]);
        }
    }
}
