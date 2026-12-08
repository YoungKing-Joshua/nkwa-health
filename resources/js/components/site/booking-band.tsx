import { Link } from '@inertiajs/react';
import { MapPin, Phone } from 'lucide-react';
import Leaf from '@/components/site/leaf';
import RequestForm from '@/components/site/request-form';
import { contact } from '@/routes/site';
import type { Clinic, RequestFormProps } from '@/types';

/** Homepage closing band: a short invitation next to the request form. */
export default function BookingBand({
    clinic,
    ...form
}: RequestFormProps & { clinic: Clinic }) {
    return (
        <section
            id="request"
            className="relative overflow-hidden bg-gradient-to-br from-[#cfe8dc] via-[#c3e3d4] to-[#b7ddcb] px-5 py-20 sm:px-10 lg:py-28"
        >
            <Leaf className="-bottom-20 -left-10 w-72 rotate-[18deg] text-brand/[0.07]" />{' '}
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
                <div className="flex flex-col gap-6">
                    <h2 className="font-display text-3xl leading-[1.15] font-extrabold tracking-tight text-forest sm:text-4xl">
                        Your health matters. Let us get you scheduled.
                    </h2>
                    <p className="text-[17px] leading-relaxed text-soft-ink">
                        Send a request and we will call to confirm a time that
                        suits you.
                    </p>
                    <ul className="flex flex-col gap-3 text-ink">
                        <li className="flex items-center gap-3">
                            <Phone aria-hidden className="size-5 text-brand" />
                            <a href={`tel:${clinic.phone}`}>{clinic.phone}</a>
                        </li>
                        <li className="flex items-center gap-3">
                            <MapPin aria-hidden className="size-5 text-brand" />
                            {clinic.address}
                        </li>
                    </ul>
                    <p className="text-sm text-soft-ink">
                        Not for emergencies. In an emergency call{' '}
                        <strong className="text-forest">
                            {clinic.emergency_number}
                        </strong>
                        .{' '}
                        <Link
                            href={contact()}
                            className="font-semibold text-brand underline underline-offset-4"
                        >
                            More ways to reach us
                        </Link>
                    </p>
                </div>

                <div className="rounded-3xl bg-white p-6 shadow-lift sm:p-8">
                    <RequestForm {...form} />
                </div>
            </div>
        </section>
    );
}
