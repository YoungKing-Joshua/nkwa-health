<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database with FAKE demo data.
     *
     * Run with:  php artisan migrate:fresh --seed
     */
    public function run(): void
    {
        // These accounts all share the password "password" - never create them on a live server (APP_DEMO=true is the one deliberate exception: a public sandbox).
        if (app()->isProduction() && ! config('demo.enabled')) {
            $this->command?->error('Refusing to seed demo data in production.');

            return;
        }

        $this->call([
            UserSeeder::class,
            PatientSeeder::class,
            AppointmentSeeder::class,
            AppointmentRequestSeeder::class,
            AuditDemoSeeder::class,
        ]);
    }
}
