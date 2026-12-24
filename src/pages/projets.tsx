import type { NextPage } from 'next';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';

import { Container, Section } from '~~/src/components/ui';
import { PROJECT_LOGOS } from '~~/src/components/ProjectCards';
import { sideProjects } from '~~/src/data/journey';

/** `https://benevolence.fr` → `benevolence.fr` */
const hostOf = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

/**
 * Les projets menés en indépendant, chacun en détail : ce qu'il est, ce que
 * j'y ai fait, avec quoi. La liste est celle de l'accueil (`track:
 * "projects"` dans `experiences.json`) : une entrée ajoutée là apparaît sur
 * les deux pages et dans la frise. La pile technique vit dans le JSON, parce
 * que les noms d'outils ne se traduisent pas.
 */
const Projets: NextPage = () => {
  const { t } = useTranslation('common');

  return (
    <div className="w-full overflow-x-clip">
      <section className="bg-base-100 pb-10 pt-32 sm:pb-14 sm:pt-40">
        <Container>
          <h1 className="text-5xl font-semibold tracking-[-0.035em] text-base-content sm:text-6xl lg:text-[5.5rem] lg:leading-[1.02]">
            {t('projets.title')}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-base-content/70 sm:text-xl sm:leading-7">
            {t('projets.lead')}
          </p>
        </Container>
      </section>

      <Section tone="paper" size="sm" className="pt-0!">
        <div className="border-t border-base-300">
          {sideProjects.map((project) => {
            const logo = PROJECT_LOGOS[project.id];
            return (
              <article
                key={project.id}
                id={project.id}
                className="grid scroll-mt-24 gap-6 border-b border-base-300 py-12 sm:grid-cols-[12rem_1fr] sm:gap-12 sm:py-16"
              >
                <div>
                  {logo && (
                    <Image
                      src={logo.src}
                      alt=""
                      width={logo.width}
                      height={logo.height}
                      quality={90}
                      className="h-8 w-auto"
                    />
                  )}
                  <p className="mt-4 text-sm font-medium text-base-content/80">
                    {t(`experiences.${project.id}.kind`)}
                  </p>
                  <p className="mt-0.5 text-sm text-base-content/65">{t(`experiences.${project.id}.period`)}</p>
                </div>

                <div>
                  <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                    {t(`experiences.${project.id}.short`)}
                  </h2>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-base-content/75">
                    {t(`experiences.${project.id}.description`)}
                  </p>

                  {project.stack && project.stack.length > 0 && (
                    <p className="mt-6 max-w-2xl text-sm leading-relaxed text-base-content/70">
                      <span className="font-semibold text-base-content/80">{t('projets.stack')}</span>{' '}
                      {project.stack.join(', ')}
                    </p>
                  )}

                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors duration-200 hover:decoration-primary"
                    >
                      {hostOf(project.url)}
                      <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-12 max-w-2xl leading-relaxed text-base-content/70">
          {t('projets.photo_note')}{' '}
          <Link
            href="/benevolence"
            className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
          >
            {t('projets.photo_link')}
          </Link>
        </p>
      </Section>
    </div>
  );
};

export const getStaticProps = async ({ locale }: { locale: string }) => ({
  props: {
    ...(await serverSideTranslations(locale, ['common'])),
  },
});

export default Projets;
