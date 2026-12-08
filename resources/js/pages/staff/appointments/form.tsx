import { Form, Head, Link } from '@inertiajs/react';
import AppointmentController from '@/actions/App/Http/Controllers/Staff/AppointmentController';
import InputError from '@/components/input-error';
import NativeSelect from '@/components/staff/native-select';
import PatientPicker from '@/components/staff/patient-picker';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Appointment, Doctor } from '@/types';

export default function AppointmentForm({
    appointment,
    patient,
    doctors,
    defaultDate,
}: {
    appointment: Appointment | null;
    patient: { id: number; full_name: string; patient_number: string } | null;
    doctors: Doctor[];
    defaultDate: string;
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

                <Form {...formProps} className="space-y-5">
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label>Patient</Label>
                                <PatientPicker
                                    initial={patient}
                                    locked={appointment !== null}
                                />
                                <InputError message={errors.patient_id} />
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
                                            appointment?.time ?? '09:00'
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
                                    defaultValue={appointment?.reason ?? ''}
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
