<?php

namespace Database\Seeders;

use App\Models\AppointmentRequest;
use Illuminate\Database\Seeder;

/**
 * A few fake requests "from the public website": four waiting, two already declined.
 */
class AppointmentRequestSeeder extends Seeder
{
    public function run(): void
    {
        AppointmentRequest::withoutAuditing(function () {
            AppointmentRequest::factory()->count(4)->create();
            AppointmentRequest::factory()->declined()->count(2)->create();
        });
    }
}
