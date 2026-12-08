<?php

use Illuminate\Support\Facades\Route;

// The clinic is staff-only: the root URL sends everyone to the dashboard,
// and the uth middleware bounces guests to the login page.
Route::redirect('/', '/dashboard')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
