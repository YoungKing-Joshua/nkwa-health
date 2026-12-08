<?php

namespace App\Models;

use App\Models\Concerns\Auditable;
use Database\Factories\VisitNoteFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * A doctor's notes for one appointment.
 *
 * @property int $id
 * @property int $appointment_id
 * @property int $patient_id
 * @property int $doctor_id
 * @property string|null $blood_pressure
 * @property string|null $temperature_c
 * @property int|null $pulse_bpm
 * @property string|null $weight_kg
 * @property string $complaint
 * @property string|null $examination
 * @property string|null $diagnosis
 * @property string|null $treatment_plan
 */
class VisitNote extends Model
{
    /** @use HasFactory<VisitNoteFactory> */
    use Auditable, HasFactory; // Auditable: changes to notes are part of the patient's audit trail

    /** @var list<string> */
    protected $fillable = [
        'appointment_id', 'patient_id', 'doctor_id',
        'blood_pressure', 'temperature_c', 'pulse_bpm', 'weight_kg',
        'complaint', 'examination', 'diagnosis', 'treatment_plan',
    ];

    /** @return BelongsTo<Appointment, $this> */
    public function appointment(): BelongsTo
    {
        return $this->belongsTo(Appointment::class);
    }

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

    // Tells the audit log which patient's chart this note belongs to.
    public function auditPatientId(): ?int
    {
        return $this->patient_id;
    }
}
