<?php

use App\Http\Controllers\Site\AppointmentRequestController;
use App\Http\Controllers\Site\ContactController;
use App\Http\Controllers\Site\DoctorsController;
use App\Http\Controllers\Site\HomeController;
use App\Http\Controllers\Site\ServicesController;
use Illuminate\Support\Facades\Route;

// The public clinic website. No login needed.
Route::get('/', HomeController::class)->name('home');
Route::get('services', ServicesController::class)->name('site.services');
Route::get('doctors', DoctorsController::class)->name('site.doctors');
Route::get('contact', ContactController::class)->name('site.contact');

// "throttle:appointment-requests" is the rate limiter defined in AppServiceProvider.
Route::post('appointment-requests', [AppointmentRequestController::class, 'store'])
    ->middleware('throttle:appointment-requests')
    ->name('site.appointment-requests.store');
