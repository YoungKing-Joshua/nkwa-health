import type { PhotoSpec } from '@/components/site/images';

/**
 * Every photo on the public site goes through here, so each one has a fixed aspect ratio
 * and a focal point (both set in images.ts).
 * Use `fill` to cover a positioned parent (the hero) instead of using the ratio.
 */
export default function Photo({
    photo,
    className = '',
    eager = false,
    fill = false,
}: {
    photo: PhotoSpec;
    className?: string;
    eager?: boolean;
    fill?: boolean;
}) {
    return (
        <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            style={{
                objectPosition: photo.focus,
                aspectRatio: fill ? undefined : photo.ratio,
            }}
            className={`object-cover ${fill ? 'absolute inset-0 size-full' : 'w-full'} ${className}`}
        />
    );
}
