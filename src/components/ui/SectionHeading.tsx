import React from 'react';
import type { Tone } from './Section';

interface SectionHeadingProps {
  title: string;
  lead?: React.ReactNode;
  tone?: Tone;
  align?: 'left' | 'center';
  className?: string;
}

const ON_INK = { title: 'text-white', lead: 'text-white/75' };
const ON_PAPER = { title: 'text-base-content', lead: 'text-base-content/70' };

/**
 * Titre de section unique du site : un titre et son chapô. Ni numéro, ni
 * surtitre en capitales, ni icône : le titre dit déjà de quoi parle la
 * section, et ces ornements répétés sur chaque bloc faisaient « gabarit ».
 */
export const SectionHeading = ({
  title,
  lead,
  tone = 'paper',
  align = 'left',
  className = '',
}: SectionHeadingProps) => {
  const c = tone === 'ink' ? ON_INK : ON_PAPER;
  const centered = align === 'center';

  return (
    <header className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <h2 className={`text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem] ${c.title}`}>
        {title}
      </h2>

      {lead && (
        <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg sm:leading-7 ${c.lead}`}>{lead}</p>
      )}
    </header>
  );
};

export default SectionHeading;
