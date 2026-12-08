import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { create, edit } from '@/routes/staff';

type StaffMember = {
    id: number;
    name: string;
    email: string;
    role: string;
    specialty: string | null;
};

export default function StaffIndex({ staff }: { staff: StaffMember[] }) {
    return (
        <>
            <Head title="Staff" />
            <div className="space-y-4 p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-xl font-semibold">Staff</h1>
                    <Button asChild>
                        <Link href={create()}>
                            <Plus /> Add staff member
                        </Link>
                    </Button>
                </div>

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 text-left">
                            <tr>
                                <th className="p-3">Name</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">Role</th>
                                <th className="p-3">Specialty</th>
                                <th className="p-3" />
                            </tr>
                        </thead>
                        <tbody>
                            {staff.map((member) => (
                                <tr key={member.id} className="border-t">
                                    <td className="p-3 font-medium">
                                        {member.name}
                                    </td>
                                    <td className="p-3">{member.email}</td>
                                    <td className="p-3">
                                        <Badge
                                            variant="secondary"
                                            className="capitalize"
                                        >
                                            {member.role}
                                        </Badge>
                                    </td>
                                    <td className="p-3">
                                        {member.specialty ?? '—'}
                                    </td>
                                    <td className="p-3 text-right">
                                        <Link
                                            href={edit(member.id)}
                                            className="underline underline-offset-4"
                                        >
                                            Edit
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

StaffIndex.layout = {
    breadcrumbs: [{ title: 'Staff', href: '/staff' }],
};
