import type { NextPage } from 'next';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'next-i18next/pages';
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';

import heroImage from '~~/public/assets/images/portfolio/Indonesie/image1.jpg';
import iceland from '~~/public/assets/images/portfolio/Iceland/image1.jpg';
import norway from '~~/public/assets/images/portfolio/Norway/image1.jpg';
import japan from '~~/public/assets/images/portfolio/Japon/image1.jpg';
import { PageHero, Section, SectionHeading, actionClasses } from '~~/src/components/ui';

const STUDIO_URL = 'https://studio.benevolence.fr';
const GALLERY_URL = 'https://benevolence.fr';

/**
 * Les deux métiers du studio, dans l'ordre où le studio les présente
 * (`metiers.json` de Benevolence-presta). Le détail (offres, tarifs,
 * réalisations) vit sur studio.benevolence.fr : cette page présente et
 * ouvre la porte, elle ne duplique pas.
 */
const METIERS = ['mariage', 'entreprises'];

/**
 * Trois images de voyage, prises parmi les destinations de la boutique.
 * Ce sont des photos de Benjamin, pas des visuels de produit : la boutique
 * garde ses fiches, ses prix et ses supports.
 */
const VOYAGES = [
  { id: 'iceland', src: iceland },
  { id: 'norway', src: norway },
  { id: 'japan', src: japan },
];

const linkClass =
  'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors duration-200 hover:decoration-primary';

/**
 * Benevolence, le nom de photographe de Benjamin, et ses deux activités :
 * le studio (les prestations) et la galerie (les tirages). ReLive n'y est
 * qu'un renvoi : c'est un produit, il vit sur la page Projets.
 */
const Benevolence: NextPage = () => {
  const { t } = useTranslation('common');

  return (
    <div className="w-full overflow-x-clip">
      <PageHero image={heroImage} title={t('benevolence.title')} lead={t('benevolence.lead')}>
        <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className={actionClasses('solid', 'dark')}>
          {t('benevolence.cta_studio')}
          <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
        </a>
        <a href={GALLERY_URL} target="_blank" rel="noopener noreferrer" className={actionClasses('outline', 'dark')}>
          {t('benevolence.cta_gallery')}
          <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
        </a>
      </PageHero>

      {/* ── Le studio ─────────────────────────────────────────── */}
      <Section id="studio" tone="paper" size="lg">
        <SectionHeading title={t('benevolence.studio_title')} lead={t('benevolence.studio_lead')} />

        <div className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-12">
          {METIERS.map((id) => (
            <article key={id} className="border-t border-base-content/20 pt-6">
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">{t(`benevolence.metiers.${id}.title`)}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-base-content/70">
                {t(`benevolence.metiers.${id}.desc`)}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-12 max-w-2xl leading-relaxed text-base-content/70">
          {t('benevolence.relive_note')}{' '}
          <Link href="/projets#relive" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
            {t('benevolence.relive_link')}
          </Link>
        </p>

        <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className={`mt-4 ${linkClass}`}>
          studio.benevolence.fr
          <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </Section>

      {/* ── La galerie ────────────────────────────────────────── */}
      <Section id="gallery" tone="mist" size="lg">
        <SectionHeading title={t('benevolence.gallery_title')} lead={t('benevolence.gallery_lead')} />

        <ul className="mt-14 grid gap-6 sm:grid-cols-3">
          {VOYAGES.map(({ id, src }) => (
            <li key={id}>
              <figure>
                <div className="relative aspect-4/5 overflow-hidden rounded-md bg-base-300">
                  <Image
                    src={src}
                    alt={t(`benevolence.voyages.${id}.alt`)}
                    fill
                    sizes="(min-width: 640px) 30vw, 100vw"
                    quality={85}
                    placeholder="blur"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-base-content/70">
                  {t(`benevolence.voyages.${id}.place`)}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-2xl leading-relaxed text-base-content/70">{t('benevolence.gallery_detail')}</p>

        <a href={GALLERY_URL} target="_blank" rel="noopener noreferrer" className={`mt-4 ${linkClass}`}>
          benevolence.fr
          <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </Section>

      {/* ── Les deux portes ───────────────────────────────────── */}
      <Section id="devis" tone="paper" size="lg">
        <SectionHeading title={t('benevolence.cta_title')} lead={t('benevolence.cta_lead')} />

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className={actionClasses('solid')}>
            {t('benevolence.cta_studio')}
            <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href={GALLERY_URL} target="_blank" rel="noopener noreferrer" className={actionClasses('outline')}>
            {t('benevolence.cta_gallery')}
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

export default Benevolence;
