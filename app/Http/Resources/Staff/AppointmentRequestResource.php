<?php

namespace App\Http\Resources\Staff;

use App\Models\AppointmentRequest;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * What staff see for a request from the public website.
 *
 * @mixin AppointmentRequest
 */
class AppointmentRequestResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'phone' => $this->phone,
            'service' => $this->service->label(),
            'preferred_date' => $this->preferred_date->format('Y-m-d'),
            'preferred_time' => $this->preferred_time->label(),
            'received_at' => $this->created_at->toIso8601String(),
            'status' => $this->status->value,
        ];
    }
}
