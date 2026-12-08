# Nkwa Health Clinic

A small clinic management system (MVP) built with Laravel, Inertia and React.
The clinic name is read from `APP_NAME` in `.env`, so it can be rebranded without touching code.

## What it does

| Area         | Details                                                                                                     |
| ------------ | ----------------------------------------------------------------------------------------------------------- |
| Roles        | `admin`, `doctor`, `receptionist` (one role per staff account)                                              |
| Patients     | Register, search (name / patient no. / phone), view, edit. Records are never deleted.                       |
| Appointments | Book, reschedule, cancel, daily view with doctor filter. Doctors cannot be double-booked.                   |
| Visit notes  | Doctors record notes per appointment; saving a note completes the appointment.                              |
| Audit log    | Every create/update/delete of a patient or visit note is recorded (who, when, old -> new). Admin-only page. |
| Not included | Billing, pharmacy, patient portal, email/SMS reminders.                                                     |

### Who can do what

|                                | Admin |        Doctor         | Receptionist |
| ------------------------------ | :---: | :-------------------: | :----------: |
| Manage staff accounts          |  yes  |           -           |      -       |
| Register / edit patients       |  yes  |          yes          |     yes      |
| Book / reschedule appointments |  yes  |           -           |     yes      |
| Cancel appointments            |  yes  |       own only        |     yes      |
| Read visit notes               |  yes  |          yes          |    **no**    |
| Write visit notes              |   -   | own appointments only |      -       |
| Read audit log                 |  yes  |           -           |      -       |

## Run it locally

Requirements: PHP 8.3+, Composer, Node 22+.

```bash
composer install
npm install
cp .env.example .env            # then: php artisan key:generate
php artisan migrate:fresh --seed   # creates the SQLite file + FAKE demo data
composer dev                     # or: php artisan serve  +  npm run dev
```

Demo logins (password for all: `password`) - created by the seeder, **local use only**:
`admin@nkwa.test`, `doctor1@nkwa.test` (also doctor2, doctor3), `reception1@nkwa.test` (also reception2).
The seeder refuses to run when `APP_ENV=production`.

Quality checks: `composer test` (Pint, PHPStan, tests) and `npm run check` / `npm run types:check`.

## Rebranding

Change `APP_NAME="Nkwa Health Clinic"` in `.env`. The sidebar, page titles and dashboard all read it from config.

## Data safety

- `.env` and `*.sqlite` files are git-ignored and must never be committed.
- All seed data is randomly generated and fictional (phone numbers use the 555 range).
- Do not import real patient data into a development database or commit database dumps.

## Public website and staff system

One project, two clearly separated areas:

|               | Public site                                           | Staff system                              |
| ------------- | ----------------------------------------------------- | ----------------------------------------- |
| Routes        | `routes/site.php` (`/`, `POST /appointment-requests`) | `routes/staff.php`, `routes/settings.php` |
| Controllers   | `app/Http/Controllers/Site`                           | `app/Http/Controllers/Staff`              |
| Form requests | `app/Http/Requests/Site`                              | `app/Http/Requests/Staff/*`               |
| Pages         | `resources/js/pages/site`                             | `resources/js/pages/staff`                |
| Components    | `resources/js/components/site`                        | `resources/js/components/staff`           |
| Layouts       | `resources/js/layouts/site`                           | `resources/js/layouts/staff`              |
| Tests         | `tests/Feature/Site`                                  | `tests/Feature/Staff`                     |

`auth/` and `settings/` pages (login, profile) are shared and stay where they were.

### Appointment requests

Visitors fill in the form at the bottom of `/`. It saves a **pending** `AppointmentRequest`; nothing is booked yet.
Staff (admin and receptionist) see pending requests at the top of the Appointments page and either **book** them
(which creates a real appointment and marks the request confirmed) or **decline** them. Every step is audit-logged.
Spam protection: hidden honeypot field, a signed form-load timestamp (too fast or too old is rejected),
a duplicate-pending-phone check, and a rate limit of 3 per minute / 8 per hour per IP.

### Placeholder content

All site content is sample content. Contact details come from `config/clinic.php` (set `CLINIC_PHONE`,
`CLINIC_EMAIL`, `CLINIC_ADDRESS`, `CLINIC_EMERGENCY_NUMBER`, `CLINIC_HOURS` in `.env`).

Pages: `/` (home), `/services`, `/doctors`, `/contact` (details, map placeholder and the request form;
`?service=laboratory` pre-selects a service).

Photos are Pixabay stock images saved in `public/images/site/` (credits in `CREDITS.md`). They are placeholders:
the people shown are **not** clinic staff. Swap them by changing the paths in `resources/js/components/site/images.ts`.
Team names and bios (fictional) live in `resources/js/components/site/content.ts`.

Hero bottom edge: straight by default; set `heroCurvedEdge = true` in `resources/js/components/site/settings.ts`
for the soft curve. Design notes are in `design/DESIGN.md`.

### Tests

Request-flow tests are written with Pest (`vendor/bin/pest`). The newest Pest needs PHP 8.4.1 or later; on older PHP,
plain `php artisan test` skips those files.

## Where things live (Laravel map)

- `app/Models` - Eloquent models (`Patient`, `Appointment`, `AppointmentRequest`, `VisitNote`, `AuditLog`, `User`)
- `app/Http/Requests` - form requests (validation + "may this user do this?")
- `app/Policies` - authorisation rules per model
- `app/Models/Concerns/Auditable.php` - the audit-log trait
- `database/migrations`, `database/factories`, `database/seeders`
- `resources/js/pages` - Inertia/React pages
