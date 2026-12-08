import type { team } from '@/components/site/content';
import { portrait } from '@/components/site/images';
import Photo from '@/components/site/photo';

type Doctor = (typeof team)[number];

/**
 * One team member. All cards share the same 4:5 portrait ratio and stretch to the same height,
 * so names and roles line up across a row.
 */
export default function DoctorCard({
    doctor,
    showBio = false,
}: {
    doctor: Doctor;
    showBio?: boolean;
}) {
    return (
        <article className="flex h-full flex-col gap-4 rounded-3xl bg-white p-3 shadow-card transition duration-300 hover:shadow-lift motion-safe:hover:-translate-y-1">
            <Photo
                photo={portrait(doctor.slug, doctor.name, doctor.focus)}
                className="rounded-2xl bg-sage"
            />
            <div className="flex flex-1 flex-col px-2 pb-2">
                <h3 className="font-display text-lg leading-snug font-bold text-forest">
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
