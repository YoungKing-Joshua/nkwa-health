<?php

namespace App\Enums;

enum RequestStatus: string
{
    case Pending = 'pending';
    case Confirmed = 'confirmed';
    case Declined = 'declined';
}
