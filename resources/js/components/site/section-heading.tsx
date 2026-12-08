/** Heading for a page section: one title, optional short intro. No decorative labels. */
export default function SectionHeading({
    title,
    intro,
    center = false,
}: {
    title: string;
    intro?: string;
    center?: boolean;
}) {
    return (
        <div
            className={`mb-12 flex max-w-2xl flex-col gap-3 ${center ? 'mx-auto items-center text-center' : ''}`}
        >
            <h2 className="font-display text-3xl leading-[1.15] font-extrabold tracking-tight text-forest sm:text-4xl">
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
