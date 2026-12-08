import { ArrowRight } from 'lucide-react';
import { steps } from '@/components/site/content';
import SectionHeading from '@/components/site/section-heading';
import { pill } from '@/components/site/ui';

export default function HowItWorks() {
    return (
        <section id="how" className="bg-mist px-5 py-20 sm:px-10 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="How it works"
                    title="Getting the care you need is simple"
                />

                <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
                    {/* Dotted line linking the three steps on wide screens. */}
                    <div
                        aria-hidden
                        className="absolute top-7 right-[16%] left-[16%] hidden border-t-2 border-dashed border-brand/30 md:block"
                    />
                    {steps.map((s, i) => (
                        <li
                            key={s.title}
                            className="relative flex flex-col gap-3"
                        >
                            <span className="flex size-14 items-center justify-center rounded-full bg-lime font-display text-xl font-extrabold text-forest shadow-card ring-8 ring-mist">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <h3 className="font-display text-xl font-bold text-forest">
                                {s.title}
                            </h3>
                            <p className="max-w-xs leading-relaxed text-soft-ink">
                                {s.text}
                            </p>
                        </li>
                    ))}
                </ol>

                <div className="mt-12">
                    <a href="#request" className={pill.primary}>
                        Book an appointment
                        <ArrowRight aria-hidden className="size-5" />
                    </a>
                </div>
            </div>
        </section>
    );
}
