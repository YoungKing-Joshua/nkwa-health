import { Head, Link, usePage } from '@inertiajs/react';
import { CalendarPlus, History, Pencil } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { index as auditLogIndex } from '@/routes/audit-log';
import { edit } from '@/routes/patients';
import { create as bookAppointment } from '@/routes/appointments';
import type { Appointment, Patient } from '@/types';

function Field({
    label,
    value,
}: {
    label: string;
    value: string | number | null;
}) {
    return (
        <div>
            <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                {label}
            </dt>
            <dd className="mt-0.5 text-sm whitespace-pre-line">
                {value || '-'}
            </dd>
        </div>
    );
}

export default function PatientShow({
    patient,
    appointments,
}: {
    patient: Patient;
    appointments: Appointment[];
}) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title={patient.full_name} />
            <div className="space-y-6 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                        <h1 className="text-xl font-semibold">
                            {patient.full_name}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {patient.patient_number} &middot; {patient.age}{' '}
                            years &middot;{' '}
                            <span className="capitalize">{patient.sex}</span>
                        </p>
                    </div>
                    <div className="flex gap-2">
                        {auth.user.role === 'admin' && (
                            <Button variant="ghost" asChild>
                                <Link
                                    href={auditLogIndex({
                                        query: { patient: patient.id },
                                    })}
                                >
                                    <History /> History
                                </Link>
                            </Button>
                        )}
                        {auth.user.role !== 'doctor' && (
                            <Button asChild>
                                <Link
                                    href={bookAppointment({
                                        query: { patient: patient.id },
                                    })}
                                >
                                    <CalendarPlus /> Book appointment
                                </Link>
                            </Button>
                        )}
                        <Button variant="outline" asChild>
                            <Link href={edit(patient.id)}>
                                <Pencil /> Edit
                            </Link>
                        </Button>
                    </div>
                </div>

                {patient.allergies && (
                    <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
                        <strong>Allergies:</strong> {patient.allergies}
                    </div>
                )}

                <section className="rounded-xl border p-4">
                    <h2 className="mb-3 font-medium">Contact</h2>
                    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <Field label="Phone" value={patient.phone} />
                        <Field label="Email" value={patient.email} />
                        <Field
                            label="Date of birth"
                            value={patient.date_of_birth}
                        />
                        <Field label="Address" value={patient.address} />
                        <Field label="City" value={patient.city} />
                        <Field
                            label="Emergency contact"
                            value={[
                                patient.emergency_contact_name,
                                patient.emergency_contact_phone,
                            ]
                                .filter(Boolean)
                                .join(' - ')}
                        />
                    </dl>
                </section>

                <section className="rounded-xl border p-4">
                    <h2 className="mb-3 font-medium">Medical</h2>
                    <dl className="grid gap-4 sm:grid-cols-2">
                        <Field
                            label="Blood group"
                            value={patient.blood_group}
                        />
                        <Field
                            label="Medical history"
                            value={patient.medical_history}
                        />
                    </dl>
                </section>

                <section className="rounded-xl border p-4">
                    <h2 className="mb-3 font-medium">Appointments</h2>
                    {appointments.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            No appointments yet.
                        </p>
                    ) : (
                        <ul className="divide-y text-sm">
                            {appointments.map((a) => (
                                <li
                                    key={a.id}
                                    className="flex flex-wrap items-center justify-between gap-2 py-2"
                                >
                                    <span>
                                        {a.date} {a.time} with {a.doctor?.name}
                                        {a.reason && (
                                            <span className="text-muted-foreground">
                                                {' '}
                                                - {a.reason}
                                            </span>
                                        )}
                                    </span>
                                    <Badge
                                        variant="secondary"
                                        className="capitalize"
                                    >
                                        {a.status}
                                    </Badge>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </>
    );
}

PatientShow.layout = {
    breadcrumbs: [
        { title: 'Patients', href: '/patients' },
        { title: 'Patient', href: '#' },
    ],
};
