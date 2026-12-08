import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { lookup } from '@/routes/patients';

type Match = {
    id: number;
    full_name: string;
    patient_number: string;
    age: number;
};

/**
 * Type-ahead patient search. Puts the chosen patient's id into a hidden
 * form field called `patient_id`.
 */
export default function PatientPicker({
    initial,
    locked = false,
}: {
    initial: { id: number; full_name: string; patient_number: string } | null;
    locked?: boolean; // true when rescheduling: the patient can't be changed
}) {
    const [selected, setSelected] = useState(initial);
    const [query, setQuery] = useState('');
    const [matches, setMatches] = useState<Match[]>([]);

    useEffect(() => {
        if (query.trim().length < 2) {
            return;
        }

        const controller = new AbortController();
        const timer = setTimeout(() => {
            fetch(lookup.url({ query: { q: query } }), {
                headers: { Accept: 'application/json' },
                signal: controller.signal,
            })
                .then((r) => r.json())
                .then(setMatches)
                .catch(() => {});
        }, 250);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [query]);

    if (selected) {
        return (
            <div className="flex items-center justify-between rounded-md border px-3 py-2 text-sm">
                <input type="hidden" name="patient_id" value={selected.id} />
                <span>
                    <strong>{selected.full_name}</strong>{' '}
                    <span className="text-muted-foreground">
                        {selected.patient_number}
                    </span>
                </span>
                {!locked && (
                    <button
                        type="button"
                        className="underline"
                        onClick={() => setSelected(null)}
                    >
                        Change
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className="relative">
            <Input
                value={query}
                onChange={(e) => {
                    setQuery(e.target.value);
                    setMatches([]);
                }}
                placeholder="Type a name, patient number or phone..."
                autoComplete="off"
            />
            {matches.length > 0 && (
                <ul className="absolute z-10 mt-1 w-full rounded-md border bg-popover shadow-md">
                    {matches.map((m) => (
                        <li key={m.id}>
                            <button
                                type="button"
                                className="w-full px-3 py-2 text-left text-sm hover:bg-muted"
                                onClick={() => setSelected(m)}
                            >
                                {m.full_name}{' '}
                                <span className="text-muted-foreground">
                                    {m.patient_number} &middot; {m.age} yrs
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
