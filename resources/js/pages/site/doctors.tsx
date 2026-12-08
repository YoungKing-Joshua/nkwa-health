import { Head, Link } from '@inertiajs/react';
import { team } from '@/components/site/content';
import DoctorCard from '@/components/site/doctor-card';
import PageHeader from '@/components/site/page-header';
import { pill } from '@/components/site/ui';
import { contact } from '@/routes/site';

export default function Doctors() {
    return (
        <>
            <Head title="Our doctors">
                <meta
                    name="description"
                    content="Meet the doctors and clinical team who will look after you and your family."
                />
            </Head>

            <PageHeader
                title="Our doctors"
                intro="A small, dedicated team, so you see familiar faces at every visit."
            />

            <div className="mx-auto max-w-[85rem] px-5 pt-4 pb-24 sm:px-10">
                {/* Six members: 2 columns on phones and 3 on desktop, so every row is full. */}
                <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
                    {team.map((d) => (
                        <li key={d.slug}>
                            <DoctorCard doctor={d} showBio />
                        </li>
                    ))}
                </ul>

                <p className="mt-10 max-w-2xl text-sm text-soft-ink">
                    Sample team: the names are fictional and the portraits are
                    stock photos, shown as placeholders.
                </p>

                <div className="mt-8">
                    <Link
                        href={`${contact().url}#request`}
                        className={pill.primary}
                    >
                        Book an appointment
                    </Link>
                </div>
            </div>
        </>
    );
}
