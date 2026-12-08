import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { heroStrip } from '@/components/site/content';
import { photos } from '@/components/site/images';
import ServiceIcon from '@/components/site/service-icon';
import { heroCurvedEdge } from '@/components/site/settings';
import { pill } from '@/components/site/ui';
import { contact, services } from '@/routes/site';

export default function Hero() {
    const photo = photos.hero;

    return (
        <>
            <section id="top" className="relative overflow-hidden bg-white">
                {/* Desktop: the photo fills the hero and fades to white behind the text. */}
                <div className="absolute inset-0 hidden lg:block">
                    <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        fetchPriority="high"
                        className="size-full object-cover object-[75%_30%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-white from-35% via-white/85 via-50% to-transparent to-75%" />
                </div>

                <div className="relative mx-auto max-w-7xl px-5 sm:px-10">
                    <div className="flex flex-col gap-10 pt-12 pb-16 lg:min-h-[620px] lg:justify-center lg:py-28">
                        <div className="flex max-w-xl flex-col items-start gap-6 motion-safe:animate-fade-up">
                            <h1 className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-forest sm:text-5xl lg:text-[3.5rem]">
                                Your health, our priority.{' '}
                                <span className="text-brand">
                                    Every step of the way.
                                </span>
                            </h1>
                            <p className="max-w-md text-lg leading-relaxed text-ink sm:text-xl">
                                Compassionate healthcare and personal attention
                                for you and your family.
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

                        {/* Small screens: the photo sits under the text. */}
                        <img
                            src={photo.src}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card lg:hidden"
                        />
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
