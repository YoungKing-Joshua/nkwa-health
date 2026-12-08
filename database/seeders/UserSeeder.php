<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

/**
 * Demo staff. Every account uses the password "password" - for local development only.
 */
class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->admin()->create(['name' => 'Alex Admin', 'email' => 'admin@nkwa.test']);

        $doctors = [
            ['Dr. Naana Owusu-Ansah', 'doctor1@nkwa.test', 'General Practice'],
            ['Dr. Kwabena Adjei', 'doctor2@nkwa.test', 'Paediatrics'],
            ['Dr. Fatima Abdulai', 'doctor3@nkwa.test', 'Obstetrics & Gynaecology'],
        ];

        foreach ($doctors as [$name, $email, $specialty]) {
            User::factory()->doctor()->create(['name' => $name, 'email' => $email, 'specialty' => $specialty]);
        }

        User::factory()->receptionist()->create(['name' => 'Rita Quaye', 'email' => 'reception1@nkwa.test']);
        User::factory()->receptionist()->create(['name' => 'Samuel Darko', 'email' => 'reception2@nkwa.test']);
    }
}
