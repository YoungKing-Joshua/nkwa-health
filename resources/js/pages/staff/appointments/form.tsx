import { Form, Head, Link } from '@inertiajs/react';
import AppointmentController from '@/actions/App/Http/Controllers/Staff/AppointmentController';
import InputError from '@/components/input-error';
import NativeSelect from '@/components/staff/native-select';
import PatientPicker from '@/components/staff/patient-picker';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Appointment, Doctor, WebsiteRequest } from '@/types';

export default function AppointmentForm({
    appointment,
    patient,
    doctors,
    defaultDate,
    websiteRequest,
}: {
    appointment: Appointment | null;
    patient: { id: number; full_name: string; patient_number: string } | null;
    doctors: Doctor[];
    defaultDate: string;
    websiteRequest: (WebsiteRequest & { suggested_time: string }) | null;
}) {
    // One page for both "book" (appointment is null) and "reschedule".
    const formProps = appointment
        ? AppointmentController.update.form(appointment.id)
        : AppointmentController.store.form();

    return (
        <>
            <Head
                title={
                    appointment ? 'Reschedule appointment' : 'Book appointment'
                }
            />
            <div className="max-w-xl space-y-6 p-4">
                <h1 className="text-xl font-semibold">
                    {appointment
                        ? 'Reschedule appointment'
                        : 'Book appointment'}
                </h1>

                {websiteRequest && (
                    <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-100">
                        <p className="font-medium">
                            Confirming a request from the website
                        </p>
                        <p>
                            {websiteRequest.name} &middot;{' '}
                            <a
                                href={`tel:${websiteRequest.phone}`}
                                className="underline"
                            >
                                {websiteRequest.phone}
                            </a>{' '}
                            &middot; {websiteRequest.service} &middot; prefers{' '}
                            {websiteRequest.preferred_time.toLowerCase()} on{' '}
                            {websiteRequest.preferred_date}
                        </p>
                        <p className="mt-1 text-xs">
                            Pick their patient record below. New to the clinic?{' '}
                            <Link
                                href="/patients/create"
                                target="_blank"
                                className="underline"
                            >
                                Register them first
                            </Link>{' '}
                            (opens in a new tab), then come back here.
                        </p>
                    </div>
                )}

                <Form {...formProps} className="space-y-5">
                    {({ processing, errors }) => (
                        <>
                            {websiteRequest && (
                                <input
                                    type="hidden"
                                    name="appointment_request_id"
                                    value={websiteRequest.id}
                                />
                            )}
                            <div className="grid gap-2">
                                <Label>Patient</Label>
                                <PatientPicker
                                    initial={patient}
                                    locked={appointment !== null}
                                />
                                <InputError message={errors.patient_id} />
                                <InputError
                                    message={errors.appointment_request_id}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="doctor_id">Doctor</Label>
                                <NativeSelect
                                    id="doctor_id"
                                    name="doctor_id"
                                    defaultValue={appointment?.doctor?.id ?? ''}
                                    required
                                >
                                    <option value="" disabled>
                                        Select a doctor...
                                    </option>
                                    {doctors.map((d) => (
                                        <option key={d.id} value={d.id}>
                                            {d.name}
                                        </option>
                                    ))}
                                </NativeSelect>
                                <InputError message={errors.doctor_id} />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <div className="grid gap-2">
                                    <Label htmlFor="date">Date</Label>
                                    <Input
                                        id="date"
                                        name="date"
                                        type="date"
                                        defaultValue={
                                            appointment?.date ?? defaultDate
                                        }
                                        required
                                    />
                                    <InputError message={errors.date} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="time">Time</Label>
                                    <Input
                                        id="time"
                                        name="time"
                                        type="time"
                                        step={900}
                                        defaultValue={
                                            appointment?.time ??
                                            websiteRequest?.suggested_time ??
                                            '09:00'
                                        }
                                        required
                                    />
                                    <InputError message={errors.time} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="duration_minutes">
                                        Length
                                    </Label>
                                    <NativeSelect
                                        id="duration_minutes"
                                        name="duration_minutes"
                                        defaultValue={
                                            appointment?.duration_minutes ?? 30
                                        }
                                    >
                                        {[15, 30, 45, 60].map((m) => (
                                            <option key={m} value={m}>
                                                {m} min
                                            </option>
                                        ))}
                                    </NativeSelect>
                                    <InputError
                                        message={errors.duration_minutes}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="reason">Reason for visit</Label>
                                <Input
                                    id="reason"
                                    name="reason"
                                    defaultValue={
                                        appointment?.reason ??
                                        websiteRequest?.service ??
                                        ''
                                    }
                                />
                                <InputError message={errors.reason} />
                            </div>

                            <div className="flex gap-3">
                                <Button disabled={processing}>
                                    {appointment
                                        ? 'Save new time'
                                        : 'Book appointment'}
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/appointments">Cancel</Link>
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </>
    );
}

AppointmentForm.layout = {
    breadcrumbs: [
        { title: 'Appointments', href: '/appointments' },
        { title: 'Form', href: '#' },
    ],
};
