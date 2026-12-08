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

    // Social profiles shown in the footer. Defaults point at each network's home page; set your own in .env.
    'social' => [
        'facebook' => env('CLINIC_FACEBOOK_URL', 'https://www.facebook.com/'),
        'x' => env('CLINIC_X_URL', 'https://x.com/'),
        'youtube' => env('CLINIC_YOUTUBE_URL', 'https://www.youtube.com/'),
        'linkedin' => env('CLINIC_LINKEDIN_URL', 'https://www.linkedin.com/'),
    ],

    // How far ahead website visitors may ask for an appointment.
    'request_window_days' => 90,
];
