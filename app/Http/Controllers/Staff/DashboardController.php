<?php

namespace App\Http\Controllers\Staff;

use App\Enums\AppointmentStatus;
use App\Http\Controllers\Controller;
use App\Http\Resources\Staff\AppointmentResource;
use App\Models\Appointment;
use App\Models\Patient;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    // An "invokable" controller: one class, one action, called via __invoke.
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        // Doctors see their own day; admin and front desk see the whole clinic.
        $today = Appointment::query()
            ->onDate(now())
            ->forDoctor($user->isDoctor() ? $user->id : null);

        return Inertia::render('staff/dashboard', [
            'stats' => [
                'today_total' => (clone $today)->count(),
                'today_waiting' => (clone $today)->where('status', AppointmentStatus::Scheduled->value)->count(),
                'today_completed' => (clone $today)->where('status', AppointmentStatus::Completed->value)->count(),
                'patients' => Patient::count(),
            ],
            'today' => AppointmentResource::collection(
                (clone $today)->where('status', AppointmentStatus::Scheduled->value)
                    ->with(['patient', 'doctor'])
                    ->orderBy('starts_at')
                    ->limit(8)
                    ->get()
            )->resolve(),
        ]);
    }
}
