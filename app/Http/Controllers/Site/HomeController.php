<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Support\SiteData;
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
            ...SiteData::shared(),
            ...SiteData::form(),
        ]);
    }
}
