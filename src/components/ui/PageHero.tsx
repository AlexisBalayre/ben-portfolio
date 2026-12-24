import React from 'react';
import Image, { type StaticImageData } from 'next/image';
import { motion } from 'framer-motion';
import { EASE } from './motion';

/**
 * Titre animé mot à mot. Les mots sont séparés par de **vrais espaces**, pas
 * par des marges : le titre s'extrait correctement du HTML, sans quoi il se
 * lit « ParcoursAssociatif ». C'est ce qui permet de n'écrire le titre qu'une
 * fois. Il était auparavant rendu deux fois, une version lisible doublée d'une
 * version animée masquée, et les moteurs qui n'exécutent pas de JavaScript,
 * dont la plupart des robots d'IA, lisaient le tout collé et en double.
 */
const SplitText = ({ text }: { text: string }) => {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <React.Fragment key={i}>
          <span className="inline-block overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 + i * 0.08 }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </>
  );
};

interface PageHeroProps {
  /** Import statique : URL hachée, cache long et flou de chargement générés au build. */
  image: StaticImageData;
  title: string;
  lead: string;
  children?: React.ReactNode;
}

/**
 * Héros de page intérieure : la photo plein cadre, le titre posé en bas à
 * gauche comme une légende, le chapô, puis une action facultative. Le titre
 * qui se dévoile mot à mot est le seul mouvement de la page.
 */
export const PageHero = ({ image, title, lead, children }: PageHeroProps) => (
  <section className="relative flex min-h-[78svh] items-end overflow-hidden">
    <Image
      src={image}
      alt=""
      fill
      sizes="100vw"
      quality={85}
      priority
      placeholder="blur"
      style={{ objectFit: 'cover' }}
    />
    {/* Voile plus dense en bas, là où se pose le texte : la photo reste lisible en haut. */}
    <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t/srgb from-secondary/90 via-secondary/50 to-secondary/10" />

    <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-14 pt-[calc(var(--header-h)+5rem)] sm:px-8 sm:pb-20">
      <h1 className="max-w-3xl text-5xl font-bold leading-[0.95] tracking-[-0.035em] text-white sm:text-6xl sm:leading-none lg:text-[5.5rem]">
        <SplitText text={title} />
      </h1>

      <motion.p
        className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg sm:leading-7"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
      >
        {lead}
      </motion.p>

      {children && (
        <motion.div
          className="mt-10 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
        >
          {children}
        </motion.div>
      )}
    </div>
  </section>
);

export default PageHero;
