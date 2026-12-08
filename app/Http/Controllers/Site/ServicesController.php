<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Support\SiteData;
use Inertia\Inertia;
use Inertia\Response;

/** Public "Our services" page: one detailed block per service. */
class ServicesController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('site/services', SiteData::shared());
    }
}
