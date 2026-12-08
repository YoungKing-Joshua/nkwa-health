<?php

use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\AuditLogController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\StaffController;
use App\Http\Controllers\VisitNoteController;
use Illuminate\Support\Facades\Route;

// The clinic is staff-only: the root URL sends everyone to the dashboard,
// and the "auth" middleware bounces guests to the login page.
Route::redirect('/', '/dashboard')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');

    // Patients: register / search / view / edit. No destroy route on purpose.
    // 'lookup' must be declared before the resource so it isn't mistaken for a {patient} id.
    Route::get('patients/lookup', [PatientController::class, 'lookup'])->name('patients.lookup');
    Route::resource('patients', PatientController::class)->except(['destroy']);

    // Appointments: daily view (index), book (create/store), reschedule (edit/update), cancel.
    Route::patch('appointments/{appointment}/cancel', [AppointmentController::class, 'cancel'])->name('appointments.cancel');
    Route::resource('appointments', AppointmentController::class)->except(['show', 'destroy']);

    // Visit notes: one per appointment; the same URL edits or creates it.
    Route::get('appointments/{appointment}/visit-note', [VisitNoteController::class, 'edit'])->name('visit-notes.edit');
    Route::put('appointments/{appointment}/visit-note', [VisitNoteController::class, 'update'])->name('visit-notes.update');

    // Admin only: manage staff accounts. Route::resource creates the standard
    // index/create/store/edit/update routes in one line.
    Route::middleware('role:admin')->group(function () {
        Route::resource('staff', StaffController::class)->except(['show', 'destroy']);
        Route::get('audit-log', [AuditLogController::class, 'index'])->name('audit-log.index');
    });
});

require __DIR__.'/settings.php';
