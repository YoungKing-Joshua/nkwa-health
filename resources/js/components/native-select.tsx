import type { SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/**
 * A plain browser <select> styled like our <Input>. Works inside Inertia's
 * <Form> with no extra wiring, because it is a real form field.
 */
export default function NativeSelect({
    className,
    ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
    return (
        <select
            {...props}
            className={cn(
                'h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-50',
                className,
            )}
        />
    );
}
