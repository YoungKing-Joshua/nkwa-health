<?php

namespace App\Http\Controllers\Staff;

use App\Enums\RequestStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Staff\Appointments\DeclineAppointmentRequest;
use App\Models\AppointmentRequest;
use Illuminate\Http\RedirectResponse;

/**
 * Staff handling of requests that came in from the public website.
 * "Confirm" happens by booking a real appointment (AppointmentController@store);
 * this controller only handles "decline".
 */
class AppointmentRequestController extends Controller
{
    public function decline(DeclineAppointmentRequest $request, AppointmentRequest $appointmentRequest): RedirectResponse
    {
        $appointmentRequest->update([
            'status' => RequestStatus::Declined,
            'decline_reason' => $request->input('decline_reason'),
            'handled_by' => $request->user()->id,
            'handled_at' => now(),
        ]);

        $this->toast('Request declined.');

        return back();
    }
}
