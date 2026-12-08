import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import { index as appointmentsIndex } from '@/routes/appointments';
import { show } from '@/routes/patients';
import type { Appointment } from '@/types';

type Stats = {
    today_total: number;
    today_waiting: number;
    today_completed: number;
    patients: number;
    pending_requests: number | null; // null: this role doesn't handle website requests
};

function Stat({ label, value }: { label: string; value: number }) {
    return (
        <div className="rounded-xl border p-4">
            <div className="text-3xl font-semibold">{value}</div>
            <div className="text-sm text-muted-foreground">{label}</div>
        </div>
    );
}

export default function Dashboard({
    stats,
    today,
}: {
    stats: Stats;
    today: Appointment[];
}) {
    const { auth, name } = usePage().props;

    return (
        <>
            <Head title="Dashboard" />
            <div className="space-y-6 p-4">
                <div>
                    <h1 className="text-xl font-semibold">
                        Welcome, {auth.user.name}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {name} &middot;{' '}
                        <span className="capitalize">{auth.user.role}</span>
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Stat
                        label="Appointments today"
                        value={stats.today_total}
                    />
                    <Stat
                        label="Still to be seen"
                        value={stats.today_waiting}
                    />
                    <Stat
                        label="Completed today"
                        value={stats.today_completed}
                    />
                    <Stat label="Registered patients" value={stats.patients} />
                    {stats.pending_requests !== null && (
                        <Link href={appointmentsIndex()} className="rounded-xl">
                            <Stat
                                label="Website requests to review"
                                value={stats.pending_requests}
                            />
                        </Link>
                    )}
                </div>

                <section className="rounded-xl border p-4">
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="font-medium">Next up today</h2>
                        <Button variant="outline" size="sm" asChild>
                            <Link href={appointmentsIndex()}>Full diary</Link>
                        </Button>
                    </div>
                    {today.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            Nothing left on today's diary.
                        </p>
                    ) : (
                        <ul className="divide-y text-sm">
                            {today.map((a) => (
                                <li
                                    key={a.id}
                                    className="flex flex-wrap justify-between gap-2 py-2"
                                >
                                    <span>
                                        <strong>{a.time}</strong>{' '}
                                        {a.patient && (
                                            <Link
                                                href={show(a.patient.id)}
                                                className="underline-offset-4 hover:underline"
                                            >
                                                {a.patient.full_name}
                                            </Link>
                                        )}
                                        {a.reason && (
                                            <span className="text-muted-foreground">
                                                {' '}
                                                - {a.reason}
                                            </span>
                                        )}
                                    </span>
                                    <span className="text-muted-foreground">
                                        {a.doctor?.name}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
