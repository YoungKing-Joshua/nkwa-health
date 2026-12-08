import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { heroStrip } from '@/components/site/content';
import { photos } from '@/components/site/images';
import Photo from '@/components/site/photo';
import ServiceIcon from '@/components/site/service-icon';
import { heroCurvedEdge } from '@/components/site/settings';
import { pill } from '@/components/site/ui';
import { contact, services } from '@/routes/site';

export default function Hero() {
    return (
        <>
            <section id="top" className="relative overflow-hidden bg-white">
                {/* One photo, edge to edge at full strength. Frame it with photos.hero.focus in images.ts. */}
                <Photo photo={photos.hero} fill eager />

                <div className="relative mx-auto max-w-7xl px-5 sm:px-10">
                    <div className="flex min-h-[600px] flex-col justify-end pt-12 pb-14 lg:min-h-[620px] lg:justify-center lg:py-28">
                        <div className="relative max-w-xl motion-safe:animate-fade-up">
                            {/* Soft light "cloud" behind the text only; it fades out before the photo's subject. */}
                            <div
                                aria-hidden
                                className="absolute -inset-x-8 -inset-y-10 bg-[radial-gradient(ellipse_at_center,rgb(255_255_255/0.9)_0%,rgb(255_255_255/0.72)_55%,rgb(255_255_255/0)_75%)] sm:-inset-x-14 sm:-inset-y-14"
                            />
                            <div className="relative flex flex-col items-start gap-6">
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
                                <div className="flex flex-wrap gap-3">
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
                </div>

                {/* Optional curved bottom edge: switch on with heroCurvedEdge in settings.ts. */}
                {heroCurvedEdge && (
                    <svg
                        aria-hidden
                        viewBox="0 0 1440 70"
                        preserveAspectRatio="none"
                        className="absolute bottom-[-1px] left-0 h-[50px] w-full sm:h-[70px]"
                    >
                        <path
                            d="M0 70V44C300 0 700 74 1100 30c150-16 250-8 340 8V70z"
                            fill="#fff"
                        />
                    </svg>
                )}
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
