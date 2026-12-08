import { heroCurvedEdge } from '@/components/site/settings';

/**
 * Gentle curved bottom edge for the hero and page headers (white, to match the section below).
 * Shown or hidden with heroCurvedEdge in settings.ts.
 * `tall` is for the hero, where the service strip overlaps the bottom: the curve is taller so
 * its crest still shows above the strip.
 */
export default function Curve({ tall = false }: { tall?: boolean }) {
    if (!heroCurvedEdge) {
        return null;
    }

    return (
        <svg
            aria-hidden
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            className={`absolute bottom-[-1px] left-0 w-full ${tall ? 'h-[76px] sm:h-[104px]' : 'h-[44px] sm:h-[64px]'}`}
        >
            <path
                d="M0 70V40C260 4 620 62 1000 34c170-13 320-14 440 6V70z"
                fill="#fff"
            />
        </svg>
    );
}
