import type { NextPage } from 'next';
import React from 'react';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import { Container } from '~~/src/components/ui';

const BLOCKS = ['what', 'reads', 'local', 'shared', 'google', 'revoke', 'contact'];

/**
 * Le Hub, et ses règles de confidentialité. Le Hub est un outil personnel qui
 * tourne sur le Mac de Benjamin ; Google exige, pour qu'une application lise
 * Gmail hors du mode Test, une page d'accueil et des règles de confidentialité
 * publiques. Cette page tient les deux rôles, et rien d'autre : elle n'est ni
 * dans la navigation ni dans le sitemap. Si le Hub se met à lire autre chose,
 * ou à le transmettre, ce texte change avant.
 */
const Hub: NextPage = () => {
  const { t } = useTranslation('common');

  return (
    <section className="w-full bg-base-100 pb-24 pt-[calc(var(--header-h)+4rem)] sm:pb-32 sm:pt-[calc(var(--header-h)+6rem)]">
      <Container>
        <h1 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{t('hub.title')}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-base-content/75">{t('hub.lead')}</p>
        <div className="mt-12 max-w-2xl space-y-10">
          {BLOCKS.map((id) => (
            <section key={id}>
              <h2 className="text-xl font-semibold">{t(`hub.${id}_title`)}</h2>
              <p className="mt-3 leading-relaxed text-base-content/75">{t(`hub.${id}`)}</p>
            </section>
          ))}
        </div>
        <p className="mt-12 text-sm text-base-content/65">{t('hub.updated')}</p>
      </Container>
    </section>
  );
};

export const getStaticProps = async ({ locale }: { locale: string }) => ({
  props: {
    ...(await serverSideTranslations(locale, ['common'])),
  },
});

export default Hub;
