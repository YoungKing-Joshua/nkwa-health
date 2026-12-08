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
 * The hero photo fills the whole hero, so its `focus` is the single setting for framing it.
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
};

export const photos = {
    hero: {
        src: `${dir}/hero-consultation.jpg`,
        width: 1280,
        height: 719,
        alt: 'A doctor talking with a patient in a bright consultation room',
        ratio: '16 / 9',
        focus: '75% 30%',
    },
    about: {
        src: `${dir}/about-clinic-interior.jpg`,
        width: 1000,
        height: 667,
        alt: 'A calm clinic waiting room with sofas and plants',
        ratio: '3 / 2',
        focus: '50% 55%',
    },
    // Not used on a page right now; kept as a ready-made consultation photo.
    services: {
        src: `${dir}/services-consultation.jpg`,
        width: 1000,
        height: 667,
        alt: 'A doctor holding a patient’s hands during a consultation',
        ratio: '4 / 3',
        focus: '50% 40%',
    },
} satisfies Record<string, PhotoSpec>;

/**
 * The person in the closing band on the Services page.
 *
 * This slot works best with a PNG with a transparent background (a person cut out, about 700px wide):
 *   1. Save it as public/images/site/closing-person.png
 *   2. Set `src` to that path, and `cutout: true`.
 * A cut-out stands on the bottom edge of the band and rises slightly above it, with a faint
 * heart-pulse shape behind. With `cutout: false` the image is shown as a photo in a rounded frame.
 */
export const closingPerson: PhotoSpec & { cutout: boolean } = {
    src: `${dir}/doctor-abena-owusu.jpg`,
    width: 640,
    height: 800,
    alt: 'A smiling doctor in a white coat with her arms crossed',
    ratio: '4 / 5',
    focus: '50% 20%',
    cutout: false,
};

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
