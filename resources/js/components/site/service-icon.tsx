import { serviceIcons } from '@/components/site/content';

const sizes = {
    md: 'size-14 rounded-2xl [&>svg]:size-7',
    lg: 'size-16 rounded-2xl [&>svg]:size-8',
};

/** Solid green tile with a white icon for a service (keyed by the service value). */
export default function ServiceIcon({
    service,
    size = 'md',
}: {
    service: string;
    size?: keyof typeof sizes;
}) {
    const Icon = serviceIcons[service];

    return (
        <span
            aria-hidden
            className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-brand to-forest text-white shadow-[0_8px_18px_rgb(23_107_89/0.25)] ${sizes[size]}`}
        >
            <Icon strokeWidth={2} />
        </span>
    );
}
