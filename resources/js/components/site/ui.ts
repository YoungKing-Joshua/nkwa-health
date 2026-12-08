/** Shared class strings for the public site's pill buttons (44px+ touch targets). */
const base =
    'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold whitespace-nowrap transition duration-200 outline-none focus-visible:ring-4 focus-visible:ring-brand/30 motion-safe:hover:-translate-y-0.5';

export const pill = {
    primary: `${base} bg-brand text-white shadow-[0_6px_16px_rgb(23_107_89/0.28)] hover:bg-brand-dark`,
    secondary: `${base} bg-white text-forest ring-2 ring-brand hover:bg-sage`,
    lime: `${base} bg-lime text-ink shadow-[0_6px_16px_rgb(0_0_0/0.18)] hover:brightness-95`,
};

export const fieldClass =
    'h-12 w-full rounded-xl border border-line bg-white px-4 text-base text-ink outline-none transition focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-brand/20 aria-[invalid=true]:border-red-500';
