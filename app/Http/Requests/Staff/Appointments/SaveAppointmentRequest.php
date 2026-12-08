<?php

namespace App\Http\Requests\Staff\Appointments;

use App\Models\Appointment;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

/**
 * Validation for booking a new appointment and rescheduling an existing one.
 */
class SaveAppointmentRequest extends FormRequest
{
    public function authorize(): bool
    {
        $appointment = $this->route('appointment');

        return $appointment instanceof Appointment
            ? $this->user()->can('update', $appointment)
            : $this->user()->can('create', Appointment::class);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            // The patient is chosen when booking; it cannot change on reschedule.
            'patient_id' => [$this->isRescheduling() ? 'prohibited' : 'required', 'exists:patients,id'],
            // The chosen user must really be a doctor.
            'doctor_id' => ['required', Rule::exists('users', 'id')->where('role', 'doctor')],
            'date' => ['required', 'date_format:Y-m-d'],
            'time' => ['required', 'date_format:H:i'],
            'duration_minutes' => ['required', 'integer', Rule::in([15, 30, 45, 60])],
            'reason' => ['nullable', 'string', 'max:255'],
            // Set when the booking confirms a request from the public website.
            'appointment_request_id' => [
                $this->isRescheduling() ? 'prohibited' : 'nullable',
                'integer',
                Rule::exists('appointment_requests', 'id')->where('status', 'pending'),
            ],
        ];
    }

    /**
     * Extra checks that need several fields at once. Runs after the basic rules pass.
     *
     * @return array<int, callable>
     */
    public function after(): array
    {
        return [
            function (Validator $validator) {
                if ($validator->errors()->isNotEmpty()) {
                    return;
                }

                if ($this->startsAt()->isPast()) {
                    $validator->errors()->add('time', 'The appointment must be in the future.');

                    return;
                }

                $current = $this->route('appointment'); // null when booking

                $query = Appointment::overlapping((int) $this->input('doctor_id'), $this->startsAt(), $this->endsAt());

                // When rescheduling, an appointment must not count as clashing with itself.
                if ($current instanceof Appointment) {
                    $query->whereKeyNot($current->getKey());
                }

                $clash = $query->exists();

                if ($clash) {
                    $validator->errors()->add('time', 'This doctor already has an appointment at that time.');
                }
            },
        ];
    }

    public function startsAt(): CarbonImmutable
    {
        return CarbonImmutable::createFromFormat('Y-m-d H:i', $this->input('date').' '.$this->input('time'));
    }

    public function endsAt(): CarbonImmutable
    {
        return $this->startsAt()->addMinutes((int) $this->input('duration_minutes'));
    }

    /**
     * The doctors' diary columns we store (the form's date/time/duration are combined).
     *
     * @return array<string, mixed>
     */
    public function appointmentData(): array
    {
        return [
            'doctor_id' => (int) $this->input('doctor_id'),
            'starts_at' => $this->startsAt(),
            'ends_at' => $this->endsAt(),
            'reason' => $this->input('reason'),
        ];
    }

    private function isRescheduling(): bool
    {
        return $this->route('appointment') instanceof Appointment;
    }
}
