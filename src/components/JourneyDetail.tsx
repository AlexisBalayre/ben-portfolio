import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'next-i18next/pages';
import { motion } from 'framer-motion';
import { AcademicCapIcon, BriefcaseIcon } from '@heroicons/react/24/outline';

import Timeline, { TimelineEntry } from '~~/src/components/Timeline';

type TrackId = 'education' | 'experience';

interface JourneyDetailProps {
  education: TimelineEntry[];
  experiences: TimelineEntry[];
}

/**
 * Détail du parcours. La frise donne la vue d'ensemble ; ce bloc donne le
 * détail, formation et expérience sur le même emplacement plutôt qu'en deux
 * sections successives qui racontaient deux fois la même chronologie.
 */
const JourneyDetail = ({ education, experiences }: JourneyDetailProps) => {
  const { t } = useTranslation('common');
  const [track, setTrack] = useState<TrackId>('experience');
  // Le panneau n'apparaît en fondu qu'après un choix, jamais à l'arrivée.
  const [hasSwitched, setHasSwitched] = useState(false);
  const tabRefs = useRef<Partial<Record<TrackId, HTMLButtonElement | null>>>({});

  // L'expérience d'abord : c'est ce qu'un recruteur ou un client vient lire.
  const tracks = [
    {
      id: 'experience' as const,
      label: t('home.experience_title'),
      lead: t('home.experience_desc'),
      icon: <BriefcaseIcon className="h-4 w-4" aria-hidden="true" />,
      items: experiences,
      prefix: 'experiences',
    },
    {
      id: 'education' as const,
      label: t('home.education_title'),
      lead: t('home.education_desc'),
      icon: <AcademicCapIcon className="h-4 w-4" aria-hidden="true" />,
      items: education,
      prefix: 'formation',
    },
  ];

  // Les ancres historiques #education et #experience continuent de fonctionner :
  // elles sélectionnent l'onglet correspondant au lieu de viser une section morte.
  const syncFromHash = useCallback(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'education' || hash === 'experience') setTrack(hash);
  }, []);

  useEffect(() => {
    // Lecture de l'ancre après le montage, voulue : le rendu statique ne connaît
    // pas l'ancre, la lire plus tôt ferait diverger l'hydratation. La règle
    // arrive avec eslint-config-next 16 ; à reprendre avec useSyncExternalStore.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [syncFromHash]);

  const select = (id: TrackId) => {
    if (id === track) return;
    setTrack(id);
    setHasSwitched(true);
  };

  // Un groupe d'onglets se parcourt aux flèches : la touche Tab n'y fait qu'un
  // arrêt, sur l'onglet ouvert.
  const onTabKeyDown = (event: React.KeyboardEvent) => {
    const last = tracks.length - 1;
    const current = tracks.findIndex((x) => x.id === track);
    const target = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(tracks[target].id);
    tabRefs.current[tracks[target].id]?.focus();
  };

  return (
    <div className="mt-14">
      <div
        role="tablist"
        aria-label={t('journey.tabs_aria')}
        className="inline-flex rounded-full border border-base-300 bg-base-100 p-1"
      >
        {tracks.map(({ id, label, icon }) => {
          const isActive = id === track;
          return (
            <button
              key={id}
              ref={(node) => {
                tabRefs.current[id] = node;
              }}
              type="button"
              role="tab"
              id={`journey-tab-${id}`}
              aria-selected={isActive}
              aria-controls={`journey-panel-${id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(id)}
              onKeyDown={onTabKeyDown}
              className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors duration-200 sm:px-5 ${
                isActive ? 'text-white' : 'text-base-content/70 hover:text-base-content'
              }`}
            >
              {isActive && (
                <motion.span
                  aria-hidden="true"
                  layoutId="journey-tab-pill"
                  className="absolute inset-0 z-0 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{icon}</span>
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Cibles des ancres historiques : la marge laisse voir les onglets. */}
      <span id="education" className="block scroll-mt-20" />
      <span id="experience" className="block scroll-mt-20" />

      {/* Les deux panneaux sont dans la page servie, l'inactif seulement masqué :
          un moteur qui ne clique pas lit aussi la formation. */}
      {tracks.map(({ id, lead, items, prefix }) => (
        <div
          key={id}
          id={`journey-panel-${id}`}
          role="tabpanel"
          aria-labelledby={`journey-tab-${id}`}
          hidden={id !== track}
          className={hasSwitched ? 'animate-fade-in-down' : undefined}
        >
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-base-content/65">{lead}</p>
          <Timeline items={items} translationPrefix={prefix} />
        </div>
      ))}
    </div>
  );
};

export default JourneyDetail;
