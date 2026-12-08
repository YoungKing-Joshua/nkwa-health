<?php

namespace Database\Seeders;

use App\Models\Patient;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Auth;

/**
 * Makes a handful of real, audited edits as the front desk so the audit log
 * page has something to show in a fresh demo.
 */
class AuditDemoSeeder extends Seeder
{
    public function run(): void
    {
        Auth::login(User::where('email', 'reception1@nkwa.test')->firstOrFail());

        Patient::inRandomOrder()->limit(6)->get()->each(function (Patient $patient) {
            $patient->update(['phone' => '+233 20 555 '.fake()->numerify('####')]);
        });

        Auth::logout();
    }
}
