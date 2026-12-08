import { Form, Head, Link } from '@inertiajs/react';
import VisitNoteController from '@/actions/App/Http/Controllers/Staff/VisitNoteController';
import InputError from '@/components/input-error';
import Textarea from '@/components/staff/textarea';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Note = {
    blood_pressure: string | null;
    temperature_c: string | null;
    pulse_bpm: number | null;
    weight_kg: string | null;
    complaint: string;
    examination: string | null;
    diagnosis: string | null;
    treatment_plan: string | null;
};

export default function VisitNoteEdit({
    appointment,
    patient,
    note,
    canEdit,
}: {
    appointment: {
        id: number;
        date: string;
        time: string;
        reason: string | null;
        doctor: string;
    };
    patient: {
        id: number;
        full_name: string;
        patient_number: string;
        age: number;
        sex: string;
        allergies: string | null;
        medical_history: string | null;
    };
    note: Note | null;
    canEdit: boolean;
}) {
    return (
        <>
            <Head title={`Visit note - ${patient.full_name}`} />
            <div className="max-w-3xl space-y-6 p-4">
                <div>
                    <h1 className="text-xl font-semibold">Visit note</h1>
                    <p className="text-sm text-muted-foreground">
                        <Link
                            href={`/patients/${patient.id}`}
                            className="underline"
                        >
                            {patient.full_name}
                        </Link>{' '}
                        ({patient.patient_number}, {patient.age} yrs,{' '}
                        {patient.sex}) &middot; {appointment.date}{' '}
                        {appointment.time} with {appointment.doctor}
                        {appointment.reason && (
                            <> &middot; {appointment.reason}</>
                        )}
                    </p>
                </div>

                {patient.allergies && (
                    <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
                        <strong>Allergies:</strong> {patient.allergies}
                    </div>
                )}
                {patient.medical_history && (
                    <p className="text-sm">
                        <strong>History:</strong> {patient.medical_history}
                    </p>
                )}

                <Form
                    {...VisitNoteController.update.form(appointment.id)}
                    className="space-y-5"
                >
                    {({ processing, errors }) => (
                        <fieldset disabled={!canEdit} className="space-y-5">
                            <div className="grid gap-4 sm:grid-cols-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="blood_pressure">
                                        BP (mmHg)
                                    </Label>
                                    <Input
                                        id="blood_pressure"
                                        name="blood_pressure"
                                        placeholder="120/80"
                                        defaultValue={
                                            note?.blood_pressure ?? ''
                                        }
                                    />
                                    <InputError
                                        message={errors.blood_pressure}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="temperature_c">
                                        Temp (&deg;C)
                                    </Label>
                                    <Input
                                        id="temperature_c"
                                        name="temperature_c"
                                        type="number"
                                        step="0.1"
                                        defaultValue={note?.temperature_c ?? ''}
                                    />
                                    <InputError
                                        message={errors.temperature_c}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pulse_bpm">
                                        Pulse (bpm)
                                    </Label>
                                    <Input
                                        id="pulse_bpm"
                                        name="pulse_bpm"
                                        type="number"
                                        defaultValue={note?.pulse_bpm ?? ''}
                                    />
                                    <InputError message={errors.pulse_bpm} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="weight_kg">
                                        Weight (kg)
                                    </Label>
                                    <Input
                                        id="weight_kg"
                                        name="weight_kg"
                                        type="number"
                                        step="0.1"
                                        defaultValue={note?.weight_kg ?? ''}
                                    />
                                    <InputError message={errors.weight_kg} />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="complaint">
                                    Presenting complaint
                                </Label>
                                <Textarea
                                    id="complaint"
                                    name="complaint"
                                    defaultValue={
                                        note?.complaint ??
                                        appointment.reason ??
                                        ''
                                    }
                                    required
                                />
                                <InputError message={errors.complaint} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="examination">
                                    Examination findings
                                </Label>
                                <Textarea
                                    id="examination"
                                    name="examination"
                                    defaultValue={note?.examination ?? ''}
                                />
                                <InputError message={errors.examination} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="diagnosis">Diagnosis</Label>
                                <Textarea
                                    id="diagnosis"
                                    name="diagnosis"
                                    defaultValue={note?.diagnosis ?? ''}
                                />
                                <InputError message={errors.diagnosis} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="treatment_plan">
                                    Treatment plan
                                </Label>
                                <Textarea
                                    id="treatment_plan"
                                    name="treatment_plan"
                                    defaultValue={note?.treatment_plan ?? ''}
                                />
                                <InputError message={errors.treatment_plan} />
                            </div>

                            <div className="flex gap-3">
                                {canEdit && (
                                    <Button disabled={processing}>
                                        Save visit note
                                    </Button>
                                )}
                                <Button variant="outline" type="button" asChild>
                                    <Link href={`/patients/${patient.id}`}>
                                        {canEdit ? 'Cancel' : 'Back'}
                                    </Link>
                                </Button>
                            </div>
                        </fieldset>
                    )}
                </Form>
            </div>
        </>
    );
}

VisitNoteEdit.layout = {
    breadcrumbs: [
        { title: 'Appointments', href: '/appointments' },
        { title: 'Visit note', href: '#' },
    ],
};
