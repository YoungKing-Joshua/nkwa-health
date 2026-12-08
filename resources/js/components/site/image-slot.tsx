import { ClinicScene } from '@/components/site/illustrations';

/**
 * Shows a real photo when `src` is set, otherwise the placeholder illustration.
 * Set the photo paths in components/site/images.ts.
 */
export default function ImageSlot({
    src,
    alt,
    className = '',
}: {
    src?: string;
    alt: string;
    className?: string;
}) {
    if (src) {
        return (
            <img
                src={src}
                alt={alt}
                loading="eager"
                className={`size-full object-cover ${className}`}
            />
        );
    }

    return <ClinicScene className={`size-full ${className}`} />;
}
