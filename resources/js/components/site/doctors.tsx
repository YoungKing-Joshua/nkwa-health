import { doctors } from '@/components/site/content';
import { DoctorPortrait } from '@/components/site/illustrations';
import SectionHeading from '@/components/site/section-heading';

export default function Doctors() {
    return (
        <section id="doctors" className="bg-white px-5 py-20 sm:px-10 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Our doctors"
                    title="Meet the people behind your care"
                    intro="A small, dedicated team, so you see familiar faces at every visit."
                />

                <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {doctors.map((d) => (
                        <li key={d.name} className="group flex flex-col gap-4">
                            <div className="relative h-80 overflow-hidden rounded-3xl bg-gradient-to-b from-sage to-mist pt-4 shadow-card transition duration-300 group-hover:shadow-lift motion-safe:group-hover:-translate-y-1">
                                <DoctorPortrait
                                    variant={d.variant}
                                    className="size-full"
                                />
                                <span className="absolute top-4 left-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-forest backdrop-blur">
                                    Sample profile
                                </span>
                            </div>
                            <div>
                                <h3 className="font-display text-xl font-bold text-forest">
                                    {d.name}
                                </h3>
                                <p className="text-[15px] text-soft-ink">
                                    {d.role}
                                </p>
                                <p className="mt-0.5 text-[13px] text-soft-ink">
                                    [Qualifications]
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
