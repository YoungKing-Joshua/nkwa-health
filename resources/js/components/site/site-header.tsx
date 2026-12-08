import { Link, usePage } from '@inertiajs/react';
import { Clock, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { navLinks } from '@/components/site/content';
import Logo from '@/components/site/logo';
import { pill } from '@/components/site/ui';
import { home, login } from '@/routes';
import { contact } from '@/routes/site';
import type { SiteProps } from '@/types';

/** Slim bar with the clinic's phone, email and opening hours (from config/clinic.php). */
export function TopBar() {
    const { clinic } = usePage<SiteProps>().props;
    const item = 'flex min-h-11 items-center gap-2';

    return (
        <div className="bg-brand-dark text-sm text-white">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-7 px-5 sm:px-10">
                <div className="flex flex-wrap gap-x-7">
                    <a href={`tel:${clinic.phone}`} className={item}>
                        <Phone aria-hidden className="size-4" />
                        {clinic.phone}
                    </a>
                    <a
                        href={`mailto:${clinic.email}`}
                        className={`${item} max-md:hidden`}
                    >
                        <Mail aria-hidden className="size-4" />
                        {clinic.email}
                    </a>
                    <span className={`${item} max-lg:hidden`}>
                        <MapPin aria-hidden className="size-4" />
                        {clinic.address}
                    </span>
                </div>
                <span className={`${item} max-sm:hidden`}>
                    <Clock aria-hidden className="size-4" />
                    {clinic.hours}
                </span>
            </div>
        </div>
    );
}

export default function SiteHeader() {
    const [open, setOpen] = useState(false);
    const { url } = usePage();
    const path = url.split(/[?#]/)[0];

    const isActive = (l: (typeof navLinks)[number]) =>
        l.match === 'exact'
            ? path === l.href
            : l.match === 'prefix' && path.startsWith(l.href);

    const linkClass = (active: boolean) =>
        `inline-flex min-h-11 items-center rounded-md px-1 text-base font-medium outline-none transition focus-visible:ring-4 focus-visible:ring-brand/30 ${
            active
                ? 'text-brand shadow-[inset_0_-3px_0_#176B59]'
                : 'text-ink hover:text-brand'
        }`;

    return (
        <header className="sticky top-0 z-40 border-b border-line/70 bg-white/90 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-10">
                <Link
                    href={home()}
                    className="rounded-lg outline-none focus-visible:ring-4 focus-visible:ring-brand/30"
                >
                    <Logo />
                </Link>

                <nav aria-label="Main" className="hidden gap-8 lg:flex">
                    {navLinks.map((l) => (
                        <Link
                            key={l.label}
                            href={l.href}
                            className={linkClass(isActive(l))}
                            aria-current={isActive(l) ? 'page' : undefined}
                        >
                            {l.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <Link
                        href={login()}
                        className="min-h-11 items-center font-semibold text-forest underline-offset-4 hover:underline max-sm:hidden sm:inline-flex"
                    >
                        Staff login
                    </Link>
                    <Link
                        href={`${contact().url}#request`}
                        className={`${pill.primary} max-sm:hidden`}
                    >
                        Book appointment
                    </Link>
                    <button
                        type="button"
                        className="inline-flex size-11 items-center justify-center rounded-full text-forest outline-none focus-visible:ring-4 focus-visible:ring-brand/30 lg:hidden"
                        aria-expanded={open}
                        aria-controls="mobile-nav"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        onClick={() => setOpen((o) => !o)}
                    >
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {open && (
                <nav
                    id="mobile-nav"
                    aria-label="Mobile"
                    className="border-t border-line bg-white px-5 pb-5 lg:hidden"
                >
                    <ul className="flex flex-col">
                        {navLinks.map((l) => (
                            <li key={l.label}>
                                <Link
                                    href={l.href}
                                    onClick={() => setOpen(false)}
                                    className="flex min-h-12 items-center border-b border-line/70 text-lg font-medium text-ink"
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 flex flex-col gap-3">
                        <Link
                            href={`${contact().url}#request`}
                            onClick={() => setOpen(false)}
                            className={pill.primary}
                        >
                            Book appointment
                        </Link>
                        <Link href={login()} className={pill.secondary}>
                            Staff login
                        </Link>
                    </div>
                </nav>
            )}
        </header>
    );
}
