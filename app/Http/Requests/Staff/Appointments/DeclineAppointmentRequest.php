<?php

namespace App\Http\Requests\Staff\Appointments;

use Illuminate\Foundation\Http\FormRequest;

/**
 * Declining a website request. (Named "DeclineAppointmentRequest" because it is a Form Request
 * about declining an appointment REQUEST - not to be confused with the AppointmentRequest model.)
 */
class DeclineAppointmentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('update', $this->route('appointmentRequest'));
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return ['decline_reason' => ['nullable', 'string', 'max:255']];
    }
}
