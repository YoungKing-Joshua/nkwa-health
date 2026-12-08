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
                            className="group relative flex flex-col items-center gap-3 text-center"
                        >
                            <span className="flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-light to-brand-dark font-display text-xl font-extrabold text-white shadow-[inset_0_2px_0_rgb(255_255_255/0.25),inset_0_-3px_6px_rgb(0_0_0/0.15),0_10px_20px_rgb(21_122_97/0.3)] ring-8 ring-white transition duration-300 group-hover:brightness-110 motion-safe:group-hover:-translate-y-1.5">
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
