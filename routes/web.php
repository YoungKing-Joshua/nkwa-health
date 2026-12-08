<?php

use App\Http\Controllers\Auth\DemoLoginController;
use Illuminate\Support\Facades\Route;

// Routes are split by audience:
//   site.php     - the public clinic website (no login)
//   staff.php    - the staff system (login required)
//   settings.php - each staff member's own profile / security settings
require __DIR__.'/site.php';
require __DIR__.'/staff.php';
require __DIR__.'/settings.php';

// One-click demo sign-in. The controller answers 404 unless APP_DEMO=true.
Route::post('demo-login/{role}', DemoLoginController::class)
    ->middleware(['guest', 'throttle:20,1'])
    ->name('demo.login');
