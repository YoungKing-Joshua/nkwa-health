import { Form, Head, Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import NativeSelect from '@/components/staff/native-select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import StaffController from '@/actions/App/Http/Controllers/Staff/StaffController';

type Staff = {
    id: number;
    name: string;
    email: string;
    role: string;
    specialty: string | null;
};

export default function StaffForm({
    staff,
    roles,
}: {
    staff: Staff | null;
    roles: { value: string; label: string }[];
}) {
    // One page serves both "add" and "edit": `staff` is null when adding.
    const formProps = staff
        ? StaffController.update.form(staff.id)
        : StaffController.store.form();

    return (
        <>
            <Head title={staff ? 'Edit staff member' : 'Add staff member'} />
            <div className="max-w-xl space-y-6 p-4">
                <h1 className="text-xl font-semibold">
                    {staff ? `Edit ${staff.name}` : 'Add staff member'}
                </h1>

                <Form {...formProps} className="space-y-5">
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="name">Full name</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    defaultValue={staff?.name}
                                    required
                                />
                                <InputError message={errors.name} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    defaultValue={staff?.email}
                                    required
                                />
                                <InputError message={errors.email} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="role">Role</Label>
                                <NativeSelect
                                    id="role"
                                    name="role"
                                    defaultValue={staff?.role ?? 'receptionist'}
                                >
                                    {roles.map((r) => (
                                        <option key={r.value} value={r.value}>
                                            {r.label}
                                        </option>
                                    ))}
                                </NativeSelect>
                                <InputError message={errors.role} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="specialty">
                                    Specialty (doctors)
                                </Label>
                                <Input
                                    id="specialty"
                                    name="specialty"
                                    defaultValue={staff?.specialty ?? ''}
                                />
                                <InputError message={errors.specialty} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password">
                                    {staff
                                        ? 'New password (leave blank to keep)'
                                        : 'Password'}
                                </Label>
                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="new-password"
                                    required={!staff}
                                />
                                <InputError message={errors.password} />
                            </div>
                            <div className="flex gap-3">
                                <Button disabled={processing}>Save</Button>
                                <Button variant="outline" asChild>
                                    <Link href="/staff">Cancel</Link>
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </>
    );
}

StaffForm.layout = {
    breadcrumbs: [
        { title: 'Staff', href: '/staff' },
        { title: 'Edit', href: '#' },
    ],
};
