import type { ReactNode } from 'react';

/** Top band of an inner page (Services, Doctors, Contact): title, intro, optional picture. */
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
            <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                    <h1 className="font-display text-4xl leading-[1.1] font-extrabold tracking-tight text-forest sm:text-5xl">
                        {title}
                    </h1>
                    <p className="mt-5 text-lg leading-relaxed text-soft-ink">
                        {intro}
                    </p>
                </div>
                {children}
            </div>
        </section>
    );
}
