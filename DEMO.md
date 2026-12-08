# Demo mode

A safe way to let visitors try the staff system. Everything in it is **sample data**: fictional people, `555` phone numbers
and `.test` email addresses. No real personal data is involved.

## Live demo

**https://nkwa-health.vercel.app**: open [/login](https://nkwa-health.vercel.app/login) and use the Try a demo buttons. It is the public staff system plus website, running in demo mode on Vercel with sample data that resets when the server restarts (see [DEPLOY.md](DEPLOY.md)).

## Turning it on

Demo mode is **off by default**. To enable it, set this in `.env`:

```
APP_DEMO=true
```

Then seed the sample accounts and data (`php artisan migrate:fresh --seed`). Seeding is normally refused when
`APP_ENV=production`; `APP_DEMO=true` is the one deliberate exception so a public sandbox can be created.
**Never enable it on a database that holds real patients or staff**, because `migrate:fresh` wipes it.

With the flag on:

- The login page shows a **Try a demo** panel with one button per role. Each button signs in as the sample account below,
  with no password typed.
- A few account-level actions are locked and show a friendly message instead:
  creating or editing staff accounts, changing passwords (including password resets), editing the profile
  (so the sample emails stay intact), two-factor authentication and passkeys.
- Everything else works normally: patients, appointments, website requests and visit notes.

With the flag off, the demo sign-in URL answers 404, the panel is not sent to the browser and nothing is locked.
Both modes are covered by `tests/Feature/DemoModeTest.php`.

## Demo roles

All three accounts share the seeded password `password`, but the demo buttons do not need it.

### Admin: `admin@nkwa.test`

- Sees everything the other roles see, plus the **Staff** list and the **Audit log** (who changed what, and when).
- Registers and edits patients, books, reschedules and cancels appointments, confirms or declines website requests.
- Can read visit notes, but cannot write them.
- In demo mode, cannot create or edit staff accounts.

### Doctor: `doctor1@nkwa.test`

(`doctor2@nkwa.test` and `doctor3@nkwa.test` also exist, with password sign-in.)

- Has their own diary, plus the patients list.
- Writes and reads **visit notes** for their own appointments; saving a note marks the appointment completed.
- Registers and edits patients, and can cancel their own appointments.
- Cannot book appointments for others, handle website requests, or see the staff list or audit log.

### Receptionist: `reception1@nkwa.test`

(`reception2@nkwa.test` also exists, with password sign-in.)

- Registers and searches patients.
- Books, reschedules and cancels appointments, and confirms or declines website requests from the public form.
- **Cannot read visit notes**: clinical notes stay with doctors and admins.
- Cannot see the staff list or audit log.

## Things to try

1. As **Receptionist**, open Appointments, confirm a pending website request, and book it with a doctor.
2. As **Doctor**, open that appointment, write a visit note and save it.
3. As **Admin**, open the Audit log and find both changes.

## Keeping a public demo tidy

Visitors can change sample data, so reset it now and then with `php artisan migrate:fresh --seed` (for example from a
scheduled job). The public request form is rate-limited, but it can still add rows.

Settings live in `config/demo.php` (accounts, locked routes and the message), and the lock itself is
`app/Http/Middleware/BlockInDemoMode.php`.
