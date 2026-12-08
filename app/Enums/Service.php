<?php

namespace App\Enums;

/**
 * The six services shown on the public site and offered in the request form.
 */
enum Service: string
{
    case GeneralConsultation = 'general-consultation';
    case Laboratory = 'laboratory';
    case MaternalChild = 'maternal-child';
    case Preventive = 'preventive';
    case Specialist = 'specialist';
    case Family = 'family';

    public function label(): string
    {
        return match ($this) {
            self::GeneralConsultation => 'General consultation',
            self::Laboratory => 'Laboratory services',
            self::MaternalChild => 'Maternal and child care',
            self::Preventive => 'Preventive healthcare',
            self::Specialist => 'Specialist care',
            self::Family => 'Family healthcare',
        };
    }

    public function description(): string
    {
        return match ($this) {
            self::GeneralConsultation => 'Everyday medical consultations and assessment.',
            self::Laboratory => 'Diagnostic testing and laboratory investigations.',
            self::MaternalChild => 'Healthcare for mothers and children.',
            self::Preventive => 'Routine health checks and preventive care.',
            self::Specialist => 'Specialist consultations, where available.',
            self::Family => 'Healthcare support for individuals and families.',
        };
    }

    /**
     * @return array<int, array{value: string, label: string, description: string}>
     */
    public static function options(): array
    {
        return array_map(
            fn (self $s) => ['value' => $s->value, 'label' => $s->label(), 'description' => $s->description()],
            self::cases(),
        );
    }
}
