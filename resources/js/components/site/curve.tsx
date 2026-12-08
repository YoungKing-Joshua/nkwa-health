import {
    heroCurvedEdge,
    pageHeaderCurvedEdge,
} from '@/components/site/settings';

/**
 * Gentle curved bottom edge (white, to match the section below).
 * `hero` is taller, because the service strip overlaps the bottom of the hero and the curve
 * must still show above it. Each variant is switched on or off in settings.ts.
 */
export default function Curve({
    variant = 'header',
}: {
    variant?: 'hero' | 'header';
}) {
    const hero = variant === 'hero';

    if (!(hero ? heroCurvedEdge : pageHeaderCurvedEdge)) {
        return null;
    }

    return (
        <svg
            aria-hidden
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            className={`absolute bottom-[-1px] left-0 w-full ${hero ? 'h-[76px] sm:h-[104px]' : 'h-[44px] sm:h-[64px]'}`}
        >
            <path
                d="M0 70V40C260 4 620 62 1000 34c170-13 320-14 440 6V70z"
                fill="#fff"
            />
        </svg>
    );
}
