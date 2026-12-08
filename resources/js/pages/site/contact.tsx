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

            <div className="mx-auto grid max-w-[85rem] gap-12 px-5 pt-6 pb-24 sm:px-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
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
                        aria-label={`Map placeholder for ${clinic.address}`}
                        className="relative h-60 overflow-hidden rounded-3xl bg-[#e3f0ea] shadow-card ring-1 ring-line/70"
                    >
                        {/* Simple street grid so the box reads as a map. */}
                        <svg
                            aria-hidden
                            viewBox="0 0 400 240"
                            preserveAspectRatio="xMidYMid slice"
                            className="absolute inset-0 size-full"
                        >
                            <rect
                                x="268"
                                y="130"
                                width="96"
                                height="70"
                                rx="10"
                                fill="#cfe6da"
                            />
                            <rect
                                x="40"
                                y="24"
                                width="110"
                                height="64"
                                rx="10"
                                fill="#d4e9de"
                            />
                            <g stroke="#fff" strokeLinecap="round" fill="none">
                                <path d="M-10 120H410" strokeWidth="14" />
                                <path d="M200 -10V250" strokeWidth="14" />
                                <path d="M-10 40L410 200" strokeWidth="8" />
                                <path d="M80 250V120" strokeWidth="8" />
                                <path d="M320 -10V120" strokeWidth="8" />
                            </g>
                        </svg>
                        <span className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-[70%] items-center justify-center rounded-full bg-gradient-to-b from-brand-light to-brand-dark text-white shadow-lift">
                            <MapPin aria-hidden className="size-6" />
                        </span>
                        <p className="absolute inset-x-4 bottom-4 rounded-xl bg-white px-4 py-2.5 text-sm text-ink shadow-card">
                            <span className="font-semibold text-forest">
                                Our location
                            </span>
                            <span className="text-soft-ink">
                                {' '}
                                · {clinic.address}
                            </span>
                        </p>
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
