/**
 * A very faint decorative leaf pair for the booking band and footer.
 * Purely decorative: hidden from screen readers and ignores the pointer.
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
