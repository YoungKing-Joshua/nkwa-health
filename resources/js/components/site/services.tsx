import { ArrowRight } from 'lucide-react';
import { serviceIcons } from '@/components/site/content';
import SectionHeading from '@/components/site/section-heading';
import type { ServiceOption } from '@/types';

export default function Services({
    services,
    onSelect,
}: {
    services: ServiceOption[];
    onSelect: (value: string) => void;
}) {
    return (
        <section
            id="services"
            className="bg-white px-5 py-20 sm:px-10 lg:py-24"
        >
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Our medical services"
                    title="Comprehensive care for every stage of life"
                />

                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((s) => {
                        const Icon = serviceIcons[s.value];

                        return (
                            <li
                                key={s.value}
                                className="group flex gap-4 rounded-2xl bg-white p-6 shadow-card ring-1 ring-line transition duration-300 hover:shadow-lift motion-safe:hover:-translate-y-1"
                            >
                                <span className="flex size-[52px] shrink-0 items-center justify-center rounded-2xl bg-sage text-brand transition group-hover:bg-brand group-hover:text-white">
                                    <Icon aria-hidden className="size-6" />
                                </span>
                                <div className="flex min-w-0 flex-col gap-1.5">
                                    <h3 className="font-display text-[19px] font-bold text-forest">
                                        {s.label}
                                    </h3>
                                    <p className="text-[15px] leading-relaxed text-soft-ink">
                                        {s.description}
                                    </p>
                                    <a
                                        href="#request"
                                        onClick={() => onSelect(s.value)}
                                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-[15px] font-bold text-brand outline-none focus-visible:ring-4 focus-visible:ring-brand/30"
                                    >
                                        Request this service
                                        <ArrowRight
                                            aria-hidden
                                            className="size-4 transition motion-safe:group-hover:translate-x-1"
                                        />
                                    </a>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
