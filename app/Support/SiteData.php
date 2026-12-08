<?php

namespace App\Support;

use App\Enums\Service;
use Illuminate\Support\Facades\Crypt;

/**
 * Props shared by the public pages, so every controller does not repeat them.
 */
class SiteData
{
    /**
     * Needed on every public page (the header and footer read them).
     *
     * @return array<string, mixed>
     */
    public static function shared(): array
    {
        return [
            'clinic' => config('clinic'),
            'services' => Service::options(),
        ];
    }

    /**
     * Needed on any page that shows the appointment-request form.
     *
     * @return array<string, mixed>
     */
    public static function form(): array
    {
        return [
            // Encrypted "page loaded at" time, checked when the form is submitted (spam protection).
            'formToken' => Crypt::encryptString((string) now()->timestamp),
            'minDate' => now()->format('Y-m-d'),
            'maxDate' => now()->addDays((int) config('clinic.request_window_days'))->format('Y-m-d'),
        ];
    }
}
