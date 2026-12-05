import React from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { NextPage } from 'next/types';
import { motion } from 'framer-motion';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import {
  ArrowDownTrayIcon,
  CalendarDaysIcon,
  RocketLaunchIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';

import portrait from '~~/public/assets/images/pp.jpg';
import AssociativePreview from '~~/src/components/AssociativePreview';
import JourneyDetail from '~~/src/components/JourneyDetail';
import ParallelTimeline from '~~/src/components/ParallelTimeline';
import ProjectCards from '~~/src/components/ProjectCards';
import { Container, Section, SectionHeading, actionClasses, fadeUp, stagger } from '~~/src/components/ui';
import { associations, education, experiences, sideProjects, timelineExperiences } from '~~/src/data/journey';

const Home: NextPage = () => {
  const { t } = useTranslation('common');
  const { locale } = useRouter();

  const cvFile = locale === 'en' ? 'CV_Benjamin_Balayre_EN.pdf' : 'CV_Benjamin_Balayre_FR.pdf';

  // Sommaire de la page : le même découpage sert de fil rouge aux sections.
  const chapters = [
    { index: '01', href: '#parcours', label: t('home.chapter.journey'), icon: <CalendarDaysIcon className="h-4 w-4" aria-hidden="true" /> },
    { index: '02', href: '#projets', label: t('home.chapter.projects'), icon: <RocketLaunchIcon className="h-4 w-4" aria-hidden="true" /> },
    { index: '03', href: '#associatif', label: t('home.chapter.associative'), icon: <UserGroupIcon className="h-4 w-4" aria-hidden="true" /> },
  ];

  return (
    <div className="w-full overflow-x-clip">

      {/* ── Héros ─────────────────────────────────────────────── */}
      <section className="w-full bg-base-100 pb-14 pt-[calc(var(--header-h)+3rem)] sm:pb-20 sm:pt-[calc(var(--header-h)+4.5rem)]">
        <Container>
          <motion.div
            className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16"
            variants={stagger}
            // Le héros est le premier écran : il s'affiche tel quel, sans
            // attendre le JavaScript pour apparaître.
            initial={false}
            animate="visible"
          >
            <div>
              <motion.p
                variants={fadeUp}
                className="mb-5 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-eyebrow text-base-content/50"
              >
                <span aria-hidden="true" className="h-px w-8 bg-accent" />
                {t('footer.location')}
              </motion.p>

              <motion.h1
                variants={fadeUp}
                className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
              >
                {t('home.name')}
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-4 text-lg font-semibold text-primary sm:text-xl"
              >
                {t('home.role')}
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-base leading-relaxed text-base-content/65 sm:text-lg"
              >
                {t('home.welcome')}
              </motion.p>

              <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
                <a href={`/assets/documents/${cvFile}`} download className={actionClasses('solid')}>
                  <ArrowDownTrayIcon className="h-4 w-4" aria-hidden="true" />
                  {t('home.download_resume')}
                </a>
                <a href="#parcours" className={actionClasses('outline')}>
                  {t('home.hero_cta_journey')}
                </a>
              </motion.div>
            </div>

            <motion.div variants={fadeUp} className="order-first flex justify-center lg:order-none lg:justify-end">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rotate-45 rounded-full border border-transparent border-b-accent/40 border-r-accent/40"
                />
                <Image
                  src={portrait}
                  alt={t('home.name')}
                  width={320}
                  height={320}
                  priority
                  placeholder="blur"
                  className="relative w-44 rounded-full object-cover shadow-xl ring-1 ring-base-300 sm:w-56 lg:w-72"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Sommaire */}
          <motion.nav
            aria-label={t('home.summary_aria')}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-base-300 bg-base-300 sm:mt-16 sm:grid-cols-3"
          >
            {chapters.map(({ index, href, label, icon }) => (
              <a
                key={href}
                href={href}
                className="group flex items-center gap-3 bg-base-100 px-5 py-4 transition-colors duration-200 hover:bg-base-200"
              >
                <span className="text-xs font-bold tracking-eyebrow text-accent">{index}</span>
                <span className="text-base-content/40 transition-colors duration-200 group-hover:text-primary">
                  {icon}
                </span>
                <span className="text-sm font-semibold text-base-content/75 transition-colors duration-200 group-hover:text-base-content">
                  {label}
                </span>
              </a>
            ))}
          </motion.nav>
        </Container>
      </section>

      {/* ── 01 · Parcours ─────────────────────────────────────── */}
      <Section id="parcours" tone="mist" size="lg" contained={false}>
        <Container>
          <SectionHeading
            index="01"
            eyebrow={t('home.chapter.journey')}
            icon={<CalendarDaysIcon className="h-4 w-4" />}
            title={t('journey.title')}
            lead={t('journey.subtitle')}
          />
        </Container>

        {/* La frise porte cinq années sur quatre voies : elle demande plus de
            large que la colonne de texte. Même gouttière, colonne plus large,
            pour qu'elle tienne entière au lieu d'être rognée sur tout desktop. */}
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="mt-12 rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm sm:p-6">
            <ParallelTimeline education={education} experiences={experiences} associations={associations} />
          </div>
        </div>

        <Container>
          <JourneyDetail education={education} experiences={timelineExperiences} />
        </Container>
      </Section>

      {/* ── 02 · Mes projets ──────────────────────────────────── */}
      <Section id="projets" tone="paper" size="lg">
          <SectionHeading
            index="02"
            eyebrow={t('home.chapter.projects')}
            icon={<RocketLaunchIcon className="h-4 w-4" />}
            title={t('home.projects_title')}
            lead={t('home.projects_lead')}
          />

          <div className="mt-12">
            <ProjectCards projects={sideProjects} />
          </div>
      </Section>

      {/* ── 03 · Vie associative ──────────────────────────────── */}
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
