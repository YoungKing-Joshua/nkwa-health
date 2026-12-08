import { Link, usePage } from '@inertiajs/react';
import { Clock, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navLinks } from '@/components/site/content';
import Logo from '@/components/site/logo';
import { pill } from '@/components/site/ui';
import { login } from '@/routes';
import type { SiteProps } from '@/types';

/** Highlights the nav link of the section currently on screen. */
function useActiveSection(ids: string[]): string {
    const [active, setActive] = useState(ids[0]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((e) => e.isIntersecting);

                if (visible) {
                    setActive(visible.target.id);
                }
            },
            { rootMargin: '-35% 0px -55% 0px' },
        );

        ids.forEach((id) => {
            const el = document.getElementById(id);

            if (el) {
                observer.observe(el);
            }
        });

        return () => observer.disconnect();
    }, [ids]);

    return active;
}

const ids = navLinks.map((l) => l.id);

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
                    <span className={`${item} hidden md:flex`}>
                        <MapPin aria-hidden className="size-4" />
                        {clinic.address}
                    </span>
                    <a
                        href={`mailto:${clinic.email}`}
                        className={`${item} hidden lg:flex`}
                    >
                        <Mail aria-hidden className="size-4" />
                        {clinic.email}
                    </a>
                </div>
                <span className={`${item} hidden sm:flex`}>
                    <Clock aria-hidden className="size-4" />
                    {clinic.hours}
                </span>
            </div>
        </div>
    );
}

export default function SiteHeader() {
    const [open, setOpen] = useState(false);
    const active = useActiveSection(ids);

    const linkClass = (id: string) =>
        `inline-flex min-h-11 items-center rounded-md px-1 text-base font-medium outline-none transition focus-visible:ring-4 focus-visible:ring-brand/30 ${
            active === id
                ? 'text-brand shadow-[inset_0_-3px_0_#176B59]'
                : 'text-ink hover:text-brand'
        }`;

    return (
        <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-10">
                <a
                    href="#top"
                    className="rounded-lg outline-none focus-visible:ring-4 focus-visible:ring-brand/30"
                >
                    <Logo />
                </a>

                <nav aria-label="Main" className="hidden gap-8 lg:flex">
                    {navLinks.map((l) => (
                        <a
                            key={l.id}
                            href={`#${l.id}`}
                            className={linkClass(l.id)}
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <Link
                        href={login()}
                        className="min-h-11 items-center font-semibold text-forest underline-offset-4 hover:underline max-sm:hidden sm:inline-flex"
                    >
                        Staff login
                    </Link>
                    <a
                        href="#request"
                        className={`${pill.primary} max-sm:hidden`}
                    >
                        Book appointment
                    </a>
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
                            <li key={l.id}>
                                <a
                                    href={`#${l.id}`}
                                    onClick={() => setOpen(false)}
                                    className="flex min-h-12 items-center border-b border-line/70 text-lg font-medium text-ink"
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 flex flex-col gap-3">
                        <a
                            href="#request"
                            onClick={() => setOpen(false)}
                            className={pill.primary}
                        >
                            Book appointment
                        </a>
                        <Link href={login()} className={pill.secondary}>
                            Staff login
                        </Link>
                    </div>
                </nav>
            )}
        </header>
    );
}
