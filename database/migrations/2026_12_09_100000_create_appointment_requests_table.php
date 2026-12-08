<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('appointment_requests', function (Blueprint $table) {
            $table->id();

            // What the website visitor submitted. They are not necessarily a registered patient yet.
            $table->string('name');
            $table->string('phone');
            $table->string('phone_key')->index(); // digits only; used to spot duplicate requests
            $table->string('service');
            $table->date('preferred_date');
            $table->string('preferred_time'); // morning | afternoon

            // Staff handling.
            $table->string('status')->default('pending')->index(); // pending | confirmed | declined
            $table->foreignId('appointment_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('handled_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('handled_at')->nullable();
            $table->string('decline_reason')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('appointment_requests');
    }
};
