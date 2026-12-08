import { Link } from '@inertiajs/react';
import type { Paginated } from '@/types';

/**
 * Previous / Next controls for a Laravel paginator (the object that
 * Model::paginate() sends to the page).
 */
export default function Pagination({ data }: { data: Paginated<unknown> }) {
    if (data.last_page <= 1) {
        return null;
    }

    const linkClass = 'rounded-md border px-3 py-1.5 text-sm hover:bg-muted';
    const disabledClass = 'rounded-md border px-3 py-1.5 text-sm opacity-40';

    return (
        <div className="flex items-center justify-between pt-2 text-sm">
            <span className="text-muted-foreground">
                Showing {data.from}-{data.to} of {data.total}
            </span>
            <div className="flex gap-2">
                {data.prev_page_url ? (
                    <Link
                        href={data.prev_page_url}
                        className={linkClass}
                        preserveScroll
                    >
                        Previous
                    </Link>
                ) : (
                    <span className={disabledClass}>Previous</span>
                )}
                {data.next_page_url ? (
                    <Link
                        href={data.next_page_url}
                        className={linkClass}
                        preserveScroll
                    >
                        Next
                    </Link>
                ) : (
                    <span className={disabledClass}>Next</span>
                )}
            </div>
        </div>
    );
}
