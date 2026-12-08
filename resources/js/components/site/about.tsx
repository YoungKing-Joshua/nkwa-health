import { usePage } from '@inertiajs/react';
import { CheckCircle2 } from 'lucide-react';
import { aboutPoints } from '@/components/site/content';
import ImageSlot from '@/components/site/image-slot';
import { aboutImage, aboutImageAlt } from '@/components/site/images';
import { pill } from '@/components/site/ui';

export default function About() {
    const { name } = usePage().props;

    return (
        <section id="about" className="bg-sage px-5 py-20 sm:px-10 lg:py-24">
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <div className="relative">
                    {/* Offset block behind the picture for layered depth. */}
                    <div
                        aria-hidden
                        className="absolute -bottom-4 -left-4 size-3/4 rounded-3xl bg-lime/50"
                    />
                    <div className="relative h-[360px] overflow-hidden rounded-3xl shadow-lift sm:h-[460px]">
                        <ImageSlot src={aboutImage} alt={aboutImageAlt} />
                        {!aboutImage && (
                            <span className="absolute bottom-4 left-4 rounded-full bg-deep/70 px-3 py-1.5 text-xs text-white backdrop-blur">
                                Sample image
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex flex-col gap-5">
                    <p className="text-[13px] font-bold tracking-[0.14em] text-brand uppercase">
                        About {name}
                    </p>
                    <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-forest sm:text-4xl lg:text-[2.5rem]">
                        Healthcare that puts people first
                    </h2>
                    <p className="text-[17px] leading-[1.65] text-soft-ink">
                        We are a family clinic built on listening first,
                        explaining clearly and treating every patient the way we
                        would want our own family treated.
                    </p>
                    <ul className="flex flex-col gap-3">
                        {aboutPoints.map((p) => (
                            <li
                                key={p}
                                className="flex items-center gap-3 font-semibold text-forest"
                            >
                                <CheckCircle2
                                    aria-hidden
                                    className="size-6 shrink-0 text-brand"
                                />
                                {p}
                            </li>
                        ))}
                    </ul>
                    <a
                        href="#services"
                        className={`${pill.secondary} self-start`}
                    >
                        Learn more
                    </a>
                </div>
            </div>
        </section>
    );
}
