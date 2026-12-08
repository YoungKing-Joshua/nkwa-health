# Nkwa Health Clinic

A small clinic website and management system in one Laravel app: a photographic public site where families can request an
appointment, and a role-based staff area where reception books visits, doctors write notes, and admins see an audit trail.

![Home page hero](docs/screenshots/home-hero.jpg)

> **Everything here is sample data.** The clinic, doctors, patients, phone numbers and addresses are fictional
> (phone numbers use the `555` range). The photos are **stock placeholders** from Pixabay that will be replaced with real
> photographs; the people shown are not real staff or patients. See [Photo credits](#photo-credits).

## Features

### Public website

- **Home**: photographic hero, service strip, about section, three-step booking guide, doctors teaser and request form.
- **Services**: six services, each with a "Book now" link that preselects the service in the form, and a closing invitation band.
- **Doctors**: equal-height profile cards for the team.
- **Contact and book**: opening hours, location card and the appointment request form.
- **Request form with layered spam protection**: hidden honeypot field, signed form-load timestamp (too fast or too old
  is rejected), duplicate-pending-phone check, and a rate limit of 3 per minute / 8 per hour per IP.
- Responsive from 390px to wide desktop, with focus states and reduced-motion support.
- Design switches in one file (`resources/js/components/site/settings.ts`), photo framing in `images.ts`.

### Staff system

- **Roles**: admin, doctor and receptionist, one role per account.
- **Patients**: register, search by name, patient number or phone, view and edit. Records are never deleted.
- **Appointments**: book, reschedule, cancel, daily view with a doctor filter. Doctors cannot be double-booked.
- **Website requests**: pending requests appear above the diary; staff confirm (which books a real appointment) or decline.
- **Visit notes**: doctors write notes for their own appointments; saving a note completes the appointment.
- **Audit log**: every create, update and delete of a patient, visit note or request is recorded (who, when, old to new).
- **Dashboard** with the day's numbers and next appointments.
- Not included: billing, pharmacy, patient portal, email or SMS reminders.

## Screenshots

| Services                                   | Doctors                                  |
| ------------------------------------------ | ---------------------------------------- |
| ![Services](docs/screenshots/services.jpg) | ![Doctors](docs/screenshots/doctors.jpg) |

![Contact and booking](docs/screenshots/contact.jpg)

| Staff dashboard                                          | Patients                                         |
| -------------------------------------------------------- | ------------------------------------------------ |
| ![Staff dashboard](docs/screenshots/staff-dashboard.jpg) | ![Patients](docs/screenshots/staff-patients.jpg) |

![Appointments with website requests](docs/screenshots/staff-appointments.jpg)

## Tech stack

- **Backend**: PHP 8.3+, Laravel 13, Laravel Fortify (authentication), SQLite, policies for authorisation.
- **Frontend**: Inertia v3, React 19, TypeScript, Tailwind CSS v4, Vite.
- **Typed routes**: Laravel Wayfinder generates TypeScript route helpers.
- **Quality**: Pest (feature tests), PHPStan, Laravel Pint, ESLint and Prettier, GitHub Actions CI.

## Setup

Requirements: PHP 8.3+, Composer, Node 22+.

```bash
git clone https://github.com/YoungKing-Joshua/nkwa-health.git
cd nkwa-health
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed   # creates the SQLite file with fake demo data
composer dev                       # or: php artisan serve  +  npm run dev
```

Open http://localhost:8000 for the public site and http://localhost:8000/login for staff.
The clinic name comes from `APP_NAME` in `.env`, so the site can be rebranded without touching code.
Contact details and social links are `CLINIC_*` values in `.env` (see `config/clinic.php`).

### Demo accounts

**Live demo: https://nkwa-health.vercel.app** (sample data, resets on restart; use the Try a demo buttons on the login page).
To run your own, set `APP_DEMO=true` for one-click sign-in buttons and safe locks: see [DEMO.md](DEMO.md), and [DEPLOY.md](DEPLOY.md) for the Vercel setup.

Created by the seeder. The password for all of them is `password`. **Local use only**: the seeder refuses to run when
`APP_ENV=production`.

| Role         | Email                                           | Notes                                                  |
| ------------ | ----------------------------------------------- | ------------------------------------------------------ |
| Admin        | `admin@nkwa.test`                               | Everything, including staff accounts and the audit log |
| Doctor       | `doctor1@nkwa.test` (also `doctor2`, `doctor3`) | Own diary and visit notes                              |
| Receptionist | `reception1@nkwa.test` (also `reception2`)      | Patients and booking, no clinical notes                |

## Architecture: public site vs staff system

One project, two clearly separated areas that share only the base layout plumbing and the login screens.

|               | Public site                    | Staff system                              |
| ------------- | ------------------------------ | ----------------------------------------- |
| Routes        | `routes/site.php`              | `routes/staff.php`, `routes/settings.php` |
| Controllers   | `app/Http/Controllers/Site`    | `app/Http/Controllers/Staff`              |
| Form requests | `app/Http/Requests/Site`       | `app/Http/Requests/Staff`                 |
| Pages         | `resources/js/pages/site`      | `resources/js/pages/staff`                |
| Components    | `resources/js/components/site` | `resources/js/components/staff`           |
| Layouts       | `resources/js/layouts/site`    | `resources/js/layouts/staff`              |
| Tests         | `tests/Feature/Site`           | `tests/Feature/Staff`                     |

The public site is unauthenticated and can only create a **pending** `AppointmentRequest`. Staff review it and confirm or
decline; confirming creates the real appointment. Nothing on the public side can read patient data.
Shared site data (clinic details, services) comes from `app/Support/SiteData.php`.

## Roles and permissions

|                                    | Admin |        Doctor         | Receptionist |
| ---------------------------------- | :---: | :-------------------: | :----------: |
| Manage staff accounts              |  yes  |           -           |      -       |
| Register / edit patients           |  yes  |          yes          |     yes      |
| Book / reschedule appointments     |  yes  |           -           |     yes      |
| Cancel appointments                |  yes  |       own only        |     yes      |
| Confirm / decline website requests |  yes  |           -           |     yes      |
| Read visit notes                   |  yes  |          yes          |    **no**    |
| Write visit notes                  |   -   | own appointments only |      -       |
| Read audit log                     |  yes  |           -           |      -       |

Rules live in `app/Policies` and are covered by tests.

## Tests and checks

```bash
composer test          # Pint, PHPStan and the Pest suite (114 tests)
php artisan test       # tests only
npm run check          # ESLint and Prettier
npm run types:check    # TypeScript
```

CI (`.github/workflows/tests.yml`) runs the same checks on every push.

## Data safety

- `.env` and `*.sqlite` files are git-ignored and are never committed.
- Seed data is generated and fictional. Do not import real patient data into a development database.
- The demo password is public by design; never seed these accounts on a live server.

## Photo credits

All photos are temporary **Pixabay** placeholders (Pixabay Content License), saved locally and resized. They will be replaced
with real photos before any real use. Full list with photographers and links: [CREDITS.md](CREDITS.md).

## Design

The visual brief and reference layouts are in [`design/`](design/DESIGN.md).

## License

Code is released under the [MIT License](LICENSE). The placeholder photos are not covered by it.
