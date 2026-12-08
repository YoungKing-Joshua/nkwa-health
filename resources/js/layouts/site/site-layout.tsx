import type { ReactNode } from 'react';
import SiteFooter from '@/components/site/site-footer';
import SiteHeader, { TopBar } from '@/components/site/site-header';

/**
 * Layout for every public page: top info bar, sticky header, footer.
 * Light-only on purpose (the staff area has dark mode; the public site does not).
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
    return (
        <div className="site-root bg-white font-body text-base leading-normal text-ink">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-brand focus:shadow-lift"
            >
                Skip to content
            </a>
            <TopBar />
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
        </div>
    );
}
