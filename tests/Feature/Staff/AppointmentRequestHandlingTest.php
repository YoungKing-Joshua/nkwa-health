<?php

// Pest-style tests. If Pest is not installed (it needs PHP 8.4.1+), PHPUnit skips this file
// instead of crashing on the undefined it() function.
if (! function_exists('it')) {
    return;
}

use App\Enums\RequestStatus;
use App\Models\Appointment;
use App\Models\AppointmentRequest;
use App\Models\AuditLog;
use App\Models\Patient;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

uses(TestCase::class, RefreshDatabase::class);

it('lists pending website requests for the front desk but not for doctors', function () {
    AppointmentRequest::factory()->count(2)->create();
    AppointmentRequest::factory()->declined()->create();

    $this->actingAs(User::factory()->receptionist()->create())->get(route('appointments.index'))
        ->assertInertia(fn (Assert $page) => $page->has('requests', 2));
});

it('hides website requests from doctors', function () {
    AppointmentRequest::factory()->create();

    $this->actingAs(User::factory()->doctor()->create())->get(route('appointments.index'))
        ->assertInertia(fn (Assert $page) => $page->has('requests', 0));
});

it('lets the front desk decline a request, with a reason, and audits it', function () {
    $staff = User::factory()->receptionist()->create();
    $request = AppointmentRequest::factory()->create();

    $this->actingAs($staff)
        ->patch(route('appointment-requests.decline', $request), ['decline_reason' => 'Fully booked'])
        ->assertRedirect();

    $request->refresh();
    expect($request->status)->toBe(RequestStatus::Declined)
        ->and($request->decline_reason)->toBe('Fully booked')
        ->and($request->handled_by)->toBe($staff->id)
        ->and($request->handled_at)->not->toBeNull();

    $log = AuditLog::where('auditable_type', AppointmentRequest::class)->where('event', 'updated')->sole();
    expect($log->user_id)->toBe($staff->id)
        ->and($log->new_values['status'])->toBe('declined');
});

it('does not let doctors or guests decline requests', function () {
    $request = AppointmentRequest::factory()->create();

    $this->patch(route('appointment-requests.decline', $request))->assertRedirect(route('login'));
    $this->actingAs(User::factory()->doctor()->create())
        ->patch(route('appointment-requests.decline', $request))->assertForbidden();

    expect($request->fresh()->status)->toBe(RequestStatus::Pending);
});

it('does not allow a request to be declined twice', function () {
    $request = AppointmentRequest::factory()->declined()->create();

    $this->actingAs(User::factory()->admin()->create())
        ->patch(route('appointment-requests.decline', $request))->assertForbidden();
});

it('pre-fills the booking form from a request', function () {
    $request = AppointmentRequest::factory()->create(['preferred_time' => 'afternoon']);

    $this->actingAs(User::factory()->receptionist()->create())
        ->get(route('appointments.create', ['request' => $request->id]))
        ->assertInertia(fn (Assert $page) => $page
            ->component('staff/appointments/form')
            ->where('defaultDate', $request->preferred_date->format('Y-m-d'))
            ->where('websiteRequest.id', $request->id)
            ->where('websiteRequest.suggested_time', '14:00'));
});

it('confirms a request by booking an appointment for a patient', function () {
    $staff = User::factory()->receptionist()->create();
    $doctor = User::factory()->doctor()->create();
    $patient = Patient::factory()->create();
    $request = AppointmentRequest::factory()->create();

    $this->actingAs($staff)->post(route('appointments.store'), [
        'patient_id' => $patient->id,
        'doctor_id' => $doctor->id,
        'date' => $request->preferred_date->format('Y-m-d'),
        'time' => '09:30',
        'duration_minutes' => 30,
        'reason' => 'From website',
        'appointment_request_id' => $request->id,
    ])->assertSessionHasNoErrors();

    $request->refresh();
    $appointment = Appointment::sole();

    expect($request->status)->toBe(RequestStatus::Confirmed)
        ->and($request->appointment_id)->toBe($appointment->id)
        ->and($request->handled_by)->toBe($staff->id);

    // Once linked, the request's audit entry belongs to the patient's chart.
    $log = AuditLog::where('auditable_type', AppointmentRequest::class)->where('event', 'updated')->sole();
    expect($log->patient_id)->toBe($patient->id);
});

it('will not confirm a request that was already handled', function () {
    $request = AppointmentRequest::factory()->declined()->create();

    $this->actingAs(User::factory()->receptionist()->create())->post(route('appointments.store'), [
        'patient_id' => Patient::factory()->create()->id,
        'doctor_id' => User::factory()->doctor()->create()->id,
        'date' => now()->addDays(3)->format('Y-m-d'),
        'time' => '09:30',
        'duration_minutes' => 30,
        'appointment_request_id' => $request->id,
    ])->assertSessionHasErrors('appointment_request_id');

    expect(Appointment::count())->toBe(0);
});

it('shows the pending count on the dashboard for the front desk only', function () {
    AppointmentRequest::factory()->count(3)->create();

    $this->actingAs(User::factory()->receptionist()->create())->get(route('dashboard'))
        ->assertInertia(fn (Assert $page) => $page->where('stats.pending_requests', 3));
});

it('does not give doctors a pending count on the dashboard', function () {
    AppointmentRequest::factory()->count(3)->create();

    $this->actingAs(User::factory()->doctor()->create())->get(route('dashboard'))
        ->assertInertia(fn (Assert $page) => $page->where('stats.pending_requests', null));
});
