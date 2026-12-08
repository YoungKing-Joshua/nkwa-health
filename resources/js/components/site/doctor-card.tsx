import type { team } from '@/components/site/content';
import { portrait } from '@/components/site/images';
import Photo from '@/components/site/photo';

type Doctor = (typeof team)[number];

/**
 * One team member. All cards share the same 4:5 portrait ratio and stretch to the same height,
 * so names and roles line up across a row. `compact` is the smaller homepage version.
 */
export default function DoctorCard({
    doctor,
    showBio = false,
    compact = false,
}: {
    doctor: Doctor;
    showBio?: boolean;
    compact?: boolean;
}) {
    return (
        <article
            className={`flex h-full flex-col rounded-3xl bg-white shadow-card transition duration-300 hover:shadow-lift motion-safe:hover:-translate-y-1 ${compact ? 'gap-3 p-2.5' : 'gap-4 p-3'}`}
        >
            <Photo
                photo={portrait(doctor.slug, doctor.name, doctor.focus)}
                className="rounded-2xl bg-sage"
            />
            <div className="flex flex-1 flex-col px-1.5 pb-1.5">
                <h3
                    className={`font-display leading-snug font-bold text-forest ${compact ? 'text-base' : 'text-lg'}`}
                >
                    {doctor.name}
                </h3>
                <p className="text-sm text-soft-ink">{doctor.role}</p>
                {showBio && (
                    <p className="mt-2 text-[15px] leading-relaxed text-ink">
                        {doctor.bio}
                    </p>
                )}
            </div>
        </article>
    );
}
