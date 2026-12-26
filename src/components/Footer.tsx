import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next/pages';
import {
    ArrowUpIcon,
    ArrowDownTrayIcon,
    EnvelopeIcon,
    MapPinIcon,
    PhoneIcon,
} from '@heroicons/react/24/outline';
import { LinkedinLogo } from '~~/public/assets/svg/LinkedinLogo';
import { GithubLogo } from '~~/public/assets/svg/GithubLogo';
import { InstagramLogo } from '~~/public/assets/svg/InstagramLogo';
import { YouTubeLogo } from '~~/public/assets/svg/YouTubeLogo';
import { Container, actionClasses } from '~~/src/components/ui';

const socials = [
    { href: 'https://www.linkedin.com/in/Benjamin-balayre', label: 'LinkedIn', icon: LinkedinLogo },
    { href: 'https://github.com/benbalayre', label: 'GitHub', icon: GithubLogo },
    { href: 'https://www.instagram.com/ben_balayre/', label: 'Instagram', icon: InstagramLogo },
    { href: 'https://www.youtube.com/@ben_balayre', label: 'YouTube', icon: YouTubeLogo },
];

const pages = [
    { href: '/', label: 'header.about_me' },
    { href: '/projets', label: 'header.projects' },
    { href: '/benevolence', label: 'header.benevolence' },
    { href: '/associativeCareer', label: 'header.associative_career' },
];

const elsewhere = [
    { href: 'https://studio.benevolence.fr', label: 'home.quick_prestation' },
    { href: 'https://benevolence.fr', label: 'home.quick_benevolence' },
];

const BUILD_YEAR = new Date().getFullYear();

// L'année n'a pas d'abonnement : elle se lit, c'est tout.
const subscribeToNothing = () => () => {};
const currentYear = () => new Date().getFullYear();
const buildYear = () => BUILD_YEAR;

const ColumnTitle = ({ children }: { children: React.ReactNode }) => (
    <p className="mb-3 text-sm font-semibold text-white">{children}</p>
);

const linkClass =
    'inline-flex min-h-[44px] items-center text-sm text-white/75 transition-colors duration-200 hover:text-white';

export const Footer = () => {
    const { t } = useTranslation('common');
    const { locale } = useRouter();

    // L'année est figée au build par la génération statique : le serveur et
    // l'hydratation lisent celle du build, puis le navigateur lit la sienne,
    // sans divergence d'hydratation.
    const year = useSyncExternalStore(subscribeToNothing, currentYear, buildYear);

    const cvFile = locale === 'en' ? 'CV_Benjamin_Balayre_EN.pdf' : 'CV_Benjamin_Balayre_FR.pdf';

    return (
        <footer className="bg-secondary text-white/75">

            <div className="py-12 sm:py-16">
              <Container>
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {/* Identité */}
                    <div className="lg:col-span-2 lg:pr-8">
                        <p className="text-lg font-semibold text-white">Benjamin Balayre</p>
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
                            {t('footer.tagline')}
                        </p>
                        <a
                            href={`/assets/documents/${cvFile}`}
                            download
                            className={actionClasses('outline', 'dark', 'md', 'mt-6')}
                        >
                            <ArrowDownTrayIcon className="h-4 w-4" aria-hidden="true" />
                            {t('home.download_resume')}
                        </a>
                    </div>

                    {/* Navigation */}
                    <nav aria-labelledby="footer-nav">
                        <p id="footer-nav" className="mb-3 text-sm font-semibold text-white">
                            {t('footer.nav_title')}
                        </p>
                        <ul className="flex flex-col">
                            {pages.map(({ href, label }) => (
                                <li key={href}>
                                    <Link href={href} className={linkClass}>
                                        {t(label)}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-6">
                            <ColumnTitle>{t('footer.elsewhere_title')}</ColumnTitle>
                            <ul className="flex flex-col">
                                {elsewhere.map(({ href, label }) => (
                                    <li key={href}>
                                        <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                            {t(label)}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </nav>

                    {/* Contact. L'ancre est posée ici et non sur le pied de page
                        entier : sur téléphone, cette colonne vient en dernier, et
                        « Contact » s'arrêtait avant l'adresse mail. */}
                    <div id="contact">
                        <ColumnTitle>{t('footer.contact_title')}</ColumnTitle>
                        <address className="flex flex-col not-italic">
                            <a
                                href="mailto:benjamin@balayre.com"
                                className={`${linkClass} gap-2`}
                            >
                                <EnvelopeIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                                benjamin@balayre.com
                            </a>
                            <a
                                href="tel:+33782347644"
                                className={`${linkClass} gap-2`}
                            >
                                <PhoneIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                                07 82 34 76 44
                            </a>
                            <p className="inline-flex min-h-[44px] items-center gap-2 text-sm text-white/75">
                                <MapPinIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                                {t('footer.location')}
                            </p>
                        </address>

                        <nav aria-label={t('footer.social_aria')} className="mt-5">
                            <ul className="-ml-3 flex flex-wrap items-center">
                                {socials.map(({ href, label, icon: Icon }) => (
                                    <li key={href}>
                                        <a
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={label}
                                            title={label}
                                            className="group grid h-11 w-11 place-items-center"
                                        >
                                            <Icon className="h-[18px] w-[18px] text-white/70 transition-colors duration-200 group-hover:text-white" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </div>

                {/* Bas de page */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
                    <p className="flex flex-wrap items-center gap-x-4 text-sm text-white/65">
                        <span>© {year} Benjamin Balayre</span>
                        <Link href="/mentions-legales" className="inline-flex min-h-[44px] items-center underline decoration-white/30 underline-offset-4 transition-colors duration-200 hover:text-white">
                            {t('legal.link')}
                        </Link>
                    </p>
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-white/65 transition-colors duration-200 hover:text-white"
                    >
                        <ArrowUpIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('footer.back_to_top')}
                    </button>
                </div>
              </Container>
            </div>
        </footer>
    );
};
