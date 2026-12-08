/**
 * PHOTOS
 * ------
 * These are Pixabay stock photos saved in public/images/site/ (credits: public/images/site/CREDITS.md).
 * They are placeholders: the people shown are NOT clinic staff or patients.
 *
 * To use your own photo: save it in that folder, then change `src`, `width`, `height` and `alt` below.
 * Framing is controlled by two settings per photo:
 *   ratio - the shape the photo is cropped to everywhere it appears (CSS aspect-ratio, e.g. '3 / 2').
 *   focus - the focal point, as 'x% y%' (CSS object-position). 50% 50% is the centre;
 *           raise the second number to show more of the lower part, lower it to keep a head in frame.
 *
 * The hero photo sits at the right of the hero and fades into the page on its left edge;
 * frame it with the hero `ratio`, `focus` and `mobileFocus`.
 *
 * Never present stock photos of people as the clinic's real staff or patients.
 */
const dir = '/images/site';

export type PhotoSpec = {
    src: string;
    width: number;
    height: number;
    alt: string;
    /** CSS aspect-ratio the photo is cropped to. */
    ratio: string;
    /** Focal point, CSS object-position syntax. */
    focus: string;
    /** Optional different focal point for phones (used by the hero, which is framed differently there). */
    mobileFocus?: string;
};

export const photos = {
    hero: {
        src: `${dir}/hero-consultation.jpg`,
        width: 1280,
        height: 719,
        alt: 'A doctor talking with a patient in a bright consultation room',
        // The hero shows the photo at the right with its left edge fading into the page.
        // ratio = shape of that picture area on desktop; focus = which part of the photo it shows
        // (desktop), mobileFocus = the same for phones. Here the foreground patient is cropped out.
        ratio: '1 / 1',
        focus: '90% 30%',
        mobileFocus: '75% 30%',
    },
    about: {
        src: `${dir}/about-clinic-interior.jpg`,
        width: 1000,
        height: 667,
        alt: 'A calm clinic waiting room with sofas and plants',
        ratio: '3 / 2',
        focus: '50% 55%',
    },
    services: {
        src: `${dir}/services-consultation.jpg`,
        width: 1000,
        height: 667,
        alt: 'A doctor holding a patient’s hands during a consultation',
        ratio: '4 / 3',
        focus: '50% 40%',
    },
} satisfies Record<string, PhotoSpec>;

/** Every team portrait uses the same 4:5 ratio; `focus` keeps the face in frame. */
export const portrait = (
    slug: string,
    name: string,
    focus: string,
): PhotoSpec => ({
    src: `${dir}/doctor-${slug}.jpg`,
    width: 640,
    height: 800,
    alt: `Portrait of ${name}`,
    ratio: '4 / 5',
    focus,
});
