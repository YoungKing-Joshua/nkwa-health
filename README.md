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

## Where things live (Laravel map)

- `app/Models` - Eloquent models (`Patient`, `Appointment`, `VisitNote`, `AuditLog`, `User`)
- `app/Http/Requests` - form requests (validation + "may this user do this?")
- `app/Policies` - authorisation rules per model
- `app/Models/Concerns/Auditable.php` - the audit-log trait
- `database/migrations`, `database/factories`, `database/seeders`
- `resources/js/pages` - Inertia/React pages
