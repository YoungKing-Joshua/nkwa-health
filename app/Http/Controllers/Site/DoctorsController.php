<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Support\SiteData;
use Inertia\Inertia;
use Inertia\Response;

/** Public "Our doctors" page: the full (sample) team. */
class DoctorsController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('site/doctors', SiteData::shared());
    }
}
