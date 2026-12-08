import { Head } from '@inertiajs/react';
import { Clock, Mail, MapPin, Phone, ShieldAlert } from 'lucide-react';
import PageHeader from '@/components/site/page-header';
import RequestForm from '@/components/site/request-form';
import type { RequestFormProps, SiteProps } from '@/types';

export default function Contact({
    clinic,
    services,
    formToken,
    minDate,
    maxDate,
    selectedService,
}: SiteProps & RequestFormProps & { selectedService: string }) {
    const row = 'flex items-start gap-4';
    const icon =
        'mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-sage text-brand';

    return (
        <>
            <Head title="Contact and book">
                <meta
                    name="description"
                    content="Request an appointment, find our opening hours and contact details."
                />
            </Head>

            <PageHeader
                title="Contact and book"
                intro="Send us a request and we will call to confirm a time. For anything else, you will find us below."
            />

            <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 sm:px-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
                <div className="flex flex-col gap-8">
                    <ul className="flex flex-col gap-6">
                        <li className={row}>
                            <span className={icon}>
                                <Phone aria-hidden className="size-5" />
                            </span>
                            <div>
                                <p className="font-semibold text-forest">
                                    Phone
                                </p>
                                <a
                                    href={`tel:${clinic.phone}`}
                                    className="text-ink"
                                >
                                    {clinic.phone}
                                </a>
                            </div>
                        </li>
                        <li className={row}>
                            <span className={icon}>
                                <Mail aria-hidden className="size-5" />
                            </span>
                            <div>
                                <p className="font-semibold text-forest">
                                    Email
                                </p>
                                <a
                                    href={`mailto:${clinic.email}`}
                                    className="text-ink"
                                >
                                    {clinic.email}
                                </a>
                            </div>
                        </li>
                        <li className={row}>
                            <span className={icon}>
                                <MapPin aria-hidden className="size-5" />
                            </span>
                            <div>
                                <p className="font-semibold text-forest">
                                    Address
                                </p>
                                <p className="text-ink">{clinic.address}</p>
                            </div>
                        </li>
                        <li className={row}>
                            <span className={icon}>
                                <Clock aria-hidden className="size-5" />
                            </span>
                            <div>
                                <p className="font-semibold text-forest">
                                    Opening hours
                                </p>
                                <p className="text-ink">{clinic.hours}</p>
                            </div>
                        </li>
                    </ul>

                    <p className="flex gap-3 rounded-2xl bg-sage p-4 text-[15px] leading-relaxed text-ink">
                        <ShieldAlert
                            aria-hidden
                            className="mt-0.5 size-5 shrink-0 text-brand"
                        />
                        <span>
                            Not for emergencies. In an emergency call{' '}
                            <strong>{clinic.emergency_number}</strong> or go to
                            the nearest hospital.
                        </span>
                    </p>

                    {/* Replace this box with an embedded map (for example Google Maps) when the address is final. */}
                    <div
                        role="img"
                        aria-label="Map placeholder"
                        className="flex h-56 items-center justify-center rounded-3xl border-2 border-dashed border-brand/30 bg-mist text-center text-sm text-soft-ink"
                    >
                        <span>
                            Map placeholder
                            <br />
                            (embed a map here)
                        </span>
                    </div>
                </div>

                <div
                    id="request"
                    className="h-fit rounded-3xl bg-white p-6 shadow-lift ring-1 ring-line sm:p-8"
                >
                    <h2 className="mb-6 font-display text-2xl font-extrabold text-forest">
                        Request an appointment
                    </h2>
                    <RequestForm
                        services={services}
                        formToken={formToken}
                        minDate={minDate}
                        maxDate={maxDate}
                        initialService={selectedService}
                    />
                </div>
            </div>
        </>
    );
}
