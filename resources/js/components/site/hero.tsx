import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { heroStrip } from '@/components/site/content';
import Curve from '@/components/site/curve';
import { photos } from '@/components/site/images';
import ServiceIcon from '@/components/site/service-icon';
import { pill } from '@/components/site/ui';
import { contact, services } from '@/routes/site';

export default function Hero() {
    const photo = photos.hero;

    // The photo's framing comes from images.ts, passed to CSS as variables.
    const frame = {
        '--hero-ratio': photo.ratio,
        '--hero-focus': photo.focus,
        '--hero-focus-sm': photo.mobileFocus ?? photo.focus,
    } as CSSProperties;

    return (
        <>
            <section id="top" className="relative overflow-hidden bg-[#f4f6f6]">
                {/* One photo. On desktop it sits at the right and its left edge fades into the pale page colour. */}
                <div
                    style={frame}
                    className="absolute top-0 right-0 h-full w-full lg:aspect-(--hero-ratio) lg:w-auto lg:[mask-image:linear-gradient(to_right,transparent_0%,#000_40%)]"
                >
                    <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        fetchPriority="high"
                        className="size-full object-cover object-(--hero-focus-sm) lg:object-(--hero-focus)"
                    />
                </div>

                <div className="relative mx-auto max-w-7xl px-5 sm:px-10">
                    <div className="flex min-h-[600px] flex-col justify-end gap-6 pt-12 pb-14 lg:min-h-[620px] lg:justify-center lg:py-28">
                        <div className="max-w-xl motion-safe:animate-fade-up">
                            {/* Soft light cloud behind the headline and paragraph only; feathered edges. */}
                            <div className="relative">
                                <div
                                    aria-hidden
                                    className="absolute -inset-x-8 -inset-y-6 bg-white/90 [mask-image:radial-gradient(closest-side,#000_72%,transparent_100%)]"
                                />
                                <div className="relative flex flex-col items-start gap-5">
                                    <h1 className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-forest sm:text-5xl lg:text-[3.5rem]">
                                        Your health, our priority.{' '}
                                        <span className="text-brand">
                                            Every step of the way.
                                        </span>
                                    </h1>
                                    <p className="max-w-md text-lg leading-relaxed text-ink sm:text-xl">
                                        Compassionate healthcare and personal
                                        attention for you and your family.
                                    </p>
                                </div>
                            </div>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    href={`${contact().url}#request`}
                                    className={pill.primary}
                                >
                                    Book an appointment
                                    <ArrowRight
                                        aria-hidden
                                        className="size-5"
                                    />
                                </Link>
                                <Link
                                    href={services()}
                                    className={pill.secondary}
                                >
                                    Our services
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <Curve tall />
            </section>

            {/* Service strip: floats over the bottom of the hero. */}
            <div className="relative z-10 bg-white px-5 pb-20 sm:px-10 lg:pb-28">
                <ul className="mx-auto -mt-10 grid max-w-7xl grid-cols-1 divide-y divide-line rounded-3xl bg-white p-2 shadow-lift sm:grid-cols-2 sm:divide-y-0 lg:-mt-14 lg:grid-cols-4 lg:divide-x lg:p-4">
                    {heroStrip.map((s) => (
                        <li key={s.service}>
                            <Link
                                href={`${services().url}#${s.service}`}
                                className="group flex h-full items-center gap-4 rounded-2xl p-4 transition outline-none hover:bg-sage/60 focus-visible:ring-4 focus-visible:ring-brand/30 lg:flex-col lg:px-5 lg:text-center"
                            >
                                <ServiceIcon service={s.service} />
                                <span className="flex flex-col gap-1">
                                    <span className="font-display text-[17px] leading-snug font-bold text-forest">
                                        {s.title}
                                    </span>
                                    <span className="text-sm leading-snug text-soft-ink">
                                        {s.text}
                                    </span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}
