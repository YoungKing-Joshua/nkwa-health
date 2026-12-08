import Curve from '@/components/site/curve';
import Leaf from '@/components/site/leaf';

/**
 * Compact top band of an inner page (Services, Doctors, Contact): title and intro,
 * a faint leaf, and the same gentle curved edge as the hero (settings.ts).
 */
export default function PageHeader({
    title,
    intro,
}: {
    title: string;
    intro: string;
}) {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-sage via-mist to-[#d4ece1] px-5 pt-10 pb-16 sm:px-10 lg:pt-14 lg:pb-20">
            <Leaf className="-right-6 -bottom-12 w-56 rotate-[-14deg] text-brand/[0.08] lg:right-24 lg:w-64" />
            <div className="relative mx-auto max-w-7xl">
                <h1 className="font-display text-4xl leading-[1.1] font-extrabold tracking-tight text-forest sm:text-[2.75rem]">
                    {title}
                </h1>
                <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-pretty text-soft-ink">
                    {intro}
                </p>
            </div>
            <Curve />
        </section>
    );
}
