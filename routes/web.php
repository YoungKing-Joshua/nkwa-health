<?php

use App\Http\Controllers\PatientController;
use App\Http\Controllers\StaffController;
use Illuminate\Support\Facades\Route;

// The clinic is staff-only: the root URL sends everyone to the dashboard,
// and the "auth" middleware bounces guests to the login page.
Route::redirect('/', '/dashboard')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    // Patients: register / search / view / edit. No destroy route on purpose.
    Route::resource('patients', PatientController::class)->except(['destroy']);

    // Admin only: manage staff accounts. Route::resource creates the standard
    // index/create/store/edit/update routes in one line.
    Route::middleware('role:admin')->group(function () {
        Route::resource('staff', StaffController::class)->except(['show', 'destroy']);
    });
});

require __DIR__.'/settings.php';
