<?php

namespace App\Models;

use App\Enums\Sex;
use App\Models\Concerns\Auditable;
use Database\Factories\PatientFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string|null $patient_number
 * @property string $first_name
 * @property string $last_name
 * @property Carbon $date_of_birth
 * @property Sex $sex
 * @property string $phone
 * @property string|null $email
 * @property string|null $address
 * @property string|null $city
 * @property string|null $emergency_contact_name
 * @property string|null $emergency_contact_phone
 * @property string|null $blood_group
 * @property string|null $allergies
 * @property string|null $medical_history
 */
class Patient extends Model
{
    /** @use HasFactory<PatientFactory> */
    use Auditable, HasFactory; // Auditable: every change is written to the audit log

    /**
     * $fillable lists the columns that may be set in bulk with Patient::create([...]).
     * It protects against a user sneaking extra fields into a request ("mass assignment").
     *
     * @var list<string>
     */
    protected $fillable = [
        'first_name', 'last_name', 'date_of_birth', 'sex', 'phone', 'email',
        'address', 'city', 'emergency_contact_name', 'emergency_contact_phone',
        'blood_group', 'allergies', 'medical_history',
    ];

    /**
     * Extra computed attributes included whenever the model is turned into JSON for the frontend.
     *
     * @var list<string>
     */
    protected $appends = ['full_name', 'age'];

    /**
     * Casts convert raw database values into richer PHP types and back.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'date_of_birth' => 'date:Y-m-d',
            'sex' => Sex::class,
        ];
    }

    /** @return HasMany<Appointment, $this> */
    public function appointments(): HasMany
    {
        return $this->hasMany(Appointment::class);
    }

    /** @return HasMany<VisitNote, $this> */
    public function visitNotes(): HasMany
    {
        return $this->hasMany(VisitNote::class);
    }

    protected static function booted(): void
    {
        // After a new patient is inserted we know the id, so we can build the patient number.
        static::created(function (Patient $patient) {
            $patient->patient_number = sprintf('P-%05d', $patient->id);
            $patient->saveQuietly(); // "quietly" = don't fire model events again
        });
    }

    /**
     * Accessor: $patient->full_name
     *
     * @return Attribute<string, never>
     */
    protected function fullName(): Attribute
    {
        return Attribute::get(fn (): string => trim($this->first_name.' '.$this->last_name));
    }

    /**
     * Accessor: $patient->age (in whole years)
     *
     * @return Attribute<int, never>
     */
    protected function age(): Attribute
    {
        return Attribute::get(fn () => (int) $this->date_of_birth->diffInYears(now(), absolute: true));
    }

    /**
     * Query scope: Patient::search('ama mensah') - every word must match
     * the name, patient number or phone number.
     *
     * @param  Builder<Patient>  $query
     */
    public function scopeSearch(Builder $query, ?string $term): void
    {
        foreach (preg_split('/\s+/', trim((string) $term), -1, PREG_SPLIT_NO_EMPTY) ?: [] as $word) {
            $like = '%'.addcslashes($word, '%_\\').'%';

            // The closure groups the ORs together: (a OR b OR c) AND (next word ...)
            $query->where(function (Builder $q) use ($like) {
                $q->where('first_name', 'like', $like)
                    ->orWhere('last_name', 'like', $like)
                    ->orWhere('patient_number', 'like', $like)
                    ->orWhere('phone', 'like', $like);
            });
        }
    }
}
