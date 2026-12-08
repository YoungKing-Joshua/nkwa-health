/**
 * PHOTOS
 * ------
 * These are Pixabay stock photos saved in public/images/site/ (credits: public/images/site/CREDITS.md).
 * They are placeholders: the people shown are NOT clinic staff or patients.
 * To use your own photos, save them in that folder and change the paths below
 * (hero about 1600px wide, about 1000px wide, doctor portraits 640x800).
 *
 * Never present stock photos of people as the clinic's real staff or patients.
 */
const dir = '/images/site';

export const photos = {
    hero: {
        src: `${dir}/hero-consultation.jpg`,
        width: 1280,
        height: 719,
        alt: 'A doctor talking with a patient in a bright consultation room',
    },
    about: {
        src: `${dir}/about-clinic-interior.jpg`,
        width: 1000,
        height: 667,
        alt: 'A calm clinic waiting room with sofas and plants',
    },
    services: {
        src: `${dir}/services-consultation.jpg`,
        width: 1000,
        height: 667,
        alt: 'A doctor holding a patient’s hands during a consultation',
    },
};

/** Portrait file for each team member (see `team` in content.ts). */
export const portrait = (slug: string) => `${dir}/doctor-${slug}.jpg`;
