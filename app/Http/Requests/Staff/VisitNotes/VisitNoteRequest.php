<?php

namespace App\Http\Requests\Staff\VisitNotes;

use App\Models\Appointment;
use App\Models\VisitNote;
use Illuminate\Foundation\Http\FormRequest;

class VisitNoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        $appointment = $this->route('appointment');

        if (! $appointment instanceof Appointment) {
            return false;
        }

        $note = $appointment->visitNote;

        return $note
            ? $this->user()->can('update', $note)
            : $this->user()->can('create', [VisitNote::class, $appointment]);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'blood_pressure' => ['nullable', 'string', 'regex:/^\d{2,3}\/\d{2,3}$/'],
            'temperature_c' => ['nullable', 'numeric', 'between:30,45'],
            'pulse_bpm' => ['nullable', 'integer', 'between:20,260'],
            'weight_kg' => ['nullable', 'numeric', 'between:0.5,500'],
            'complaint' => ['required', 'string', 'max:5000'],
            'examination' => ['nullable', 'string', 'max:5000'],
            'diagnosis' => ['nullable', 'string', 'max:5000'],
            'treatment_plan' => ['nullable', 'string', 'max:5000'],
        ];
    }

    public function messages(): array
    {
        return ['blood_pressure.regex' => 'Enter blood pressure like 120/80.'];
    }
}
