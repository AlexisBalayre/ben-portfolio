import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'next-i18next';

import associativePhoto from '~~/public/assets/images/portfolio/asso2.jpg';
import { Section, SectionHeading, actionClasses } from '~~/src/components/ui';
import type { JourneyItem } from '~~/src/data/journey';

/**
 * Aperçu du parcours associatif sur l'accueil. Les trois engagements sont
 * nommés ici ; le détail vit sur sa page.
 */
const AssociativePreview = ({ associations }: { associations: JourneyItem[] }) => {
  const { t } = useTranslation('common');

  return (
    <Section id="associatif" tone="mist" size="lg" reveal={false}>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHeading
            title={t('home.associative_preview_title')}
            lead={t('home.associative_preview_desc')}
          />

          <ul className="mt-10 border-y border-base-300 *:not-first:border-t *:not-first:border-base-300">
            {associations.map((asso) => (
              <li key={asso.id} className="flex items-center gap-4 py-4">
                <Image
                  src={`/assets/images/${asso.logo}`}
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{t(`associative.${asso.id}.short`)}</p>
                  <p className="text-sm text-base-content/65">{t(`associative.${asso.id}.role`)}</p>
                </div>
                <span className="shrink-0 text-sm text-base-content/65">
                  {t(`associative.${asso.id}.period`)}
                </span>
              </li>
            ))}
          </ul>

          <Link href="/associativeCareer" scroll={false} className={actionClasses('solid', 'light', 'md', 'mt-10')}>
            {t('home.associative_preview_button')}
          </Link>
        </div>

        <div className="relative aspect-4/5 w-full overflow-hidden rounded-md sm:aspect-16/10 lg:aspect-4/5">
          <Image
            src={associativePhoto}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
      </div>
    </Section>
  );
};

export default AssociativePreview;
