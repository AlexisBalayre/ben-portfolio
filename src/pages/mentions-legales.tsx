import type { NextPage } from 'next';
import React from 'react';
import { useTranslation } from 'next-i18next/pages';
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations';

import { Container } from '~~/src/components/ui';

const BLOCKS = ['editor', 'host', 'data', 'studio'];

/**
 * Mentions légales du site personnel. Courtes, et vraies : le site ne dépose
 * aucun cookie et n'a ni mesure d'audience ni formulaire. Si l'un des trois
 * arrive, ce texte change dans le même commit.
 */
const MentionsLegales: NextPage = () => {
  const { t } = useTranslation('common');

  return (
    <section className="w-full bg-base-100 pb-24 pt-[calc(var(--header-h)+4rem)] sm:pb-32 sm:pt-[calc(var(--header-h)+6rem)]">
      <Container>
        <h1 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{t('legal.title')}</h1>
        <div className="mt-12 max-w-2xl space-y-10">
          {BLOCKS.map((id) => (
            <section key={id}>
              <h2 className="text-xl font-semibold">{t(`legal.${id}_title`)}</h2>
              <p className="mt-3 leading-relaxed text-base-content/75">{t(`legal.${id}`)}</p>
            </section>
          ))}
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

export default MentionsLegales;
