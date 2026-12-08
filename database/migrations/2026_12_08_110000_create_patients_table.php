<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('patients', function (Blueprint $table) {
            $table->id();
            // Human-friendly number shown to staff (e.g. P-00042); filled in after insert.
            $table->string('patient_number')->nullable()->unique();

            $table->string('first_name');
            $table->string('last_name')->index();
            $table->date('date_of_birth');
            $table->string('sex'); // female | male | other
            $table->string('phone')->index();
            $table->string('email')->nullable();
            $table->string('address')->nullable();
            $table->string('city')->nullable();

            $table->string('emergency_contact_name')->nullable();
            $table->string('emergency_contact_phone')->nullable();

            // Clinical basics that matter at every visit.
            $table->string('blood_group')->nullable();
            $table->text('allergies')->nullable();
            $table->text('medical_history')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('patients');
    }
};
