/**
 * Very faint decorative shapes (a leaf pair and a heart with a pulse line) for bands and the footer.
 * Purely decorative: hidden from screen readers and ignoring the pointer.
 */
export default function Leaf({ className = '' }: { className?: string }) {
    return (
        <svg
            aria-hidden
            viewBox="0 0 200 260"
            className={`pointer-events-none absolute ${className}`}
            fill="currentColor"
        >
            <path d="M100 250C96 170 40 130 10 40c70 6 118 60 90 210z" />
            <path d="M104 250c6-90 54-120 88-170-62-4-108 40-88 170z" />
        </svg>
    );
}

export function HeartPulse({ className = '' }: { className?: string }) {
    return (
        <svg
            aria-hidden
            viewBox="0 0 120 108"
            className={`pointer-events-none absolute ${className}`}
        >
            <path
                fill="currentColor"
                d="M60 104C20 74 4 52 4 32 4 16 16 6 31 6c12 0 23 6 29 16C66 12 77 6 89 6c15 0 27 10 27 26 0 20-16 42-56 72z"
            />
            <path
                d="M10 56h30l10-18 14 38 10-24h36"
                fill="none"
                stroke="#fff"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.85"
            />
        </svg>
    );
}
