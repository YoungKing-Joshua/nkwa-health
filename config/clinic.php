<?php

/*
| Public-website details. The clinic NAME is not here - it comes from APP_NAME (config('app.name')).
| Every value below is a clearly marked placeholder; replace them in .env before going live.
*/

return [
    'phone' => env('CLINIC_PHONE', '+233 24 000 0000'),
    'email' => env('CLINIC_EMAIL', 'hello@example.com'),
    'address' => env('CLINIC_ADDRESS', '[Street address], Accra, Ghana'),
    'emergency_number' => env('CLINIC_EMERGENCY_NUMBER', '[Emergency number]'),
    'hours' => env('CLINIC_HOURS', 'Mon to Fri: 8:00 AM - 5:00 PM'),

    // How far ahead website visitors may ask for an appointment.
    'request_window_days' => 90,
];
