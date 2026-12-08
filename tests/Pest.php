<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Crypt;
use Tests\TestCase;

/*
| Pest-style tests (the public-site tests) use the normal Laravel TestCase and a fresh
| database per test. The older staff tests are PHPUnit classes and are unaffected.
*/
pest()->extend(TestCase::class)->use(RefreshDatabase::class)->in('Feature/Site');

/**
 * A valid public-form submission. Override any field to test one rule at a time.
 *
 * @param  array<string, mixed>  $overrides
 * @return array<string, mixed>
 */
function requestPayload(array $overrides = []): array
{
    $date = now()->addDays(3);
    while ($date->isWeekend()) {
        $date = $date->addDay();
    }

    return array_merge([
        'name' => 'Ama Mensah',
        'phone' => '+233 24 555 0101',
        'service' => 'general-consultation',
        'preferred_date' => $date->format('Y-m-d'),
        'preferred_time' => 'morning',
        'website' => '', // honeypot
        // "The page was loaded a minute ago" - old enough to pass the too-fast check.
        'form_token' => Crypt::encryptString((string) now()->subMinute()->timestamp),
    ], $overrides);
}
