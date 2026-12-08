<?php

namespace App\Models;

use App\Enums\AppointmentStatus;
use Carbon\CarbonInterface;
use Database\Factories\AppointmentFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $patient_id
 * @property int $doctor_id
 * @property int|null $created_by
 * @property Carbon $starts_at
 * @property Carbon $ends_at
 * @property string|null $reason
 * @property AppointmentStatus $status
 * @property string|null $cancellation_reason
 * @property-read Patient $patient
 * @property-read User $doctor
 */
class Appointment extends Model
{
    /** @use HasFactory<AppointmentFactory> */
    use HasFactory;

    /** @var list<string> */
    protected $fillable = [
        'patient_id', 'doctor_id', 'created_by', 'starts_at', 'ends_at',
        'reason', 'status', 'cancellation_reason',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'starts_at' => 'datetime',
            'ends_at' => 'datetime',
            'status' => AppointmentStatus::class,
        ];
    }

    // --- Relationships: let us write $appointment->patient, $appointment->doctor ---

    /** @return BelongsTo<Patient, $this> */
    public function patient(): BelongsTo
    {
        return $this->belongsTo(Patient::class);
    }

    /** @return BelongsTo<User, $this> */
    public function doctor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'doctor_id');
    }

    /** @return BelongsTo<User, $this> */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /** @return HasOne<VisitNote, $this> */
    public function visitNote(): HasOne
    {
        return $this->hasOne(VisitNote::class);
    }

    public function isScheduled(): bool
    {
        return $this->status === AppointmentStatus::Scheduled;
    }

    // --- Query scopes: Appointment::onDate('2026-12-08')->forDoctor(3)->get() ---

    /** @param  Builder<Appointment>  $query */
    public function scopeOnDate(Builder $query, CarbonInterface $date): void
    {
        $query->whereBetween('starts_at', [$date->copy()->startOfDay(), $date->copy()->endOfDay()]);
    }

    /** @param  Builder<Appointment>  $query */
    public function scopeForDoctor(Builder $query, ?int $doctorId): void
    {
        $query->when($doctorId, fn (Builder $q) => $q->where('doctor_id', $doctorId));
    }

    /**
     * Scheduled appointments for this doctor that overlap the given time window.
     * Two periods overlap when each one starts before the other ends.
     *
     * @param  Builder<Appointment>  $query
     */
    public function scopeOverlapping(Builder $query, int $doctorId, CarbonInterface $start, CarbonInterface $end): void
    {
        $query->where('doctor_id', $doctorId)
            ->where('status', AppointmentStatus::Scheduled->value)
            ->where('starts_at', '<', $end)
            ->where('ends_at', '>', $start);
    }
}
