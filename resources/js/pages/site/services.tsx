import { Head, Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import ClosingBand from '@/components/site/closing-band';
import { photos } from '@/components/site/images';
import PageHeader from '@/components/site/page-header';
import ServiceIcon from '@/components/site/service-icon';
import { contact } from '@/routes/site';
import type { SiteProps } from '@/types';

export default function Services({ services }: SiteProps) {
    return (
        <>
            <Head title="Our services">
                <meta
                    name="description"
                    content="General consultation, laboratory services, preventive care, maternal and child care, specialist care and family healthcare."
                />
            </Head>

            <PageHeader
                title="Our services"
                intro="Everything you need for you and your family, with doctors who take the time to explain."
            />

            {/* Compact cards, three per row on desktop. */}
            <div className="mx-auto max-w-7xl px-5 pt-4 pb-20 sm:px-10">
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((s) => (
                        <li key={s.value}>
                            <section
                                id={s.value}
                                className="flex h-full flex-col gap-3 rounded-3xl bg-white p-6 shadow-card ring-1 ring-line/70"
                            >
                                <ServiceIcon service={s.value} />
                                <h2 className="font-display text-xl font-bold text-forest">
                                    {s.label}
                                </h2>
                                <p className="leading-relaxed text-soft-ink">
                                    {s.description}
                                </p>
                                <Link
                                    href={
                                        contact({ query: { service: s.value } })
                                            .url + '#request'
                                    }
                                    className="group mt-auto inline-flex min-h-11 items-center gap-1.5 self-start rounded-md font-semibold text-brand outline-none focus-visible:ring-4 focus-visible:ring-brand/30"
                                >
                                    Book now
                                    <ArrowRight
                                        aria-hidden
                                        className="size-4 transition motion-safe:group-hover:translate-x-1"
                                    />
                                </Link>
                            </section>
                        </li>
                    ))}
                </ul>
            </div>

            <ClosingBand
                photo={photos.services}
                title="Ready to see a doctor?"
                text="Send a request and we will call to confirm a time that suits you."
            />
        </>
    );
}
