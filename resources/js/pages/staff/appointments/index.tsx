import { Head, Link, router, usePage } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import CancelAppointmentDialog from '@/components/staff/cancel-appointment-dialog';
import DeclineRequestDialog from '@/components/staff/decline-request-dialog';
import NativeSelect from '@/components/staff/native-select';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { create, edit, index } from '@/routes/appointments';
import { show } from '@/routes/patients';
import { edit as visitNote } from '@/routes/visit-notes';
import type { Appointment, Doctor, WebsiteRequest } from '@/types';

/** Add (or subtract) days from a 'YYYY-MM-DD' string without timezone surprises. */
function shiftDate(date: string, days: number): string {
    const d = new Date(`${date}T12:00:00`);
    d.setDate(d.getDate() + days);

    return d.toLocaleDateString('en-CA'); // en-CA prints YYYY-MM-DD
}

const statusStyle: Record<string, 'default' | 'secondary' | 'destructive'> = {
    scheduled: 'default',
    completed: 'secondary',
    cancelled: 'destructive',
};

export default function AppointmentsIndex({
    date,
    doctorId,
    appointments,
    doctors,
    requests,
}: {
    date: string;
    doctorId: number | null;
    appointments: Appointment[];
    doctors: Doctor[];
    requests: WebsiteRequest[];
}) {
    const { auth } = usePage().props;
    const go = (newDate: string, doctor: number | null = doctorId) =>
        router.get(
            index.url(),
            { date: newDate, doctor: doctor || undefined },
            { preserveState: true },
        );

    const pretty = new Date(`${date}T12:00:00`).toLocaleDateString(undefined, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    return (
        <>
            <Head title="Appointments" />
            <div className="space-y-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h1 className="text-xl font-semibold">Appointments</h1>
                    <Button asChild>
                        <Link href={create({ query: { date } })}>
                            <Plus /> Book appointment
                        </Link>
                    </Button>
                </div>

                {requests.length > 0 && (
                    <section
                        aria-labelledby="requests-heading"
                        className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900 dark:bg-emerald-950/30"
                    >
                        <h2 id="requests-heading" className="mb-1 font-medium">
                            Website requests{' '}
                            <Badge>{requests.length} pending</Badge>
                        </h2>
                        <p className="mb-3 text-sm text-muted-foreground">
                            Visitors who asked for an appointment on the public
                            site. Call or WhatsApp them, then confirm (book a
                            time) or decline.
                        </p>
                        <ul className="divide-y divide-emerald-200/70 text-sm dark:divide-emerald-900">
                            {requests.map((r) => (
                                <li
                                    key={r.id}
                                    className="flex flex-wrap items-center justify-between gap-2 py-2"
                                >
                                    <span>
                                        <strong>{r.name}</strong> &middot;{' '}
                                        <a
                                            href={`tel:${r.phone}`}
                                            className="underline"
                                        >
                                            {r.phone}
                                        </a>
                                        <span className="block text-muted-foreground">
                                            {r.service} &middot; prefers{' '}
                                            {r.preferred_time.toLowerCase()} on{' '}
                                            {r.preferred_date} &middot; received{' '}
                                            {new Date(
                                                r.received_at,
                                            ).toLocaleString()}
                                        </span>
                                    </span>
                                    <span className="whitespace-nowrap">
                                        <Button size="sm" asChild>
                                            <Link
                                                href={create({
                                                    query: { request: r.id },
                                                })}
                                            >
                                                Confirm
                                            </Link>
                                        </Button>
                                        <DeclineRequestDialog request={r} />
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                <div className="flex flex-wrap items-center gap-2">
                    <Button
                        variant="outline"
                        size="icon"
                        aria-label="Previous day"
                        onClick={() => go(shiftDate(date, -1))}
                    >
                        <ChevronLeft />
                    </Button>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => e.target.value && go(e.target.value)}
                        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                        aria-label="Choose date"
                    />
                    <Button
                        variant="outline"
                        size="icon"
                        aria-label="Next day"
                        onClick={() => go(shiftDate(date, 1))}
                    >
                        <ChevronRight />
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={() =>
                            go(new Date().toLocaleDateString('en-CA'))
                        }
                    >
                        Today
                    </Button>

                    {auth.user.role !== 'doctor' && (
                        <NativeSelect
                            className="ml-auto w-56"
                            value={doctorId ?? ''}
                            onChange={(e) =>
                                go(
                                    date,
                                    e.target.value
                                        ? Number(e.target.value)
                                        : null,
                                )
                            }
                            aria-label="Filter by doctor"
                        >
                            <option value="">All doctors</option>
                            {doctors.map((d) => (
                                <option key={d.id} value={d.id}>
                                    {d.name}
                                </option>
                            ))}
                        </NativeSelect>
                    )}
                </div>

                <p className="font-medium">{pretty}</p>

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 text-left">
                            <tr>
                                <th className="p-3">Time</th>
                                <th className="p-3">Patient</th>
                                <th className="p-3">Doctor</th>
                                <th className="p-3">Reason</th>
                                <th className="p-3">Status</th>
                                <th className="p-3" />
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.map((a) => (
                                <tr key={a.id} className="border-t align-top">
                                    <td className="p-3 whitespace-nowrap">
                                        {a.time} - {a.end_time}
                                    </td>
                                    <td className="p-3">
                                        {a.patient && (
                                            <Link
                                                href={show(a.patient.id)}
                                                className="font-medium underline-offset-4 hover:underline"
                                            >
                                                {a.patient.full_name}
                                            </Link>
                                        )}
                                        <div className="text-xs text-muted-foreground">
                                            {a.patient?.phone}
                                        </div>
                                    </td>
                                    <td className="p-3">{a.doctor?.name}</td>
                                    <td className="p-3">
                                        {a.reason ?? '-'}
                                        {a.cancellation_reason && (
                                            <div className="text-xs text-muted-foreground">
                                                Cancelled:{' '}
                                                {a.cancellation_reason}
                                            </div>
                                        )}
                                    </td>
                                    <td className="p-3">
                                        <Badge
                                            variant={statusStyle[a.status]}
                                            className="capitalize"
                                        >
                                            {a.status}
                                        </Badge>
                                    </td>
                                    <td className="p-3 text-right whitespace-nowrap">
                                        {a.can.record_visit && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                asChild
                                            >
                                                <Link href={visitNote(a.id)}>
                                                    {a.has_visit_note
                                                        ? 'Edit note'
                                                        : 'Record visit'}
                                                </Link>
                                            </Button>
                                        )}
                                        {!a.can.record_visit &&
                                            a.can.view_visit && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    asChild
                                                >
                                                    <Link
                                                        href={visitNote(a.id)}
                                                    >
                                                        View note
                                                    </Link>
                                                </Button>
                                            )}
                                        {a.can.reschedule && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                asChild
                                            >
                                                <Link href={edit(a.id)}>
                                                    Reschedule
                                                </Link>
                                            </Button>
                                        )}
                                        {a.can.cancel && (
                                            <CancelAppointmentDialog
                                                appointment={a}
                                            />
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {appointments.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="p-6 text-center text-muted-foreground"
                                    >
                                        No appointments on this day.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

AppointmentsIndex.layout = {
    breadcrumbs: [{ title: 'Appointments', href: '/appointments' }],
};
