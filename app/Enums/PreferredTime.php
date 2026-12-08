<?php

namespace App\Enums;

enum PreferredTime: string
{
    case Morning = 'morning';
    case Afternoon = 'afternoon';

    public function label(): string
    {
        return ucfirst($this->value);
    }

    // A sensible starting time when staff turn the request into a real booking.
    public function suggestedTime(): string
    {
        return $this === self::Morning ? '09:00' : '14:00';
    }
}
