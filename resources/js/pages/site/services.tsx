import { Head, Link } from '@inertiajs/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { serviceDetails } from '@/components/site/content';
import { photos } from '@/components/site/images';
import PageHeader from '@/components/site/page-header';
import ServiceIcon from '@/components/site/service-icon';
import { pill } from '@/components/site/ui';
import { contact } from '@/routes/site';
import type { SiteProps } from '@/types';

export default function Services({ services }: SiteProps) {
    const photo = photos.services;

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
                <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    className="aspect-[3/2] w-full rounded-3xl object-cover shadow-lift lg:max-w-md"
                />
            </PageHeader>

            <div className="mx-auto flex max-w-5xl flex-col px-5 pb-24 sm:px-10">
                {services.map((s) => {
                    const detail = serviceDetails[s.value];

                    return (
                        <section
                            key={s.value}
                            id={s.value}
                            className="grid gap-6 border-b border-line py-12 last:border-0 md:grid-cols-[auto_1fr] md:gap-10"
                        >
                            <ServiceIcon service={s.value} size="lg" />
                            <div className="flex flex-col gap-4">
                                <h2 className="font-display text-2xl font-extrabold text-forest">
                                    {s.label}
                                </h2>
                                <p className="max-w-2xl leading-[1.7] text-soft-ink">
                                    {detail.summary}
                                </p>
                                <ul className="flex flex-col gap-2">
                                    {detail.points.map((p) => (
                                        <li
                                            key={p}
                                            className="flex items-start gap-3 text-ink"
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
                                        contact({ query: { service: s.value } })
                                            .url + '#request'
                                    }
                                    className={`${pill.primary} mt-2 self-start`}
                                >
                                    Request this service
                                    <ArrowRight
                                        aria-hidden
                                        className="size-5"
                                    />
                                </Link>
                            </div>
                        </section>
                    );
                })}
            </div>
        </>
    );
}
