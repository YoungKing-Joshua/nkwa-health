import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/site/section-heading';
import ServiceIcon from '@/components/site/service-icon';
import { pill } from '@/components/site/ui';
import { services as servicesPage } from '@/routes/site';
import type { ServiceOption } from '@/types';

/** Homepage services band: six cards, each linking to its detail on the Services page. */
export default function Services({ services }: { services: ServiceOption[] }) {
    return (
        <section className="bg-gradient-to-b from-sage to-[#eaf5ef] px-5 py-20 sm:px-10 lg:py-28">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    center
                    title="Care for every stage of life"
                    intro="From a routine check-up to testing and family care, everything you need in one place."
                />

                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((s) => (
                        <li key={s.value}>
                            <Link
                                href={`${servicesPage().url}#${s.value}`}
                                className="group flex h-full flex-col gap-4 rounded-3xl bg-white p-7 shadow-card transition duration-300 outline-none hover:shadow-lift focus-visible:ring-4 focus-visible:ring-brand/30 motion-safe:hover:-translate-y-1"
                            >
                                <ServiceIcon service={s.value} />
                                <h3 className="font-display text-xl font-bold text-forest">
                                    {s.label}
                                </h3>
                                <p className="leading-relaxed text-soft-ink">
                                    {s.description}
                                </p>
                                <span className="mt-auto inline-flex items-center gap-1.5 font-semibold text-brand">
                                    Learn more
                                    <ArrowRight
                                        aria-hidden
                                        className="size-4 transition motion-safe:group-hover:translate-x-1"
                                    />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="mt-12 flex justify-center">
                    <Link href={servicesPage()} className={pill.secondary}>
                        View all services
                    </Link>
                </div>
            </div>
        </section>
    );
}
