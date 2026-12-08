<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // One role per staff member. Stored as text; cast to App\Enums\Role in the model.
            $table->string('role')->default('receptionist')->after('password')->index();
            // Only meaningful for doctors, e.g. "General Practice".
            $table->string('specialty')->nullable()->after('role');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['role', 'specialty']);
        });
    }
};
