import { Form, Head, Link } from '@inertiajs/react';
import PatientController from '@/actions/App/Http/Controllers/Staff/PatientController';
import InputError from '@/components/input-error';
import NativeSelect from '@/components/staff/native-select';
import Textarea from '@/components/staff/textarea';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Option, Patient } from '@/types';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function PatientForm({
    patient,
    sexes,
}: {
    patient: Patient | null;
    sexes: Option[];
}) {
    // One form for both "register" (patient is null) and "edit".
    const formProps = patient
        ? PatientController.update.form(patient.id)
        : PatientController.store.form();

    return (
        <>
            <Head
                title={
                    patient ? `Edit ${patient.full_name}` : 'Register patient'
                }
            />
            <div className="max-w-3xl space-y-6 p-4">
                <h1 className="text-xl font-semibold">
                    {patient ? `Edit ${patient.full_name}` : 'Register patient'}
                </h1>

                <Form {...formProps} className="space-y-5">
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="first_name">
                                        First name
                                    </Label>
                                    <Input
                                        id="first_name"
                                        name="first_name"
                                        defaultValue={patient?.first_name}
                                        required
                                    />
                                    <InputError message={errors.first_name} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="last_name">Last name</Label>
                                    <Input
                                        id="last_name"
                                        name="last_name"
                                        defaultValue={patient?.last_name}
                                        required
                                    />
                                    <InputError message={errors.last_name} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="date_of_birth">
                                        Date of birth
                                    </Label>
                                    <Input
                                        id="date_of_birth"
                                        name="date_of_birth"
                                        type="date"
                                        defaultValue={patient?.date_of_birth}
                                        required
                                    />
                                    <InputError
                                        message={errors.date_of_birth}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="sex">Sex</Label>
                                    <NativeSelect
                                        id="sex"
                                        name="sex"
                                        defaultValue={patient?.sex ?? ''}
                                        required
                                    >
                                        <option value="" disabled>
                                            Select...
                                        </option>
                                        {sexes.map((s) => (
                                            <option
                                                key={s.value}
                                                value={s.value}
                                            >
                                                {s.label}
                                            </option>
                                        ))}
                                    </NativeSelect>
                                    <InputError message={errors.sex} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input
                                        id="phone"
                                        name="phone"
                                        defaultValue={patient?.phone}
                                        required
                                    />
                                    <InputError message={errors.phone} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="email">
                                        Email (optional)
                                    </Label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        defaultValue={patient?.email ?? ''}
                                    />
                                    <InputError message={errors.email} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input
                                        id="address"
                                        name="address"
                                        defaultValue={patient?.address ?? ''}
                                    />
                                    <InputError message={errors.address} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="city">City</Label>
                                    <Input
                                        id="city"
                                        name="city"
                                        defaultValue={patient?.city ?? ''}
                                    />
                                    <InputError message={errors.city} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="emergency_contact_name">
                                        Emergency contact name
                                    </Label>
                                    <Input
                                        id="emergency_contact_name"
                                        name="emergency_contact_name"
                                        defaultValue={
                                            patient?.emergency_contact_name ??
                                            ''
                                        }
                                    />
                                    <InputError
                                        message={errors.emergency_contact_name}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="emergency_contact_phone">
                                        Emergency contact phone
                                    </Label>
                                    <Input
                                        id="emergency_contact_phone"
                                        name="emergency_contact_phone"
                                        defaultValue={
                                            patient?.emergency_contact_phone ??
                                            ''
                                        }
                                    />
                                    <InputError
                                        message={errors.emergency_contact_phone}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="blood_group">
                                        Blood group
                                    </Label>
                                    <NativeSelect
                                        id="blood_group"
                                        name="blood_group"
                                        defaultValue={
                                            patient?.blood_group ?? ''
                                        }
                                    >
                                        <option value="">Unknown</option>
                                        {BLOOD_GROUPS.map((g) => (
                                            <option key={g} value={g}>
                                                {g}
                                            </option>
                                        ))}
                                    </NativeSelect>
                                    <InputError message={errors.blood_group} />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="allergies">Allergies</Label>
                                <Textarea
                                    id="allergies"
                                    name="allergies"
                                    defaultValue={patient?.allergies ?? ''}
                                />
                                <InputError message={errors.allergies} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="medical_history">
                                    Medical history
                                </Label>
                                <Textarea
                                    id="medical_history"
                                    name="medical_history"
                                    defaultValue={
                                        patient?.medical_history ?? ''
                                    }
                                />
                                <InputError message={errors.medical_history} />
                            </div>

                            <div className="flex gap-3">
                                <Button disabled={processing}>
                                    {patient
                                        ? 'Save changes'
                                        : 'Register patient'}
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link
                                        href={
                                            patient
                                                ? `/patients/${patient.id}`
                                                : '/patients'
                                        }
                                    >
                                        Cancel
                                    </Link>
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </>
    );
}

PatientForm.layout = {
    breadcrumbs: [
        { title: 'Patients', href: '/patients' },
        { title: 'Form', href: '#' },
    ],
};
