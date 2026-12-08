import { Link, usePage } from '@inertiajs/react';
import { CheckCircle2 } from 'lucide-react';
import { aboutPoints } from '@/components/site/content';
import { photos } from '@/components/site/images';
import { pill } from '@/components/site/ui';
import { doctors } from '@/routes/site';

export default function About() {
    const { name } = usePage().props;
    const photo = photos.about;

    return (
        <section id="about" className="bg-white px-5 pb-24 sm:px-10 lg:pb-32">
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="aspect-[3/2] w-full rounded-3xl object-cover shadow-lift"
                />

                <div className="flex flex-col gap-5">
                    <h2 className="font-display text-3xl leading-[1.15] font-extrabold tracking-tight text-forest sm:text-4xl">
                        Your trusted clinic, close to home
                    </h2>
                    <p className="text-[17px] leading-[1.7] text-soft-ink">
                        {name} is a family clinic built on listening first and
                        explaining clearly. We treat every patient the way we
                        would want our own family treated.
                    </p>
                    <ul className="flex flex-col gap-3">
                        {aboutPoints.map((p) => (
                            <li
                                key={p}
                                className="flex items-start gap-3 text-ink"
                            >
                                <CheckCircle2
                                    aria-hidden
                                    className="mt-0.5 size-6 shrink-0 text-brand"
                                />
                                {p}
                            </li>
                        ))}
                    </ul>
                    <Link
                        href={doctors()}
                        className={`${pill.secondary} mt-2 self-start`}
                    >
                        Meet our doctors
                    </Link>
                </div>
            </div>
        </section>
    );
}
