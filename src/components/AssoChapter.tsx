import React, { Fragment } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { useTranslation } from 'next-i18next/pages';

import { InstagramLogo } from '~~/public/assets/svg/InstagramLogo';
import { YouTubeLogo } from '~~/public/assets/svg/YouTubeLogo';
import { Section, SectionHeading, type Tone } from '~~/src/components/ui';

/** Les descriptions du fichier de traduction portent des <br /> littéraux. */
const renderHtmlText = (text: string) =>
  text.split(/<br\s*\/?>/gi).map((part, i, all) => (
    <Fragment key={i}>
      {part}
      {i < all.length - 1 && <br />}
    </Fragment>
  ));

type MediaShape = 'logo' | 'wide' | 'portrait';

// La largeur fait partie de la forme : le conteneur ne pose pas de `w-full`,
// qui entrerait en conflit avec ces classes dans le même groupe d'utilitaires.
const SHAPE: Record<MediaShape, string> = {
  logo: 'mx-auto aspect-square w-40 rounded-full sm:w-52 md:w-60',
  wide: 'aspect-3/2 w-full rounded-md',
  portrait: 'mx-auto aspect-2/3 w-full max-w-68 rounded-md',
};

export interface AssoMedia {
  /** Import statique : dimensions, URL hachée et flou de chargement viennent du build. */
  src: StaticImageData;
  /** Clé de traduction. Absente pour un logo : le titre du chapitre le nomme déjà. */
  altKey?: string;
  shape: MediaShape;
}

export interface AssoRole {
  year: string;
  labelKey: string;
}

export interface AssoBlock {
  titleKey: string;
  descKey: string;
  media?: AssoMedia[];
  roles?: AssoRole[];
}

export interface AssoChapterProps {
  id: string;
  tone: Tone;
  titleKey: string;
  eyebrowKey: string;
  leadKey: string;
  blocks: AssoBlock[];
  links: { href: string; kind: 'instagram' | 'youtube' }[];
}

const LOGOS = { instagram: InstagramLogo, youtube: YouTubeLogo };

const Media = ({ media }: { media: AssoMedia[] }) => {
  const { t } = useTranslation('common');
  return (
  <div className={media.length > 1 ? 'grid gap-4 sm:grid-cols-2 md:grid-cols-1' : ''}>
    {media.map((m) => (
      <div key={m.src.src} className={`relative overflow-hidden ${SHAPE[m.shape]}`}>
        <Image
          src={m.src}
          alt={m.altKey ? t(m.altKey) : ''}
          fill
          sizes="(max-width: 768px) 80vw, 40vw"
          // Le flou n'a de sens que sur une photo : sur un logo détouré, il salit le fond.
          placeholder={m.shape === 'logo' ? 'empty' : 'blur'}
          className="object-cover"
        />
      </div>
    ))}
  </div>
  );
};

const Roles = ({ roles }: { roles: AssoRole[] }) => {
  const { t } = useTranslation('common');
  return (
    <ol className="mt-8 space-y-5 border-l-2 border-primary/15 pl-6">
      {roles.map((role) => (
        <li key={role.year} className="relative">
          <span
            aria-hidden="true"
            className="absolute left-[-1.9rem] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-base-100"
          />
          <p className="text-sm font-medium text-accent">{role.year}</p>
          <p className="mt-1 font-semibold">{t(role.labelKey)}</p>
        </li>
      ))}
    </ol>
  );
};

/**
 * Un engagement associatif. Les trois associations partagent cette forme :
 * même en-tête, mêmes blocs texte et image alternés, mêmes liens.
 */
const AssoChapter = ({
  id,
  tone,
  titleKey,
  leadKey,
  blocks,
  links,
}: AssoChapterProps) => {
  const { t } = useTranslation('common');
  const name = t(titleKey);

  return (
    <Section id={id} tone={tone} size="lg" reveal={false}>
      <SectionHeading title={name} lead={t(leadKey)} />

      <div className="mt-14 space-y-16 md:space-y-20">
        {blocks.map((block, i) => (
          <div key={block.titleKey} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <div className={i % 2 === 1 ? 'md:order-last' : ''}>
              <h3 className="text-xl font-bold sm:text-2xl">{t(block.titleKey)}</h3>
              <p className="mt-4 leading-relaxed text-base-content/70">
                {renderHtmlText(t(block.descKey))}
              </p>
              {block.roles && <Roles roles={block.roles} />}
            </div>

            {block.media && <Media media={block.media} />}
          </div>
        ))}
      </div>

      <div className="mt-14 flex gap-1">
        {links.map(({ href, kind }) => {
          const Logo = LOGOS[kind];
          return (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('associative.on_network', { name, network: kind === 'instagram' ? 'Instagram' : 'YouTube' })}
              className="grid h-11 w-11 place-items-center text-base-content/60 transition-colors duration-200 hover:text-primary"
            >
              <Logo className="h-5 w-5" />
            </a>
          );
        })}
      </div>
    </Section>
  );
};

export default AssoChapter;
