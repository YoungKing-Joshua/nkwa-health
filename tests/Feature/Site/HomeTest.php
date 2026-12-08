<?php

// Pest-style tests. If Pest is not installed (it needs PHP 8.4.1+), PHPUnit skips this file
// instead of crashing on the undefined it() function.
if (! function_exists('it')) {
    return;
}

use App\Enums\Service;
use Inertia\Testing\AssertableInertia as Assert;

it('shows the public homepage to guests with sample details from config', function () {
    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('site/home')
            ->has('services', count(Service::cases()))
            ->where('clinic.phone', config('clinic.phone'))
            ->has('formToken'));
});

it('keeps the staff login reachable and the dashboard private', function () {
    $this->get(route('login'))->assertOk();
    $this->get(route('dashboard'))->assertRedirect(route('login'));
});

it('takes the clinic name from APP_NAME, not from the page code', function () {
    config(['app.name' => 'Rebranded Clinic']);

    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->where('name', 'Rebranded Clinic'));
});
