export default function SectionHeading({
    eyebrow,
    title,
    intro,
}: {
    eyebrow: string;
    title: string;
    intro?: string;
}) {
    return (
        <div className="mb-12 flex max-w-2xl flex-col gap-3">
            <p className="text-[13px] font-bold tracking-[0.14em] text-brand uppercase">
                {eyebrow}
            </p>
            <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-forest sm:text-4xl lg:text-[2.5rem]">
                {title}
            </h2>
            {intro && (
                <p className="text-[17px] leading-relaxed text-soft-ink">
                    {intro}
                </p>
            )}
        </div>
    );
}
