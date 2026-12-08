<?php

/*
| Public demo mode. Off by default; turn it on with APP_DEMO=true in .env.
|
| In demo mode the login page offers one-click sign-in as each sample account below, and a few
| account-level actions are locked (see App\Http\Middleware\BlockInDemoMode). The accounts are the
| fictional ones created by UserSeeder - never point this at real staff.
*/

return [
    'enabled' => (bool) env('APP_DEMO', false),

    // Only for hosted demos behind a proxy (see DEPLOY.md): trust X-Forwarded-* from these proxies, or * for any.
    'trusted_proxies' => env('TRUSTED_PROXIES'),

    // role value => sample account (must match UserSeeder) and what the button says.
    'accounts' => [
        'admin' => [
            'email' => 'admin@nkwa.test',
            'label' => 'Admin',
            'description' => 'Staff list, audit log and everything below.',
        ],
        'doctor' => [
            'email' => 'doctor1@nkwa.test',
            'label' => 'Doctor',
            'description' => 'Own diary, patients and visit notes.',
        ],
        'receptionist' => [
            'email' => 'reception1@nkwa.test',
            'label' => 'Receptionist',
            'description' => 'Patients, booking and website requests.',
        ],
    ],

    // Route names that are refused in demo mode (creating staff, passwords, 2FA, passkeys, profile email).
    'blocked_routes' => [
        'staff.create', 'staff.store', 'staff.update',
        'user-password.update', 'password.email', 'password.update',
        'profile.update',
        'two-factor.enable', 'two-factor.confirm', 'two-factor.disable', 'two-factor.regenerate-recovery-codes',
        'passkey.store', 'passkey.destroy',
    ],

    'message' => 'This is a public demo, so staff accounts, passwords and two-factor settings are locked. Everything else is yours to try.',
];
