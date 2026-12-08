import { Link } from '@inertiajs/react';
import { team } from '@/components/site/content';
import DoctorCard from '@/components/site/doctor-card';
import { pill } from '@/components/site/ui';
import { doctors } from '@/routes/site';

/**
 * Homepage teaser: heading, short text and link on the left,
 * the first four team members in one row on the right.
 */
export default function Doctors() {
    return (
        <section className="bg-[#f3f8f6] px-5 py-14 sm:px-10 lg:py-16">
            <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[300px_1fr] lg:gap-14">
                <div className="flex flex-col items-start gap-4">
                    <h2 className="font-display text-3xl leading-[1.15] font-extrabold tracking-tight text-forest sm:text-4xl">
                        Meet our doctors
                    </h2>
                    <p className="text-[17px] leading-relaxed text-soft-ink">
                        A small, dedicated team, so you see familiar faces at
                        every visit.
                    </p>
                    <Link href={doctors()} className={`${pill.secondary} mt-2`}>
                        View all doctors
                    </Link>
                </div>

                <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                    {team.slice(0, 4).map((d) => (
                        <li key={d.slug}>
                            <DoctorCard doctor={d} compact />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
