<?php

namespace App\Http\Controllers\Site;

use App\Enums\Service;
use App\Http\Controllers\Controller;
use App\Support\SiteData;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Public "Contact and book" page: clinic details plus the appointment-request form.
 * A service can be pre-selected with ?service=laboratory (used by the "Request this service" links).
 */
class ContactController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $selected = Service::tryFrom((string) $request->query('service')) ?? Service::cases()[0];

        return Inertia::render('site/contact', [
            ...SiteData::shared(),
            ...SiteData::form(),
            'selectedService' => $selected->value,
        ]);
    }
}
