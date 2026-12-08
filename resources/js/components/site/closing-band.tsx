import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import type { PhotoSpec } from '@/components/site/images';
import Photo from '@/components/site/photo';
import { pill } from '@/components/site/ui';
import { contact } from '@/routes/site';

/** Closing band for inner pages: a photo, one line of text and a "Book an appointment" action. */
export default function ClosingBand({
    photo,
    title,
    text,
}: {
    photo: PhotoSpec;
    title: string;
    text: string;
}) {
    return (
        <section className="bg-gradient-to-br from-sage via-mist to-[#d4ece1] px-5 py-16 sm:px-10 lg:py-20">
            <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <Photo photo={photo} className="rounded-3xl shadow-lift" />
                <div className="flex flex-col items-start gap-4">
                    <h2 className="font-display text-3xl leading-[1.15] font-extrabold tracking-tight text-forest sm:text-4xl">
                        {title}
                    </h2>
                    <p className="max-w-[44ch] text-[17px] leading-relaxed text-soft-ink">
                        {text}
                    </p>
                    <Link
                        href={`${contact().url}#request`}
                        className={`${pill.primary} mt-2`}
                    >
                        Book an appointment
                        <ArrowRight aria-hidden className="size-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
