import React, { Fragment } from 'react';
import Image from 'next/image';
import { useTranslation } from 'next-i18next/pages';
import { ChevronDownIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

interface ExchangeEntry {
    id: string;
    logo: string;
    period: string;
    flag?: string;
}

export interface TimelineEntry {
    id: string;
    logo: string;
    period: string;
    /** Semestres d'échange effectués *pendant* ce cursus, affichés en sous-branche. */
    exchanges?: ExchangeEntry[];
}

interface TimelineItemProps {
    item: TimelineEntry;
    index: number;
    translationPrefix: string;
}

const renderHtmlText = (text: string) => {
    const parts = text.split(/<br\s*\/?>/gi);
    return parts.map((part, i) => (
        <Fragment key={i}>
            {part}
            {i < parts.length - 1 && <br />}
        </Fragment>
    ));
};

const TimelineItem = ({ item, index, translationPrefix }: TimelineItemProps) => {
    const { t } = useTranslation('common');
    const exchanges = item.exchanges ?? [];

    return (
        <li className="relative">
            {/* Pastille posée sur le rail : `left-0` vise le rail et la translation
                de moitié l'y centre. */}
            <span className="absolute left-0 z-10 -translate-x-1/2">
                <span className="flex h-10 w-10 items-center justify-center rounded-full sm:h-12 sm:w-12">
                    <Image
                        className="h-full w-full rounded-full object-cover ring-4 ring-base-200"
                        src={`/assets/images/${item.logo}`}
                        alt={t(`${translationPrefix}.${item.id}.title`)}
                        width={48}
                        height={48}
                    />
                </span>
            </span>

            <div className="ml-7 max-w-3xl rounded-lg border border-base-300 bg-base-100 p-5 sm:ml-9 sm:p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4">
                    <h3 className="text-base sm:text-xl font-bold text-base-content">
                        {t(`${translationPrefix}.${item.id}.title`)}
                    </h3>
                    <span className="mt-1 text-sm text-base-content/65 sm:mt-0 sm:shrink-0 sm:pl-4">
                        {t(`${translationPrefix}.${item.id}.period`)}
                    </span>
                </div>

                {/* Sous-branche : échanges effectués pendant ce cursus */}
                {exchanges.length > 0 && (
                    <div className="mb-4">
                        <div className="flex items-center gap-1.5 mb-2">
                            <GlobeAltIcon className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                            <span className="text-sm font-medium text-accent">
                                {t('timeline.exchange_label')}
                            </span>
                        </div>
                        <ul className="space-y-3 border-l-2 border-dashed border-accent/40 pl-5">
                            {exchanges.map((exchange) => (
                                <li key={exchange.id} className="relative">
                                    <span
                                        aria-hidden="true"
                                        className="absolute left-[-1.55rem] top-5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-base-100"
                                    />
                                    <div className="flex items-start gap-3 rounded-xl border border-accent/20 bg-accent/[0.07] p-3">
                                        <Image
                                            className="rounded-full object-cover shrink-0"
                                            src={`/assets/images/${exchange.logo}`}
                                            alt={t(`${translationPrefix}.${exchange.id}.title`)}
                                            width={36}
                                            height={36}
                                        />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                                                <p className="text-sm font-semibold text-base-content">
                                                    {exchange.flag && (
                                                        <span className="mr-1.5" aria-hidden="true">{exchange.flag}</span>
                                                    )}
                                                    {t(`${translationPrefix}.${exchange.id}.title`)}
                                                </p>
                                                <span className="text-xs font-semibold text-primary sm:whitespace-nowrap">
                                                    {t(`${translationPrefix}.${exchange.id}.period`)}
                                                </span>
                                            </div>
                                            <p className="mt-1 text-xs leading-relaxed text-base-content/70">
                                                {t(`${translationPrefix}.${exchange.id}.summary`)}
                                            </p>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* `details` et non un état React : le texte est dans la page servie,
                    donc lu par les moteurs, et il s'ouvre même si le JavaScript ne
                    tourne pas. La première étape, la plus récente, arrive ouverte :
                    c'est celle qu'on vient lire. */}
                <details open={index === 0} className="disclosure group">
                    <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center text-sm font-semibold text-primary transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">{t('timeline.read_more')}</span>
                        <span className="hidden group-open:inline">{t('timeline.show_less')}</span>
                        <span className="sr-only"> : {t(`${translationPrefix}.${item.id}.title`)}</span>
                        <ChevronDownIcon
                            className="ml-1 h-4 w-4 transition-transform duration-300 group-open:rotate-180"
                            aria-hidden="true"
                        />
                    </summary>
                    <div className="mt-2 rounded-xl border-l-[3px] border-primary bg-base-200 p-4 text-sm leading-relaxed text-base-content/70">
                        {renderHtmlText(t(`${translationPrefix}.${item.id}.description`))}
                    </div>
                    {exchanges.map((exchange) => (
                        <div
                            key={exchange.id}
                            className="mt-4 rounded-xl border-l-[3px] border-accent bg-base-200 p-4 text-sm leading-relaxed text-base-content/70"
                        >
                            <p className="mb-1 font-semibold text-base-content">
                                {t(`${translationPrefix}.${exchange.id}.title`)}
                            </p>
                            {renderHtmlText(t(`${translationPrefix}.${exchange.id}.description`))}
                        </div>
                    ))}
                </details>
            </div>
        </li>
    );
};

interface TimelineProps {
    items: TimelineEntry[];
    translationPrefix?: string;
}

const Timeline = ({ items, translationPrefix = 'formation' }: TimelineProps) => {
    return (
        // `*:not-first:mt-10` et non `space-y-10` : Tailwind 4 espace par le bas de
        // chaque enfant sauf le dernier, ce qui raccourcirait le rail (premier
        // enfant, en absolu) et collerait la première étape au titre.
        <ol className="relative mt-10 ml-5 *:not-first:mt-10 sm:ml-6">
            {/* Le rail de la frise. */}
            <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-primary/25" />
            {items.map((item, index) => (
                <TimelineItem key={item.id} item={item} index={index} translationPrefix={translationPrefix} />
            ))}
        </ol>
    );
};

export default Timeline;
