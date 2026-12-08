<?php

namespace App\Enums;

enum Sex: string
{
    case Female = 'female';
    case Male = 'male';
    case Other = 'other';

    public function label(): string
    {
        return ucfirst($this->value);
    }

    /**
     * @return array<int, array{value: string, label: string}>
     */
    public static function options(): array
    {
        return array_map(
            fn (self $sex) => ['value' => $sex->value, 'label' => $sex->label()],
            self::cases(),
        );
    }
}
