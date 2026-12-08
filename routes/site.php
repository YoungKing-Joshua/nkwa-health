<?php

use App\Http\Controllers\Site\AppointmentRequestController;
use App\Http\Controllers\Site\HomeController;
use Illuminate\Support\Facades\Route;

// The public clinic website. No login needed.
Route::get('/', HomeController::class)->name('home');

// "throttle:appointment-requests" is the rate limiter defined in AppServiceProvider.
Route::post('appointment-requests', [AppointmentRequestController::class, 'store'])
    ->middleware('throttle:appointment-requests')
    ->name('site.appointment-requests.store');
