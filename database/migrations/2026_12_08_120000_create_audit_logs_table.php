<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('audit_logs', function (Blueprint $table) {
            $table->id();
            // Who made the change (null for console/seeder changes). Kept if the user is deleted.
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            // The patient whose chart this change belongs to, so we can filter a whole chart.
            $table->unsignedBigInteger('patient_id')->nullable()->index();
            // "Polymorphic" link to whatever record changed (a Patient, a VisitNote, ...).
            $table->morphs('auditable');
            $table->string('event'); // created | updated | deleted
            $table->json('old_values')->nullable();
            $table->json('new_values')->nullable();
            $table->string('ip_address', 45)->nullable();
            // Audit entries are append-only, so there is no updated_at.
            $table->timestamp('created_at')->useCurrent()->index();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('audit_logs');
    }
};
