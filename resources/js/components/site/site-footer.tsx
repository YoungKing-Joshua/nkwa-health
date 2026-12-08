import { Link, usePage } from '@inertiajs/react';
import { navLinks } from '@/components/site/content';
import Leaf from '@/components/site/leaf';
import Logo from '@/components/site/logo';
import SocialIcons from '@/components/site/social-icons';
import { home, login } from '@/routes';
import { services as servicesPage } from '@/routes/site';
import type { SiteProps } from '@/types';

export default function SiteFooter() {
    const { clinic, services, name } = usePage<SiteProps>().props;
    const heading = 'mb-2 font-display text-sm font-bold text-lime';
    const item =
        'block min-h-7 py-0.5 text-sm text-[#BFD9CE] transition hover:text-white';

    return (
        <footer className="relative overflow-hidden bg-gradient-to-b from-deep to-[#031f1d] px-5 pt-12 pb-3 sm:px-10">
            <Leaf className="-right-6 -bottom-10 w-56 -rotate-12 text-white/[0.04]" />

            <div className="relative mx-auto flex max-w-7xl flex-col gap-8">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
                    <div className="flex flex-col gap-4">
                        <Link href={home()} className="inline-block self-start">
                            <Logo light />
                        </Link>
                        <p className="max-w-xs text-sm leading-relaxed text-[#BFD9CE]">
                            Compassionate family healthcare, close to home.
                        </p>
                        <SocialIcons links={clinic.social} />
                    </div>

                    <div>
                        <h2 className={heading}>Quick links</h2>
                        {navLinks.map((l) => (
                            <Link key={l.label} href={l.href} className={item}>
                                {l.label}
                            </Link>
                        ))}
                    </div>

                    <div>
                        <h2 className={heading}>Our services</h2>
                        {services.map((s) => (
                            <Link
                                key={s.value}
                                href={`${servicesPage().url}#${s.value}`}
                                className={item}
                            >
                                {s.label}
                            </Link>
                        ))}
                    </div>

                    <div>
                        <h2 className={heading}>Contact</h2>
                        <a href={`tel:${clinic.phone}`} className={item}>
                            {clinic.phone}
                        </a>
                        <a href={`mailto:${clinic.email}`} className={item}>
                            {clinic.email}
                        </a>
                        <span className={item}>{clinic.address}</span>
                        <span className={item}>{clinic.hours}</span>
                        <span className={item}>
                            Emergency: {clinic.emergency_number}
                        </span>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-white/15 pt-1 text-[13px] text-[#BFD9CE]">
                    <p className="flex min-h-11 items-center">
                        &copy; {new Date().getFullYear()} {name}. Portfolio
                        project with sample content.
                    </p>
                    <Link
                        href={login()}
                        className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white"
                    >
                        Staff login
                    </Link>
                </div>
            </div>
        </footer>
    );
}
