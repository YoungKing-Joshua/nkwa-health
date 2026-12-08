import { Link, usePage } from '@inertiajs/react';
import { navLinks } from '@/components/site/content';
import Logo from '@/components/site/logo';
import { home, login } from '@/routes';
import { services as servicesPage } from '@/routes/site';
import type { SiteProps } from '@/types';

export default function SiteFooter() {
    const { clinic, services, name } = usePage<SiteProps>().props;
    const heading = 'mb-3 font-display text-base font-bold text-lime';
    const item =
        'block min-h-8 py-0.5 text-[15px] text-[#BFD9CE] transition hover:text-white';

    return (
        <footer className="bg-deep px-5 pt-16 pb-5 sm:px-10">
            <div className="mx-auto flex max-w-7xl flex-col gap-10">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
                    <div>
                        <Link href={home()} className="inline-block">
                            <Logo light />
                        </Link>
                        <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-[#BFD9CE]">
                            Compassionate family healthcare, close to home.
                        </p>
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

                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-white/15 pt-2 text-sm text-[#BFD9CE]">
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
