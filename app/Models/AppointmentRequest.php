<?php

namespace App\Models;

use App\Enums\PreferredTime;
use App\Enums\RequestStatus;
use App\Enums\Service;
use App\Models\Concerns\Auditable;
use Database\Factories\AppointmentRequestFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * An appointment REQUEST from the public website. It stays "pending" until staff
 * either confirm it (by booking a real Appointment) or decline it.
 *
 * @property int $id
 * @property string $name
 * @property string $phone
 * @property string $phone_key
 * @property Service $service
 * @property Carbon $preferred_date
 * @property PreferredTime $preferred_time
 * @property RequestStatus $status
 * @property int|null $appointment_id
 * @property int|null $handled_by
 * @property Carbon|null $handled_at
 * @property string|null $decline_reason
 * @property Carbon $created_at
 */
class AppointmentRequest extends Model
{
    /** @use HasFactory<AppointmentRequestFactory> */
    use Auditable, HasFactory; // Auditable: creation and every staff decision is logged

    /** @var list<string> */
    protected $fillable = [
        'name', 'phone', 'phone_key', 'service', 'preferred_date', 'preferred_time',
        'status', 'appointment_id', 'handled_by', 'handled_at', 'decline_reason',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'service' => Service::class,
            'preferred_date' => 'date:Y-m-d',
            'preferred_time' => PreferredTime::class,
            'status' => RequestStatus::class,
            'handled_at' => 'datetime',
        ];
    }

    /** @return BelongsTo<Appointment, $this> */
    public function appointment(): BelongsTo
    {
        return $this->belongsTo(Appointment::class);
    }

    /** @return BelongsTo<User, $this> */
    public function handler(): BelongsTo
    {
        return $this->belongsTo(User::class, 'handled_by');
    }

    public function isPending(): bool
    {
        return $this->status === RequestStatus::Pending;
    }

    /**
     * Digits only, so "+233 24-000 0000" and "0240000000"-style variants of one number compare equal.
     */
    public static function phoneKey(string $phone): string
    {
        return preg_replace('/\D+/', '', $phone) ?? '';
    }

    /**
     * Audit trail link: once a request becomes a booking, its changes belong to that patient's chart.
     * A brand-new website request has no patient yet, so this is null.
     */
    public function auditPatientId(): ?int
    {
        return $this->appointment_id
            ? Appointment::query()->whereKey($this->appointment_id)->value('patient_id')
            : null;
    }
}
