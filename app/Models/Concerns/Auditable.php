<?php

namespace App\Models\Concerns;

use App\Models\AuditLog;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Support\Facades\Auth;

/**
 * Add `use Auditable;` to a model and every create / update / delete of it
 * is written to the audit_logs table, with the signed-in user and what changed.
 *
 * Laravel runs any static method named boot<TraitName>() automatically when the model boots -
 * that is how this trait hooks into Eloquent's model events.
 */
trait Auditable
{
    /** Set to false (see withoutAuditing) e.g. when seeding fake data. */
    protected static bool $auditingEnabled = true;

    /** Columns never written into the log. */
    /** @var list<string> */
    private static array $auditIgnored = ['created_at', 'updated_at', 'password', 'remember_token'];

    public static function bootAuditable(): void
    {
        static::created(fn (self $model) => $model->writeAudit('created'));
        static::updated(fn (self $model) => $model->writeAudit('updated'));
        static::deleted(fn (self $model) => $model->writeAudit('deleted'));
    }

    /**
     * Run a callback without writing audit entries (used by the seeders).
     */
    public static function withoutAuditing(callable $callback): mixed
    {
        $previous = self::$auditingEnabled;
        self::$auditingEnabled = false;

        try {
            return $callback();
        } finally {
            self::$auditingEnabled = $previous;
        }
    }

    /**
     * The patient this record belongs to. A Patient is its own chart; other models override this.
     */
    public function auditPatientId(): ?int
    {
        return $this->getKey();
    }

    /** @return MorphMany<AuditLog, $this> */
    public function auditLogs(): MorphMany
    {
        return $this->morphMany(AuditLog::class, 'auditable');
    }

    private function writeAudit(string $event): void
    {
        if (! self::$auditingEnabled) {
            return;
        }

        $old = [];
        $new = [];

        if ($event === 'created') {
            $new = $this->getAttributes();
        } elseif ($event === 'updated') {
            // getChanges() = the columns that actually changed; getOriginal() = their previous values.
            $new = $this->getChanges();
            $old = array_intersect_key($this->getOriginal(), $new);
        } else {
            $old = $this->getAttributes();
        }

        $old = array_diff_key($old, array_flip(self::$auditIgnored));
        $new = array_diff_key($new, array_flip(self::$auditIgnored));

        // e.g. only updated_at was touched: nothing worth logging.
        if ($event === 'updated' && $new === []) {
            return;
        }

        AuditLog::create([
            'user_id' => Auth::id(),
            'patient_id' => $this->auditPatientId(),
            'auditable_type' => $this->getMorphClass(),
            'auditable_id' => $this->getKey(),
            'event' => $event,
            'old_values' => $old ?: null,
            'new_values' => $new ?: null,
            'ip_address' => request()->ip(),
        ]);
    }
}
