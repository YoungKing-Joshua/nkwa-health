import type { ReactNode } from 'react';

/**
 * Top band of an inner page (Services, Doctors, Contact): title and intro,
 * with an optional photo as the second column so it is part of the layout.
 */
export default function PageHeader({
    title,
    intro,
    children,
}: {
    title: string;
    intro: string;
    children?: ReactNode;
}) {
    return (
        <section className="bg-gradient-to-b from-sage to-white px-5 pt-14 pb-12 sm:px-10 lg:pt-20 lg:pb-16">
            <div
                className={`mx-auto grid max-w-7xl items-center gap-10 lg:gap-16 ${children ? 'lg:grid-cols-2' : ''}`}
            >
                <div className="max-w-xl">
                    <h1 className="font-display text-4xl leading-[1.1] font-extrabold tracking-tight text-forest sm:text-5xl">
                        {title}
                    </h1>
                    <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-pretty text-soft-ink">
                        {intro}
                    </p>
                </div>
                {children}
            </div>
        </section>
    );
}
