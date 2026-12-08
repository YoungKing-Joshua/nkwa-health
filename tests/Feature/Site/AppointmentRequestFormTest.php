<?php

// Pest-style tests. If Pest is not installed (it needs PHP 8.4.1+), PHPUnit skips this file
// instead of crashing on the undefined it() function.
if (! function_exists('it')) {
    return;
}

use App\Enums\RequestStatus;
use App\Models\AppointmentRequest;
use App\Models\AuditLog;
use Illuminate\Support\Facades\Crypt;

it('saves a valid request as pending', function () {
    $this->post(route('site.appointment-requests.store'), requestPayload())->assertSessionHasNoErrors();

    $saved = AppointmentRequest::sole();
    expect($saved->status)->toBe(RequestStatus::Pending)
        ->and($saved->name)->toBe('Ama Mensah')
        ->and($saved->phone_key)->toBe('233245550101')
        ->and($saved->appointment_id)->toBeNull();
});

it('audits the new request even though the visitor is not logged in', function () {
    $this->post(route('site.appointment-requests.store'), requestPayload());

    $log = AuditLog::where('auditable_type', AppointmentRequest::class)->sole();
    expect($log->event)->toBe('created')
        ->and($log->user_id)->toBeNull()
        ->and($log->new_values['name'])->toBe('Ama Mensah');
});

it('validates each field', function (array $override, string $field) {
    $this->post(route('site.appointment-requests.store'), requestPayload($override))->assertSessionHasErrors($field);

    expect(AppointmentRequest::count())->toBe(0);
})->with([
    'name missing' => [['name' => ''], 'name'],
    'name too short' => [['name' => 'A'], 'name'],
    'phone missing' => [['phone' => ''], 'phone'],
    'phone has letters' => [['phone' => 'call me maybe'], 'phone'],
    'unknown service' => [['service' => 'cosmetic-surgery'], 'service'],
    'date in the past' => [fn () => ['preferred_date' => now()->subDay()->format('Y-m-d')], 'preferred_date'],
    'date too far ahead' => [fn () => ['preferred_date' => now()->addDays(200)->format('Y-m-d')], 'preferred_date'],
    'date not a date' => [['preferred_date' => 'tomorrow'], 'preferred_date'],
    'bad time of day' => [['preferred_time' => 'midnight'], 'preferred_time'],
]);

it('rejects weekend dates because the clinic is closed', function () {
    $saturday = now()->next('Saturday')->format('Y-m-d');

    $this->post(route('site.appointment-requests.store'), requestPayload(['preferred_date' => $saturday]))
        ->assertSessionHasErrors('preferred_date');
});

it('rejects submissions that fill the hidden honeypot field', function () {
    $this->post(route('site.appointment-requests.store'), requestPayload(['website' => 'https://spam.example']))
        ->assertSessionHasErrors('website');

    expect(AppointmentRequest::count())->toBe(0);
});

it('rejects forms submitted faster than a human could fill them', function () {
    $tooFast = Crypt::encryptString((string) now()->timestamp);

    $this->post(route('site.appointment-requests.store'), requestPayload(['form_token' => $tooFast]))
        ->assertSessionHasErrors('form');

    expect(AppointmentRequest::count())->toBe(0);
});

it('rejects missing, forged or stale form tokens', function (string $token) {
    $this->post(route('site.appointment-requests.store'), requestPayload(['form_token' => $token]))
        ->assertSessionHasErrors();

    expect(AppointmentRequest::count())->toBe(0);
})->with([
    'garbage' => 'not-a-real-token',
    'empty' => '',
    'a day old' => fn () => Crypt::encryptString((string) now()->subDay()->timestamp),
]);

it('refuses a second pending request from the same phone number', function () {
    $this->post(route('site.appointment-requests.store'), requestPayload());

    // Same number written differently.
    $this->post(route('site.appointment-requests.store'), requestPayload(['phone' => '233-24-555-0101']))
        ->assertSessionHasErrors('phone');

    expect(AppointmentRequest::count())->toBe(1);
});

it('allows a new request once the earlier one has been handled', function () {
    AppointmentRequest::factory()->declined()->create(['phone' => '+233 24 555 0101', 'phone_key' => '233245550101']);

    $this->post(route('site.appointment-requests.store'), requestPayload())->assertSessionHasNoErrors();

    expect(AppointmentRequest::count())->toBe(2);
});

it('rate limits repeated submissions from one connection', function () {
    foreach (['0101', '0102', '0103'] as $suffix) {
        $this->post(route('site.appointment-requests.store'), requestPayload(['phone' => "+233 24 555 $suffix"]))
            ->assertSessionHasNoErrors();
    }

    // The 4th request within a minute is turned away with a friendly message, and nothing is saved.
    $this->post(route('site.appointment-requests.store'), requestPayload(['phone' => '+233 24 555 0104']))
        ->assertSessionHasErrors('form');

    expect(AppointmentRequest::count())->toBe(3);
});

it('ignores any attempt to set status or handling fields from the public form', function () {
    $this->post(route('site.appointment-requests.store'), requestPayload([
        'status' => 'confirmed',
        'handled_by' => 1,
        'appointment_id' => 1,
    ]));

    $saved = AppointmentRequest::sole();
    expect($saved->status)->toBe(RequestStatus::Pending)
        ->and($saved->handled_by)->toBeNull()
        ->and($saved->appointment_id)->toBeNull();
});
