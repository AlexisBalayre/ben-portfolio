import type { NextPage } from 'next';
import React from 'react';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';

import heroImage from '~~/public/assets/images/portfolio/IL.jpg';
import { PageHero, Section, SectionHeading, actionClasses } from '~~/src/components/ui';

const STUDIO_URL = 'https://studio.benevolence.fr';

/**
 * Les deux métiers du studio, dans l'ordre où le studio les présente
 * (`metiers.json` de Benevolence-presta). Le détail (offres, tarifs,
 * réalisations) vit sur studio.benevolence.fr : cette page présente le
 * studio et ouvre la porte, elle ne le duplique pas.
 */
const METIERS = ['mariage', 'entreprises'];

/**
 * La famille Benevolence : le studio, la boutique qui partage son nom, et
 * l'application où les mariés du studio retrouvent leurs photos.
 */
const FAMILLE = [
  { id: 'studio', name: 'Benevolence Studio', url: STUDIO_URL },
  { id: 'gallery', name: 'Benevolence Gallery', url: 'https://benevolence.fr' },
  { id: 'relive', name: 'ReLive', url: 'https://app.relive.gallery' },
];

/** `https://benevolence.fr` → `benevolence.fr` */
const hostOf = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

const Prestation: NextPage = () => {
  const { t } = useTranslation('common');

  return (
    <div className="w-full overflow-x-clip">
      <PageHero image={heroImage} title={t('prestation.title')} lead={t('prestation.lead')}>
        <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className={actionClasses('solid', 'dark')}>
          {t('prestation.cta')}
          <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
        </a>
      </PageHero>

      {/* ── Les deux métiers ──────────────────────────────────── */}
      <Section id="metiers" tone="paper" size="lg">
        <SectionHeading title={t('prestation.metiers_title')} lead={t('prestation.metiers_lead')} />

        <div className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-12">
          {METIERS.map((id) => (
            <article key={id} className="border-t border-base-content/20 pt-6">
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">{t(`prestation.metiers.${id}.title`)}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-base-content/70">
                {t(`prestation.metiers.${id}.desc`)}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* ── La famille Benevolence ────────────────────────────── */}
      <Section id="famille" tone="mist" size="lg">
        <SectionHeading title={t('prestation.famille_title')} lead={t('prestation.famille_lead')} />

        <ul className="mt-12 border-t border-base-300">
          {FAMILLE.map(({ id, name, url }) => (
            <li
              key={id}
              className="grid gap-2 border-b border-base-300 py-6 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline sm:gap-8"
            >
              <p className="text-lg font-semibold">{name}</p>
              <p className="leading-relaxed text-base-content/70">{t(`prestation.famille.${id}`)}</p>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors duration-200 hover:decoration-primary"
              >
                {hostOf(url)}
                <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Le site du studio ─────────────────────────────────── */}
      <Section id="devis" tone="paper" size="lg">
        <SectionHeading title={t('prestation.cta_title')} lead={t('prestation.cta_lead')} />

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className={actionClasses('solid')}>
            {t('prestation.cta')}
            <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Section>
    </div>
  );
};

export const getStaticProps = async ({ locale }: { locale: string }) => ({
  props: {
    ...(await serverSideTranslations(locale, ['common'])),
  },
});

export default Prestation;
