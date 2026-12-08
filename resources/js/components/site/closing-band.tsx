import { Link } from '@inertiajs/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { commitments } from '@/components/site/content';
import { closingPerson } from '@/components/site/images';
import Leaf, { HeartPulse } from '@/components/site/leaf';
import Photo from '@/components/site/photo';
import { pill } from '@/components/site/ui';
import { contact } from '@/routes/site';

/**
 * Closing band for the Services page: a soft mint rounded band with a person on the left,
 * a short invitation with a "Book an appointment" button, and a four-point checklist on the right.
 * The person comes from closingPerson in images.ts (best with a transparent PNG; see the notes there).
 */
export default function ClosingBand({
    title,
    text,
}: {
    title: string;
    text: string;
}) {
    const { cutout } = closingPerson;

    return (
        <section className="px-5 pb-20 sm:px-10">
            <div className="relative mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-br from-sage via-mist to-[#d4ece1] shadow-card">
                {/* Faint shapes, clipped to the band's rounded corners. */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
                    <Leaf className="-top-6 -left-10 w-48 rotate-[24deg] text-brand/[0.07]" />
                    <Leaf className="-right-10 -bottom-12 w-56 -rotate-12 text-brand/[0.06]" />
                </div>

                <div className="relative grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[240px_1.3fr_1fr] lg:gap-12 lg:px-12 lg:py-10">
                    {/* Person */}
                    <div
                        className={`relative mx-auto w-48 lg:w-full ${cutout ? 'h-64 self-end lg:-mb-10 lg:h-[19rem]' : ''}`}
                    >
                        {cutout && (
                            <HeartPulse className="top-1/2 left-[55%] w-32 -translate-y-[60%] text-brand/[0.12] lg:w-40" />
                        )}
                        {cutout ? (
                            <img
                                src={closingPerson.src}
                                alt={closingPerson.alt}
                                width={closingPerson.width}
                                height={closingPerson.height}
                                loading="lazy"
                                className="absolute bottom-0 left-1/2 h-[calc(100%+1.5rem)] max-w-none -translate-x-1/2 object-contain object-bottom"
                            />
                        ) : (
                            <Photo
                                photo={closingPerson}
                                className="relative rounded-3xl bg-white shadow-lift"
                            />
                        )}
                    </div>

                    {/* Invitation */}
                    <div className="flex flex-col items-start gap-4">
                        <h2 className="font-display text-3xl leading-[1.15] font-extrabold tracking-tight text-forest sm:text-[2rem]">
                            {title}
                        </h2>
                        <p className="max-w-[44ch] text-[17px] leading-relaxed text-soft-ink">
                            {text}
                        </p>
                        <Link
                            href={`${contact().url}#request`}
                            className={`${pill.primary} mt-1`}
                        >
                            Book an appointment
                            <ArrowRight aria-hidden className="size-5" />
                        </Link>
                    </div>

                    {/* Checklist */}
                    <ul className="flex flex-col gap-3 border-t border-brand/20 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                        {commitments.map((c) => (
                            <li
                                key={c}
                                className="flex items-center gap-3 text-ink"
                            >
                                <CheckCircle2
                                    aria-hidden
                                    className="size-6 shrink-0 text-brand"
                                />
                                {c}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
