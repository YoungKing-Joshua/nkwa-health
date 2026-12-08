import { steps } from '@/components/site/content';
import SectionHeading from '@/components/site/section-heading';

export default function HowItWorks() {
    return (
        <section className="bg-white px-5 py-20 sm:px-10 lg:py-28">
            <div className="mx-auto max-w-7xl">
                <SectionHeading center title="Getting care is simple" />

                <ol className="relative grid gap-12 md:grid-cols-3 md:gap-10">
                    {/* Dotted line linking the three steps on wide screens. */}
                    <div
                        aria-hidden
                        className="absolute top-7 right-[16%] left-[16%] hidden border-t-2 border-dashed border-brand/25 md:block"
                    />
                    {steps.map((s, i) => (
                        <li
                            key={s.title}
                            className="relative flex flex-col items-center gap-3 text-center"
                        >
                            <span className="flex size-14 items-center justify-center rounded-full bg-brand font-display text-xl font-extrabold text-white shadow-[0_8px_18px_rgb(23_107_89/0.25)] ring-8 ring-white">
                                {i + 1}
                            </span>
                            <h3 className="font-display text-xl font-bold text-forest">
                                {s.title}
                            </h3>
                            <p className="max-w-xs leading-relaxed text-soft-ink">
                                {s.text}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
