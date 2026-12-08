<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Http\Requests\Site\StoreAppointmentRequest;
use App\Models\AppointmentRequest;
use Illuminate\Http\RedirectResponse;

class AppointmentRequestController extends Controller
{
    /**
     * Save a website visitor's request as "pending". Staff review it later.
     */
    public function store(StoreAppointmentRequest $request): RedirectResponse
    {
        AppointmentRequest::create([
            ...$request->safe()->only(['name', 'phone', 'service', 'preferred_date', 'preferred_time']),
            'phone_key' => AppointmentRequest::phoneKey($request->string('phone')->toString()),
        ]);

        // The page shows its own success panel; Form's "wasSuccessful" flag drives it.
        return back();
    }
}
