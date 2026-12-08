import { Head, Link, router } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Pagination from '@/components/staff/pagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { create, index, show } from '@/routes/patients';
import type { Paginated, Patient } from '@/types';

export default function PatientsIndex({
    patients,
    search,
}: {
    patients: Paginated<Patient>;
    search: string;
}) {
    const [query, setQuery] = useState(search);
    const firstRender = useRef(true);

    // Search as you type: wait 300ms after the last keystroke, then reload the list.
    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;

            return;
        }

        const timer = setTimeout(() => {
            router.get(
                index.url(),
                { q: query || undefined },
                { preserveState: true, replace: true },
            );
        }, 300);

        return () => clearTimeout(timer);
    }, [query]);

    return (
        <>
            <Head title="Patients" />
            <div className="space-y-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h1 className="text-xl font-semibold">Patients</h1>
                    <Button asChild>
                        <Link href={create()}>
                            <Plus /> Register patient
                        </Link>
                    </Button>
                </div>

                <Input
                    type="search"
                    placeholder="Search by name, patient number or phone..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="max-w-md"
                />

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 text-left">
                            <tr>
                                <th className="p-3">No.</th>
                                <th className="p-3">Name</th>
                                <th className="p-3">Age</th>
                                <th className="p-3">Sex</th>
                                <th className="p-3">Phone</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.data.map((p) => (
                                <tr
                                    key={p.id}
                                    className="border-t hover:bg-muted/30"
                                >
                                    <td className="p-3 text-muted-foreground">
                                        {p.patient_number}
                                    </td>
                                    <td className="p-3 font-medium">
                                        <Link
                                            href={show(p.id)}
                                            className="underline-offset-4 hover:underline"
                                        >
                                            {p.last_name}, {p.first_name}
                                        </Link>
                                    </td>
                                    <td className="p-3">{p.age}</td>
                                    <td className="p-3 capitalize">{p.sex}</td>
                                    <td className="p-3">{p.phone}</td>
                                </tr>
                            ))}
                            {patients.data.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="p-6 text-center text-muted-foreground"
                                    >
                                        No patients found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <Pagination data={patients} />
            </div>
        </>
    );
}

PatientsIndex.layout = {
    breadcrumbs: [{ title: 'Patients', href: '/patients' }],
};
