import { portrait } from '@/components/site/images';
import type { team } from '@/components/site/content';

type Doctor = (typeof team)[number];

/** One team member: portrait, name, role (and optional one-line bio). */
export default function DoctorCard({
    doctor,
    showBio = false,
}: {
    doctor: Doctor;
    showBio?: boolean;
}) {
    return (
        <article className="group flex flex-col gap-4 rounded-3xl bg-white p-3 shadow-card transition duration-300 hover:shadow-lift motion-safe:hover:-translate-y-1">
            <img
                src={portrait(doctor.slug)}
                alt={`Portrait of ${doctor.name}`}
                width={640}
                height={800}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-2xl bg-sage object-cover object-top"
            />
            <div className="px-2 pb-2">
                <h3 className="font-display text-lg font-bold text-forest">
                    {doctor.name}
                </h3>
                <p className="text-[15px] text-soft-ink">{doctor.role}</p>
                {showBio && (
                    <p className="mt-2 text-[15px] leading-relaxed text-ink">
                        {doctor.bio}
                    </p>
                )}
            </div>
        </article>
    );
}
