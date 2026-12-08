import { Link } from '@inertiajs/react';
import { team } from '@/components/site/content';
import DoctorCard from '@/components/site/doctor-card';
import SectionHeading from '@/components/site/section-heading';
import { pill } from '@/components/site/ui';
import { doctors } from '@/routes/site';

/** Homepage teaser: the first four team members and a link to the full team. */
export default function Doctors() {
    return (
        <section className="bg-gradient-to-b from-mist to-[#eef8f4] px-5 py-20 sm:px-10 lg:py-28">
            <div className="mx-auto max-w-5xl">
                <SectionHeading
                    center
                    title="Meet our doctors"
                    intro="A small, dedicated team, so you see familiar faces at every visit."
                />

                <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                    {team.slice(0, 4).map((d) => (
                        <li key={d.slug}>
                            <DoctorCard doctor={d} />
                        </li>
                    ))}
                </ul>

                <div className="mt-12 flex justify-center">
                    <Link href={doctors()} className={pill.secondary}>
                        View all doctors
                    </Link>
                </div>
            </div>
        </section>
    );
}
