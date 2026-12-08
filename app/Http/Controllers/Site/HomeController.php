<?php

namespace App\Http\Controllers\Site;

use App\Enums\Service;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Crypt;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The public homepage. Everything on it is sample content; contact details come from config/clinic.php.
 */
class HomeController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('site/home', [
            'clinic' => config('clinic'),
            'services' => Service::options(),
            // Encrypted "page loaded at" time, checked when the form is submitted (spam protection).
            'formToken' => Crypt::encryptString((string) now()->timestamp),
            'minDate' => now()->format('Y-m-d'),
            'maxDate' => now()->addDays((int) config('clinic.request_window_days'))->format('Y-m-d'),
        ]);
    }
}
