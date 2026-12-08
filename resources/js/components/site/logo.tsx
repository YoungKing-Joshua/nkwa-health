import { usePage } from '@inertiajs/react';

/**
 * Clinic logo. The words come from the app name (APP_NAME), so rebranding needs no code change:
 * the first word is large, the rest sits underneath in small capitals.
 */
export default function Logo({ light = false }: { light?: boolean }) {
    const { name } = usePage().props;
    const [first, ...rest] = name.split(' ');

    return (
        <span className="flex items-center gap-3">
            <svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44">
                <rect
                    x="15"
                    y="2"
                    width="14"
                    height="40"
                    rx="5"
                    fill={light ? '#fff' : '#176B59'}
                />
                <rect
                    x="2"
                    y="15"
                    width="40"
                    height="14"
                    rx="5"
                    fill={light ? '#fff' : '#176B59'}
                />
                <path
                    d="M22 30C22 22 30 18 38 18C38 26 31 32 22 30z"
                    fill="#75B9A0"
                />
            </svg>
            <span
                className={`font-display leading-none font-extrabold tracking-wide ${light ? 'text-white' : 'text-forest'}`}
            >
                <span className="block text-2xl uppercase">{first}</span>
                {rest.length > 0 && (
                    <span className="mt-1 block text-xs tracking-[0.2em] uppercase">
                        {rest.join(' ')}
                    </span>
                )}
            </span>
        </span>
    );
}
