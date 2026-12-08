import { Link, usePage } from '@inertiajs/react';
import { navLinks } from '@/components/site/content';
import Logo from '@/components/site/logo';
import { login } from '@/routes';
import type { SiteProps } from '@/types';

export default function SiteFooter() {
    const { clinic, services, name } = usePage<SiteProps>().props;
    const heading =
        'mb-3 text-[13px] font-bold tracking-[0.12em] text-lime uppercase';
    const item =
        'block min-h-8 py-0.5 text-[15px] text-[#BFD9CE] transition hover:text-white';

    return (
        <footer id="contact" className="bg-deep px-5 pt-16 pb-5 sm:px-10">
            <div className="mx-auto flex max-w-7xl flex-col gap-10">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
                    <div>
                        <a href="#top" className="inline-block">
                            <Logo light />
                        </a>
                        <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-[#BFD9CE]">
                            Compassionate family healthcare, close to home.
                        </p>
                    </div>

                    <div>
                        <h2 className={heading}>Quick links</h2>
                        {navLinks.map((l) => (
                            <a key={l.id} href={`#${l.id}`} className={item}>
                                {l.label}
                            </a>
                        ))}
                    </div>

                    <div>
                        <h2 className={heading}>Our services</h2>
                        {services.map((s) => (
                            <a key={s.value} href="#services" className={item}>
                                {s.label}
                            </a>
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
                        project, sample content.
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
