import React from 'react';
import Image from 'next/image';
import { useTranslation } from 'next-i18next/pages';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';

import type { JourneyItem } from '~~/src/data/journey';

/**
 * Le logo de chaque projet, détouré au plus près et exporté à 96 px de haut,
 * soit trois fois sa hauteur d'affichage. Les dimensions sont déclarées ici
 * parce qu'elles varient d'un logo à l'autre : la carte cale la hauteur et
 * laisse la largeur suivre, sans déformer aucune marque.
 */
export const PROJECT_LOGOS: Record<string, { src: string; width: number; height: number }> = {
  seed4soft: { src: '/assets/images/projects/seed4soft.png', width: 487, height: 96 },
  relive: { src: '/assets/images/projects/relive.png', width: 96, height: 96 },
  benevolence: { src: '/assets/images/projects/benevolence.png', width: 124, height: 96 },
};

/** `https://benevolence.fr` → `benevolence.fr` */
const hostOf = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

/**
 * Les projets menés en indépendant, en liste : à gauche ce qui les situe
 * (marque, nature, période), à droite ce qu'ils sont. Une rangée par projet
 * plutôt que trois cartes identiques. Ils lisent la même source que la frise :
 * ajouter une entrée dans `experiences.json` avec `track: "projects"` la fait
 * apparaître aux deux endroits.
 */
const ProjectCards = ({ projects }: { projects: JourneyItem[] }) => {
  const { t } = useTranslation('common');

  return (
    <ul className="border-t border-base-300">
      {projects.map((project) => {
        const logo = PROJECT_LOGOS[project.id];
        return (
          <li
            key={project.id}
            className="grid gap-5 border-b border-base-300 py-9 sm:grid-cols-[12rem_1fr] sm:gap-12"
          >
            <div>
              {logo && (
                <Image
                  src={logo.src}
                  alt=""
                  width={logo.width}
                  height={logo.height}
                  quality={90}
                  className="h-7 w-auto"
                />
              )}
              <p className="mt-4 text-sm font-medium text-base-content/80">
                {t(`experiences.${project.id}.kind`)}
              </p>
              <p className="mt-0.5 text-sm text-base-content/65">
                {t(`experiences.${project.id}.period`)}
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">
                {t(`experiences.${project.id}.short`)}
              </h3>
              <p className="mt-3 max-w-xl leading-relaxed text-base-content/70">
                {t(`experiences.${project.id}.card`)}
              </p>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors duration-200 hover:decoration-primary"
                >
                  {hostOf(project.url)}
                  <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default ProjectCards;
