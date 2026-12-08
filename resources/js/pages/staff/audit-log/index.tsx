import { Head, Link } from '@inertiajs/react';
import Pagination from '@/components/staff/pagination';
import { Badge } from '@/components/ui/badge';
import { show } from '@/routes/patients';
import type { Paginated } from '@/types';

type Values = Record<string, unknown> | null;

type Entry = {
    id: number;
    created_at: string;
    event: 'created' | 'updated' | 'deleted';
    record: string;
    user: string;
    patient: { id: number; name: string; number: string } | null;
    old_values: Values;
    new_values: Values;
};

function Changes({ entry }: { entry: Entry }) {
    const keys = Object.keys({ ...entry.old_values, ...entry.new_values });
    const display = (v: unknown) =>
        v === null || v === undefined || v === ''
            ? '(empty)'
            : JSON.stringify(v).replace(/^"|"$/g, '');

    return (
        <ul className="space-y-0.5">
            {keys.map((key) => (
                <li key={key}>
                    <span className="text-muted-foreground">
                        {key.replaceAll('_', ' ')}:
                    </span>{' '}
                    {entry.event === 'updated' && (
                        <>
                            <span className="line-through opacity-60">
                                {display(entry.old_values?.[key])}
                            </span>
                            {' -> '}
                        </>
                    )}
                    {display(
                        entry.event === 'deleted'
                            ? entry.old_values?.[key]
                            : entry.new_values?.[key],
                    )}
                </li>
            ))}
        </ul>
    );
}

export default function AuditLogIndex({
    logs,
    patient,
}: {
    logs: Paginated<Entry>;
    patient: { id: number; full_name: string } | null;
}) {
    return (
        <>
            <Head title="Audit log" />
            <div className="space-y-4 p-4">
                <div>
                    <h1 className="text-xl font-semibold">Audit log</h1>
                    <p className="text-sm text-muted-foreground">
                        {patient ? (
                            <>
                                Changes to {patient.full_name}'s record.{' '}
                                <Link href="/audit-log" className="underline">
                                    Show all
                                </Link>
                            </>
                        ) : (
                            'Every change made to patient records, newest first.'
                        )}
                    </p>
                </div>

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 text-left">
                            <tr>
                                <th className="p-3">When</th>
                                <th className="p-3">Who</th>
                                <th className="p-3">What</th>
                                <th className="p-3">Patient</th>
                                <th className="p-3">Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.data.map((entry) => (
                                <tr
                                    key={entry.id}
                                    className="border-t align-top"
                                >
                                    <td className="p-3 whitespace-nowrap">
                                        {new Date(
                                            entry.created_at,
                                        ).toLocaleString()}
                                    </td>
                                    <td className="p-3">{entry.user}</td>
                                    <td className="p-3">
                                        <Badge
                                            variant="secondary"
                                            className="capitalize"
                                        >
                                            {entry.event}
                                        </Badge>{' '}
                                        {entry.record}
                                    </td>
                                    <td className="p-3">
                                        {entry.patient ? (
                                            <Link
                                                href={show(entry.patient.id)}
                                                className="underline underline-offset-4"
                                            >
                                                {entry.patient.name}
                                            </Link>
                                        ) : (
                                            '-'
                                        )}
                                    </td>
                                    <td className="p-3">
                                        <Changes entry={entry} />
                                    </td>
                                </tr>
                            ))}
                            {logs.data.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="p-6 text-center text-muted-foreground"
                                    >
                                        No entries yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <Pagination data={logs} />
            </div>
        </>
    );
}

AuditLogIndex.layout = {
    breadcrumbs: [{ title: 'Audit log', href: '/audit-log' }],
};
