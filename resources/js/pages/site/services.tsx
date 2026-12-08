import { Head, Link } from '@inertiajs/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { serviceDetails } from '@/components/site/content';
import { photos } from '@/components/site/images';
import PageHeader from '@/components/site/page-header';
import Photo from '@/components/site/photo';
import ServiceIcon from '@/components/site/service-icon';
import { pill } from '@/components/site/ui';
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
            >
                <Photo
                    photo={photos.services}
                    eager
                    className="rounded-3xl shadow-lift"
                />
            </PageHeader>

            {/* Two services per row on desktop. */}
            <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-10">
                <ul className="grid gap-6 lg:grid-cols-2">
                    {services.map((s) => {
                        const detail = serviceDetails[s.value];

                        return (
                            <li key={s.value}>
                                <section
                                    id={s.value}
                                    className="flex h-full flex-col gap-4 rounded-3xl bg-white p-7 shadow-card ring-1 ring-line/70 sm:p-8"
                                >
                                    <ServiceIcon service={s.value} />
                                    <h2 className="font-display text-2xl font-extrabold text-forest">
                                        {s.label}
                                    </h2>
                                    <p className="max-w-[52ch] leading-[1.65] text-pretty text-soft-ink">
                                        {detail.summary}
                                    </p>
                                    <ul className="flex flex-col gap-2">
                                        {detail.points.map((p) => (
                                            <li
                                                key={p}
                                                className="flex items-start gap-3 text-[15px] text-ink"
                                            >
                                                <CheckCircle2
                                                    aria-hidden
                                                    className="mt-0.5 size-5 shrink-0 text-brand"
                                                />
                                                {p}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href={
                                            contact({
                                                query: { service: s.value },
                                            }).url + '#request'
                                        }
                                        className={`${pill.primary} mt-auto self-start`}
                                    >
                                        Request this service
                                        <ArrowRight
                                            aria-hidden
                                            className="size-5"
                                        />
                                    </Link>
                                </section>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </>
    );
}
