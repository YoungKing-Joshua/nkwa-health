<?php

namespace App\Http\Controllers\Staff;

use App\Http\Controllers\Controller;
use App\Models\AppointmentRequest;
use App\Models\AuditLog;
use App\Models\Patient;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AuditLogController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', AuditLog::class);

        $patientId = $request->integer('patient') ?: null;

        $logs = AuditLog::query()
            ->with(['user:id,name', 'patient:id,first_name,last_name,patient_number']) // eager-load to avoid N+1 queries
            ->when($patientId, fn ($query) => $query->where('patient_id', $patientId))
            ->latest('created_at')
            ->latest('id')
            ->paginate(25)
            ->withQueryString()
            ->through(fn (AuditLog $log) => [
                'id' => $log->id,
                'created_at' => $log->created_at->toIso8601String(),
                'event' => $log->event,
                'record' => class_basename($log->auditable_type),
                // No user = a website visitor (public request form) or the console/seeder.
                'user' => $log->user_id
                    ? $log->user->name
                    : ($log->auditable_type === AppointmentRequest::class ? 'Website visitor' : 'System'),
                'patient' => $log->patient_id ? [
                    'id' => $log->patient->id,
                    'name' => $log->patient->full_name,
                    'number' => $log->patient->patient_number,
                ] : null,
                'old_values' => $log->old_values,
                'new_values' => $log->new_values,
            ]);

        return Inertia::render('staff/audit-log/index', [
            'logs' => $logs,
            'patient' => $patientId ? Patient::find($patientId)?->only(['id', 'full_name']) : null,
        ]);
    }
}
