<?php

namespace Database\Seeders;

use App\Models\Patient;
use Illuminate\Database\Seeder;

class PatientSeeder extends Seeder
{
    public function run(): void
    {
        // Seeded rows are skipped in the audit log so it starts clean.
        Patient::withoutAuditing(fn () => Patient::factory()->count(60)->create());
    }
}
