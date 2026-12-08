import { usePage } from '@inertiajs/react';
import { Activity, ArrowRight, Star } from 'lucide-react';
import { heroStrip, serviceIcons } from '@/components/site/content';
import ImageSlot from '@/components/site/image-slot';
import { heroImage, heroImageAlt } from '@/components/site/images';
import { pill } from '@/components/site/ui';

function GlassCard({
    className,
    children,
}: {
    className: string;
    children: React.ReactNode;
}) {
    return (
        <div
            className={`absolute flex items-center gap-3 rounded-2xl border border-white/60 bg-white/55 p-4 shadow-card backdrop-blur-md motion-safe:animate-fade-up ${className}`}
        >
            {children}
        </div>
    );
}

export default function Hero() {
    const { name } = usePage().props;

    return (
        <>
            <section id="top" className="relative overflow-hidden bg-sage">
                {/* Soft colour washes behind everything for depth. */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute -top-28 -left-24 size-[440px] rounded-full bg-lime/30 blur-3xl"
                />
                <div
                    aria-hidden
                    className="pointer-events-none absolute bottom-0 left-1/3 size-[380px] rounded-full bg-brand/10 blur-3xl"
                />

                {/* Picture: right side on desktop, fading into the background on the left. */}
                <div className="absolute inset-y-0 right-0 hidden w-[60%] [mask-image:linear-gradient(to_right,transparent_0%,black_32%)] lg:block">
                    <ImageSlot src={heroImage} alt={heroImageAlt} />
                </div>
                {/* Frosted "glass" cards floating over the picture (desktop only). */}
                <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] lg:block">
                    <GlassCard className="top-16 right-10">
                        <span className="flex size-10 items-center justify-center rounded-full bg-lime text-ink">
                            <Activity aria-hidden className="size-5" />
                        </span>
                        <span className="text-sm leading-tight">
                            <strong className="block text-forest">
                                Same-week visits
                            </strong>
                            <span className="text-soft-ink">
                                Sample availability
                            </span>
                        </span>
                    </GlassCard>
                    <GlassCard className="right-24 bottom-28">
                        <span className="flex size-10 items-center justify-center rounded-full bg-brand text-white">
                            <Star aria-hidden className="size-5" />
                        </span>
                        <span className="text-sm leading-tight">
                            <strong className="block text-forest">
                                4.9 / 5
                            </strong>
                            <span className="text-soft-ink">
                                Sample patient rating
                            </span>
                        </span>
                    </GlassCard>
                </div>

                <div className="relative mx-auto max-w-7xl px-5 sm:px-10">
                    <div className="flex flex-col gap-8 pt-12 pb-12 lg:min-h-[600px] lg:justify-center lg:py-24">
                        <div className="flex max-w-xl flex-col items-start gap-6 motion-safe:animate-fade-up">
                            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-4 py-2 text-sm font-semibold text-forest shadow-sm">
                                <Activity
                                    aria-hidden
                                    className="size-[18px] text-brand"
                                />
                                Welcome to {name}
                            </span>
                            <h1 className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-forest sm:text-5xl lg:text-[3.5rem]">
                                Your health, our priority.{' '}
                                <span className="text-brand">
                                    Every step of the way.
                                </span>
                            </h1>
                            <p className="max-w-md text-lg leading-relaxed text-ink sm:text-xl">
                                Compassionate healthcare, trusted professionals
                                and personalised attention for you and your
                                family.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <a href="#request" className={pill.primary}>
                                    Book an appointment
                                    <ArrowRight
                                        aria-hidden
                                        className="size-5"
                                    />
                                </a>
                                <a href="#services" className={pill.secondary}>
                                    Explore our services
                                </a>
                            </div>
                        </div>

                        {/* Picture: stacked under the text on small screens. */}
                        <div className="relative h-72 overflow-hidden rounded-3xl shadow-card sm:h-96 lg:hidden">
                            <ImageSlot src={heroImage} alt={heroImageAlt} />
                        </div>
                    </div>
                </div>

                {/* Soft curved edge into the next section. */}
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
            </section>

            {/* Service strip: overlaps the bottom of the hero. */}
            <div className="relative z-10 bg-white px-5 pb-16 sm:px-10 lg:pb-20">
                <ul className="mx-auto -mt-12 grid max-w-7xl grid-cols-2 divide-line rounded-3xl bg-white p-3 shadow-lift lg:-mt-16 lg:grid-cols-4 lg:divide-x lg:p-6">
                    {heroStrip.map((s) => {
                        const Icon = serviceIcons[s.service];

                        return (
                            <li key={s.service}>
                                <a
                                    href="#services"
                                    className="group flex h-full flex-col items-center gap-2 rounded-2xl px-3 py-4 text-center transition outline-none hover:bg-sage/60 focus-visible:ring-4 focus-visible:ring-brand/30 lg:px-5"
                                >
                                    <Icon
                                        aria-hidden
                                        className="size-7 text-brand transition motion-safe:group-hover:scale-110"
                                    />
                                    <span className="font-display text-[15px] leading-snug font-bold text-forest sm:text-[17px]">
                                        {s.title}
                                    </span>
                                    <span className="text-[13px] leading-snug text-soft-ink sm:text-sm">
                                        {s.text}
                                    </span>
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </>
    );
}
