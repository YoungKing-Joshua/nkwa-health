<?php

namespace Tests\Feature\Staff;

use App\Models\Appointment;
use App\Models\Patient;
use App\Models\User;
use App\Models\VisitNote;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_demo_seeder_builds_a_consistent_clinic(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->assertSame(6, User::count());
        $this->assertSame(60, Patient::count());
        $this->assertGreaterThan(100, Appointment::count());
        $this->assertGreaterThan(0, VisitNote::count());

        // Every note's patient and doctor match its appointment.
        VisitNote::with('appointment')->each(function (VisitNote $note) {
            $this->assertSame($note->appointment->patient_id, $note->patient_id);
            $this->assertSame($note->appointment->doctor_id, $note->doctor_id);
        });
    }

    public function test_seeded_diary_has_no_double_booked_doctors(): void
    {
        $this->seed(DatabaseSeeder::class);

        $active = Appointment::where('status', '!=', 'cancelled')->orderBy('starts_at')->get()->groupBy('doctor_id');

        foreach ($active as $appointments) {
            $previousEnd = null;

            foreach ($appointments as $appointment) {
                if ($previousEnd !== null) {
                    $this->assertTrue($appointment->starts_at->gte($previousEnd), 'Overlapping appointments were seeded.');
                }
                $previousEnd = $appointment->ends_at;
            }
        }
    }
}
