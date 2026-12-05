import type { NextPage } from 'next';
import React from 'react';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';

import heroImage from '~~/public/assets/images/portfolio/IL.jpg';
import {
  PageHero,
  Section,
  SectionHeading,
  actionClasses,
} from '~~/src/components/ui';

const PRESTA_URL = 'https://studio.benevolence.fr';

/**
 * Les trois familles de prestations, décrites ici en une ligne chacune. Le
 * detail (offres, tarifs, realisations) vit sur le site de prestations : cette
 * page pose le contexte et ouvre la porte, elle ne le duplique pas.
 */
const OFFERS = ['event', 'brand', 'portrait'];

const Prestation: NextPage = () => {
  const { t } = useTranslation('common');

  return (
    <div className="w-full overflow-x-clip">
      <PageHero
        image={heroImage}
        title={t('prestation.title')}
        lead={t('prestation.lead')}
      >
        <a
          href={PRESTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={actionClasses('solid', 'dark')}
        >
          {t('prestation.cta')}
          <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
        </a>
      </PageHero>

      {/* ── Ce que je fais ─────────────────────────────────── */}
      <Section id="prestations" tone="paper" size="lg">
        <SectionHeading
          title={t('prestation.offers_title')}
          lead={t('prestation.offers_lead')}
        />

        <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {OFFERS.map((id) => (
            <article key={id} className="border-t border-base-content/20 pt-6">
              <h3 className="text-xl font-semibold tracking-[-0.015em]">{t(`prestation.offers.${id}.title`)}</h3>
              <p className="mt-3 leading-relaxed text-base-content/70">
                {t(`prestation.offers.${id}.desc`)}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* ── Le site de prestations ─────────────────────────── */}
      <Section id="devis" tone="ink" size="lg">
        <SectionHeading
          title={t('prestation.cta_title')}
          lead={t('prestation.cta_lead')}
          tone="ink"
        />

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={PRESTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={actionClasses('solid', 'dark')}
          >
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
