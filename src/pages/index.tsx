import React from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from 'next/link';
import { NextPage } from 'next/types';
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations';
import { useTranslation } from 'next-i18next/pages';
import { ArrowDownTrayIcon, ArrowRightIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline';

import portrait from '~~/public/assets/images/pp.jpg';
import AssociativePreview from '~~/src/components/AssociativePreview';
import JourneyDetail from '~~/src/components/JourneyDetail';
import ParallelTimeline from '~~/src/components/ParallelTimeline';
import ProjectCards from '~~/src/components/ProjectCards';
import { Container, Section, SectionHeading, actionClasses } from '~~/src/components/ui';
import { associations, education, experiences, sideProjects, timelineExperiences } from '~~/src/data/journey';

const linkClass =
  'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors duration-200 hover:decoration-primary';

const Home: NextPage = () => {
  const { t } = useTranslation('common');
  const { locale } = useRouter();

  const cvFile = locale === 'en' ? 'CV_Benjamin_Balayre_EN.pdf' : 'CV_Benjamin_Balayre_FR.pdf';

  return (
    <div className="w-full overflow-x-clip">

      {/* ── Héros ─────────────────────────────────────────────
          Le nom porte la page : grand, serré, sans ornement. Le portrait est
          un tirage en hauteur, pas un avatar rond. Rien ne s'anime à
          l'arrivée : le premier écran est lisible avant le JavaScript. */}
      <section className="w-full bg-base-100 pb-16 pt-[calc(var(--header-h)+3rem)] sm:pb-24 sm:pt-[calc(var(--header-h)+5rem)]">
        <Container>
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_19rem] lg:gap-16">
            <div>
              <h1 className="text-5xl font-bold leading-[0.95] tracking-[-0.035em] sm:text-6xl sm:leading-none lg:text-[5.5rem]">
                {t('home.name')}
              </h1>

              <p className="mt-6 text-xl font-light leading-snug text-base-content/80 sm:text-2xl sm:leading-8">
                {t('home.role')}
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-base-content/70 sm:text-lg sm:leading-7">
                {t('home.welcome')}
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <a href={`/assets/documents/${cvFile}`} download className={actionClasses('solid')}>
                  <ArrowDownTrayIcon className="h-4 w-4" aria-hidden="true" />
                  {t('home.download_resume')}
                </a>
                <a href="#parcours" className={actionClasses('outline')}>
                  {t('home.hero_cta_journey')}
                </a>
              </div>

              {/* Écrire et vérifier le profil, sans descendre au pied de page. */}
              <div className="mt-4 flex flex-wrap gap-x-6">
                <a href="mailto:benjamin@balayre.com" className={linkClass}>
                  {t('home.write_me')}
                </a>
                <a
                  href="https://www.linkedin.com/in/Benjamin-balayre"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  LinkedIn
                  <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="order-first lg:order-0">
              <Image
                src={portrait}
                alt={t('home.name')}
                width={480}
                height={600}
                sizes="(min-width: 1024px) 19rem, (min-width: 640px) 14rem, 10rem"
                priority
                placeholder="blur"
                className="aspect-4/5 w-40 rounded-md object-cover sm:w-56 lg:w-full"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ── Parcours ─────────────────────────────────────── */}
      <Section id="parcours" tone="mist" size="lg" contained={false}>
        <Container>
          <SectionHeading
            title={t('journey.title')}
            lead={t('journey.subtitle')}
          />
        </Container>

        {/* La frise porte cinq années sur quatre voies : elle demande plus de
            large que la colonne de texte. Même gouttière, colonne plus large,
            pour qu'elle tienne entière au lieu d'être rognée sur tout desktop. */}
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="mt-12 rounded-lg border border-base-300 bg-base-100 p-4 sm:p-6">
            <ParallelTimeline education={education} experiences={experiences} associations={associations} />
          </div>
        </div>

        <Container>
          <JourneyDetail education={education} experiences={timelineExperiences} />
        </Container>
      </Section>

      {/* ── Mes projets ──────────────────────────────────── */}
      <Section id="projets" tone="paper" size="lg">
          <SectionHeading
            title={t('home.projects_title')}
            lead={t('home.projects_lead')}
          />

          <div className="mt-12">
            <ProjectCards projects={sideProjects} />
          </div>

          <Link href="/projets" className={`mt-10 ${actionClasses('outline')}`}>
            {t('home.projects_more')}
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
      </Section>

      {/* ── Vie associative ──────────────────────────────── */}
      <AssociativePreview associations={associations} />

    </div>
  );
};

export const getStaticProps = async ({ locale }: { locale: string }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
};

export default Home;
