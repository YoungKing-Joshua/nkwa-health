import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';
import About from '@/components/site/about';
import BookingBand from '@/components/site/booking-band';
import Doctors from '@/components/site/doctors';
import Hero from '@/components/site/hero';
import HowItWorks from '@/components/site/how-it-works';
import Services from '@/components/site/services';
import type { SiteProps } from '@/types';

/**
 * The public homepage. Section order: hero + service strip, about, services,
 * how booking works, doctors, booking band with request form (the footer is in the layout).
 */
export default function Home({
    clinic,
    services,
    formToken,
    minDate,
    maxDate,
}: SiteProps) {
    const { name } = usePage().props;

    // Shared between the service cards and the request form's "Service" field.
    const [service, setService] = useState(services[0]?.value ?? '');

    return (
        <>
            <Head title="Family healthcare you can trust">
                <meta
                    name="description"
                    content={`${name}: compassionate family healthcare. Request an appointment online.`}
                />
            </Head>

            <Hero />
            <About />
            <Services services={services} onSelect={setService} />
            <HowItWorks />
            <Doctors />
            <BookingBand
                clinic={clinic}
                services={services}
                formToken={formToken}
                minDate={minDate}
                maxDate={maxDate}
                service={service}
                onServiceChange={setService}
            />
        </>
    );
}
