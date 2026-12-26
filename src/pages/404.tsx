import type { NextPage } from 'next';
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next/pages';
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations';
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline';

import { Container, actionClasses } from '~~/src/components/ui';

/**
 * Page d'erreur du site, dans la langue de l'adresse demandée : un lien cassé
 * ne mène plus à l'impasse en anglais de Next, mais ramène à l'accueil ou au CV.
 */
const NotFound: NextPage = () => {
  const { t } = useTranslation('common');
  const { locale } = useRouter();
  const cvFile = locale === 'en' ? 'CV_Benjamin_Balayre_EN.pdf' : 'CV_Benjamin_Balayre_FR.pdf';

  return (
    <section className="w-full bg-base-100 pb-24 pt-[calc(var(--header-h)+5rem)] sm:pb-32 sm:pt-[calc(var(--header-h)+7rem)]">
      <Container>
        <p className="text-sm font-medium text-base-content/70">404</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl sm:leading-none">
          {t('notfound.title')}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-base-content/70 sm:text-lg sm:leading-7">
          {t('notfound.lead')}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className={actionClasses('solid')}>
            {t('notfound.home')}
          </Link>
          <a href={`/assets/documents/${cvFile}`} download className={actionClasses('outline')}>
            <ArrowDownTrayIcon className="h-4 w-4" aria-hidden="true" />
            {t('home.download_resume')}
          </a>
        </div>
      </Container>
    </section>
  );
};

export const getStaticProps = async ({ locale }: { locale: string }) => ({
  props: {
    ...(await serverSideTranslations(locale, ['common'])),
  },
});

export default NotFound;
