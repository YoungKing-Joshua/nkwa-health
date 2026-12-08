<?php

namespace App\Http\Requests\Site;

use App\Enums\PreferredTime;
use App\Enums\Service;
use App\Models\AppointmentRequest;
use Carbon\CarbonImmutable;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

/**
 * Validation for the public "request an appointment" form.
 * Anyone can submit it, so besides normal rules it has simple spam checks:
 *  - a hidden "website" field that real people never fill in (honeypot)
 *  - a signed timestamp: forms submitted within 3 seconds of loading are bots
 *  - duplicate check: one pending request per phone number
 * Rate limiting is applied separately on the route (see AppServiceProvider).
 */
class StoreAppointmentRequest extends FormRequest
{
    private const MIN_SECONDS_TO_FILL = 3;

    private const MAX_FORM_AGE_HOURS = 12;

    public function authorize(): bool
    {
        return true; // public form
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $window = (int) config('clinic.request_window_days');

        return [
            'name' => ['required', 'string', 'min:2', 'max:100'],
            'phone' => ['required', 'string', 'regex:/^[0-9+()\-\s]{7,20}$/'],
            'service' => ['required', Rule::enum(Service::class)],
            'preferred_date' => [
                'required', 'date_format:Y-m-d',
                'after_or_equal:today', 'before_or_equal:'.now()->addDays($window)->format('Y-m-d'),
            ],
            'preferred_time' => ['required', Rule::enum(PreferredTime::class)],

            // Honeypot: must stay empty. Hidden from people with CSS, tempting to bots.
            'website' => ['prohibited'],
            'form_token' => ['required', 'string'],
        ];
    }

    public function messages(): array
    {
        return [
            'phone.regex' => 'Please enter a valid phone or WhatsApp number.',
            'preferred_date.after_or_equal' => 'Please choose today or a future date.',
            'preferred_date.before_or_equal' => 'Please choose a date within the next '.config('clinic.request_window_days').' days.',
            'website.prohibited' => 'We could not accept this request.',
        ];
    }

    /**
     * Cross-field checks that run after the basic rules pass.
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

                // The clinic is closed at weekends.
                if (CarbonImmutable::createFromFormat('Y-m-d', $this->input('preferred_date'))->isWeekend()) {
                    $validator->errors()->add('preferred_date', 'The clinic is open Monday to Friday. Please choose a weekday.');

                    return;
                }

                if (! $this->formTokenIsPlausible()) {
                    $validator->errors()->add('form', 'Please wait a moment and try again, or refresh the page.');

                    return;
                }

                $duplicate = AppointmentRequest::query()
                    ->where('phone_key', AppointmentRequest::phoneKey((string) $this->input('phone')))
                    ->where('status', 'pending')
                    ->exists();

                if ($duplicate) {
                    $validator->errors()->add('phone', 'We already have a pending request for this number. We will be in touch soon.');
                }
            },
        ];
    }

    /**
     * The token is the page-load time, encrypted by the server so it cannot be forged.
     */
    private function formTokenIsPlausible(): bool
    {
        try {
            $loadedAt = CarbonImmutable::createFromTimestamp((int) Crypt::decryptString((string) $this->input('form_token')));
        } catch (DecryptException) {
            return false;
        }

        return $loadedAt->diffInSeconds(now(), absolute: true) >= self::MIN_SECONDS_TO_FILL
            && $loadedAt->diffInHours(now(), absolute: true) < self::MAX_FORM_AGE_HOURS;
    }
}
