<?php

namespace App\Http\Resources\Staff;

use App\Models\Appointment;
use App\Models\VisitNote;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * A Resource decides exactly which fields of a model are sent to the browser.
 * It also tells the page what the current user is allowed to do ("can").
 *
 * @mixin Appointment
 */
class AppointmentResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $user = $request->user();

        return [
            'id' => $this->id,
            'date' => $this->starts_at->format('Y-m-d'),
            'time' => $this->starts_at->format('H:i'),
            'end_time' => $this->ends_at->format('H:i'),
            'duration_minutes' => (int) $this->starts_at->diffInMinutes($this->ends_at),
            'status' => $this->status->value,
            'reason' => $this->reason,
            'cancellation_reason' => $this->cancellation_reason,
            // whenLoaded: only included if the controller eager-loaded the relationship.
            'patient' => $this->whenLoaded('patient', fn () => [
                'id' => $this->patient->id,
                'full_name' => $this->patient->full_name,
                'patient_number' => $this->patient->patient_number,
                'phone' => $this->patient->phone,
            ]),
            'doctor' => $this->whenLoaded('doctor', fn () => [
                'id' => $this->doctor->id,
                'name' => $this->doctor->name,
            ]),
            'has_visit_note' => $this->whenLoaded('visitNote', fn () => $this->visitNote !== null),
            'can' => [
                'reschedule' => $user->can('update', $this->resource),
                'cancel' => $user->can('cancel', $this->resource),
                // Doctor: write/edit this visit's note. Admin: read it.
                'record_visit' => $this->visitNote
                    ? $user->can('update', $this->visitNote)
                    : $user->can('create', [VisitNote::class, $this->resource]),
                'view_visit' => $this->visitNote !== null && $user->can('view', $this->visitNote),
            ],
        ];
    }
}
