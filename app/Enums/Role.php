<?php

namespace App\Enums;

/**
 * The three kinds of staff account in the clinic.
 *
 * A "backed enum" stores a plain string in the database ('admin', 'doctor', ...)
 * while giving us a type-safe PHP object to work with in code.
 */
enum Role: string
{
    case Admin = 'admin';
    case Doctor = 'doctor';
    case Receptionist = 'receptionist';

    public function label(): string
    {
        return ucfirst($this->value);
    }

    /**
     * Role options for dropdowns: [['value' => 'admin', 'label' => 'Admin'], ...]
     *
     * @return array<int, array{value: string, label: string}>
     */
    public static function options(): array
    {
        return array_map(
            fn (self $role) => ['value' => $role->value, 'label' => $role->label()],
            self::cases(),
        );
    }
}
