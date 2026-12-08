<?php

// Pest-style tests. If Pest is not installed (it needs PHP 8.4.1+), PHPUnit skips this file
// instead of crashing on the undefined it() function.
if (! function_exists('it')) {
    return;
}

use App\Enums\Service;
use Inertia\Testing\AssertableInertia as Assert;

it('shows each public page with the clinic details the header and footer need', function (string $url, string $component) {
    $this->get($url)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component($component)
            ->where('clinic.phone', config('clinic.phone'))
            ->has('services', count(Service::cases())));
})->with([
    'home' => ['/', 'site/home'],
    'services' => ['/services', 'site/services'],
    'doctors' => ['/doctors', 'site/doctors'],
    'contact' => ['/contact', 'site/contact'],
]);

it('gives the pages with a form the spam-protection token and date limits', function (string $url) {
    $this->get($url)
        ->assertInertia(fn (Assert $page) => $page
            ->has('formToken')
            ->has('minDate')
            ->has('maxDate'));
})->with(['/', '/contact']);

it('pre-selects the service named in the link on the contact page', function () {
    $this->get('/contact?service=laboratory')
        ->assertInertia(fn (Assert $page) => $page->where('selectedService', 'laboratory'));
});

it('falls back to the first service when the link names an unknown one', function () {
    $this->get('/contact?service=nonsense')
        ->assertInertia(fn (Assert $page) => $page->where('selectedService', Service::cases()[0]->value));
});

it('ships every photo the public pages use', function () {
    foreach (['hero-consultation', 'about-clinic-interior', 'services-consultation', 'doctor-daniel-mensah'] as $name) {
        expect(public_path("images/site/{$name}.jpg"))->toBeFile();
    }

    expect(public_path('images/site/CREDITS.md'))->toBeFile();
});
