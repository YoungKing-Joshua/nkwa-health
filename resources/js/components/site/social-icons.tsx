import type { ReactNode } from 'react';

/** Simple social glyphs (lucide has no brand icons). Each fills with the current text colour. */
const glyphs: Record<string, { label: string; path: ReactNode }> = {
    facebook: {
        label: 'Facebook',
        path: (
            <path d="M14 8.5V7c0-.7.3-1 1-1h2V2.5h-2.8C11.6 2.5 10 4.1 10 6.7v1.8H7.5V12H10v9.5h4V12h2.7l.5-3.5z" />
        ),
    },
    x: {
        label: 'X',
        path: (
            <path d="M3 3h4.6l4.5 6.1L17.4 3H20l-6.6 7.6L21 21h-4.6l-4.8-6.5L6 21H3.4l7.1-8.1z" />
        ),
    },
    youtube: {
        label: 'YouTube',
        path: (
            <path
                fillRule="evenodd"
                d="M6 5h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4zm4 4v6l5-3z"
            />
        ),
    },
    linkedin: {
        label: 'LinkedIn',
        path: (
            <path d="M4 9h4v11H4zM6 3.5A2.3 2.3 0 1 1 6 8a2.3 2.3 0 0 1 0-4.5zM10 9h3.8v1.6c.6-1 1.9-1.9 3.8-1.9 3.5 0 4.4 2.3 4.4 5.3V20h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2.2 1.4-2.2 2.8V20h-4z" />
        ),
    },
};

export default function SocialIcons({
    links,
}: {
    links: Record<string, string>;
}) {
    return (
        <ul className="flex gap-2">
            {Object.entries(glyphs).map(([key, g]) => (
                <li key={key}>
                    <a
                        href={links[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={g.label}
                        className="flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:ring-4 focus-visible:ring-white/30 focus-visible:outline-none"
                    >
                        <svg
                            aria-hidden
                            viewBox="0 0 24 24"
                            className="size-[18px]"
                            fill="currentColor"
                        >
                            {g.path}
                        </svg>
                    </a>
                </li>
            ))}
        </ul>
    );
}
