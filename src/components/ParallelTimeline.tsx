import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'next-i18next/pages';

/** Préfixe de traduction : les libellés viennent toujours des locales. */
type Prefix = 'formation' | 'experiences' | 'associative';

interface RawExchange {
    id: string;
    start?: string;
    end?: string;
    flag?: string;
    nature?: string;
}

export interface JourneyEntry {
    id: string;
    start?: string;
    /** Ignorée quand `ongoing` : la barre suit alors la date du jour. */
    end?: string;
    ongoing?: boolean;
    /** Nature affichée en surtitre de la barre, clé de `journey.nature.*`. */
    nature?: string;
    /** Identifiant du cursus dans lequel ce stage s'inscrit : il rejoint alors la voie Formation. */
    integratedIn?: string;
    /** `"projects"` : l'entrée est rattachée à la voie Projets plutôt qu'à Expérience. */
    track?: string;
    /** Engagements associatifs : un segment par année scolaire, coupé en septembre. */
    roles?: { role: string; start: string; end: string }[];
    exchanges?: RawExchange[];
}

interface Bar {
    /** Clé unique de rendu : une association a autant de barres que d'années. */
    key: string;
    id: string;
    prefix: Prefix;
    kind: 'cursus' | 'exchange' | 'job' | 'project' | 'association';
    nature: string;
    start: number;
    end: number;
    ongoing: boolean;
    flag?: string;
    /** Pour un échange : l'identifiant du cursus qui le contient. */
    parentId?: string;
    /** Pour un segment associatif : clé de `associative.roles.*`. */
    role?: string;
}

/** "2024-09" → nombre de mois absolus. Les bornes `end` sont exclusives. */
const toMonths = (value: string) => {
    const [year, month] = value.split('-').map(Number);
    return year * 12 + (month - 1);
};

/** Une date → mois absolus, fraction du mois comprise : le repère tombe sur le jour. */
const dateToMonths = (date: Date) => {
    const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    return date.getFullYear() * 12 + date.getMonth() + (date.getDate() - 1) / daysInMonth;
};

/** Mois de frise laissés après aujourd'hui : les barres en cours y fuient vers la droite. */
const RUNWAY = 6;

/** Le repère « aujourd'hui » se recale toutes les heures sur un onglet resté ouvert. */
const TODAY_REFRESH_MS = 60 * 60 * 1000;

const BAR_STYLES: Record<Bar['kind'], string> = {
    cursus: 'border-primary/30 bg-primary/[0.08] text-primary hover:bg-primary/[0.15]',
    exchange: 'border-accent/70 bg-accent/20 text-primary hover:bg-accent/30',
    job: 'border-amber-600/40 bg-amber-100/70 text-amber-900 hover:bg-amber-100',
    project: 'border-teal-600/40 bg-teal-100/70 text-teal-900 hover:bg-teal-100',
    association: 'border-violet-600/40 bg-violet-100/70 text-violet-900 hover:bg-violet-100',
};

/** Empile les barres qui se chevauchent sur des lignes distinctes. */
const packLanes = (bars: Bar[]): Bar[][] => {
    const lanes: Bar[][] = [];
    [...bars]
        .sort((a, b) => a.start - b.start)
        .forEach((bar) => {
            const lane = lanes.find((candidate) => candidate[candidate.length - 1].end <= bar.start);
            if (lane) lane.push(bar);
            else lanes.push([bar]);
        });
    return lanes;
};

/**
 * Même chose, mais en gardant groupées les barres d'un même engagement : les
 * segments annuels d'une association ne doivent pas s'intercaler dans une autre.
 */
const packGroupedLanes = (groups: Bar[][]): Bar[][] => {
    const lanes: { end: number; bars: Bar[] }[] = [];
    [...groups]
        .filter((group) => group.length > 0)
        .sort((a, b) => a[0].start - b[0].start)
        .forEach((group) => {
            const start = Math.min(...group.map((bar) => bar.start));
            const end = Math.max(...group.map((bar) => bar.end));
            const lane = lanes.find((candidate) => candidate.end <= start);
            if (lane) {
                lane.bars.push(...group);
                lane.end = end;
            } else {
                lanes.push({ end, bars: [...group] });
            }
        });
    return lanes.map((lane) => lane.bars);
};

/** Une entrée en cours n'a pas besoin de fin : la frise la prolonge jusqu'à aujourd'hui. */
const isDated = (entry: JourneyEntry) => Boolean(entry.start && (entry.end || entry.ongoing));

/**
 * Le mois le plus récent que la donnée atteste. Il remplace la date du jour
 * tant que celle-ci n'est pas connue (rendu statique), sans dépendre de
 * l'heure du build : serveur et client dessinent alors la même frise.
 */
const latestKnownMonth = (entries: JourneyEntry[]) =>
    Math.max(
        ...entries.flatMap((entry) => [
            ...(entry.start ? [toMonths(entry.start)] : []),
            ...(entry.end && !entry.ongoing ? [toMonths(entry.end)] : []),
            ...(entry.roles ?? []).map((role) => toMonths(role.end)),
        ]),
    );

interface ParallelTimelineProps {
    education: JourneyEntry[];
    experiences: JourneyEntry[];
    associations: JourneyEntry[];
}

const ParallelTimeline = ({ education, experiences, associations }: ParallelTimelineProps) => {
    const { t, i18n } = useTranslation('common');
    const [selected, setSelected] = useState<Bar | null>(null);
    // Calculé après le montage : le rendu statique ne doit pas dépendre de la date.
    const [now, setNow] = useState<Date | null>(null);
    const todayMonth = now ? dateToMonths(now) : null;

    const scrollerRef = useRef<HTMLDivElement>(null);
    // Le débordement est mesuré, pas déduit d'un point de rupture : la frise est
    // plus large que la colonne de texte et défile encore sur bien des écrans.
    const [overflows, setOverflows] = useState(false);
    // Largeur visible de la frise : le détail d'une étape s'y tient entier, même
    // quand la frise, plus large, défile dessous.
    const [viewWidth, setViewWidth] = useState<number>();
    const detailRef = useRef<HTMLDivElement>(null);
    const openedOnToday = useRef(false);

    useEffect(() => {
        // Date posée après le montage, voulue : la lire au rendu ferait diverger
        // l'hydratation de la page statique. La règle arrive avec
        // eslint-config-next 16 ; à reprendre avec useSyncExternalStore.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setNow(new Date());
        const timer = window.setInterval(() => setNow(new Date()), TODAY_REFRESH_MS);
        return () => window.clearInterval(timer);
    }, []);

    useEffect(() => {
        const scroller = scrollerRef.current;
        if (!scroller) return;
        const measure = () => {
            setOverflows(scroller.scrollWidth > scroller.clientWidth + 1);
            setViewWidth(scroller.clientWidth);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(scroller);
        return () => observer.disconnect();
    }, []);

    const { tracks, ticks, axisStart, span } = useMemo(() => {
        // Les barres en cours s'arrêtent un peu après aujourd'hui, et la frise avec elles.
        const horizon = todayMonth ?? latestKnownMonth([...education, ...experiences, ...associations]);
        const endOf = (entry: JourneyEntry, start: number) =>
            entry.ongoing ? Math.max(start + 1, horizon + RUNWAY) : toMonths(entry.end as string);

        const cursus: Bar[] = [];
        const exchanges: Bar[] = [];

        education.filter(isDated).forEach((entry) => {
            const start = toMonths(entry.start as string);
            cursus.push({
                key: entry.id,
                id: entry.id,
                prefix: 'formation',
                kind: 'cursus',
                nature: entry.nature ?? 'cursus',
                start,
                end: endOf(entry, start),
                ongoing: Boolean(entry.ongoing),
            });
            entry.exchanges?.forEach((exchange) => {
                if (!exchange.start || !exchange.end) return;
                exchanges.push({
                    key: exchange.id,
                    id: exchange.id,
                    prefix: 'formation',
                    kind: 'exchange',
                    nature: exchange.nature ?? 'exchange',
                    start: toMonths(exchange.start),
                    end: toMonths(exchange.end),
                    ongoing: false,
                    flag: exchange.flag,
                    parentId: entry.id,
                });
            });
        });

        const toBar = (kind: Bar['kind']) => (entry: JourneyEntry): Bar => {
            const start = toMonths(entry.start as string);
            return {
                key: entry.id,
                id: entry.id,
                prefix: 'experiences',
                kind,
                nature: entry.nature ?? (entry.integratedIn ? 'internship' : 'job'),
                start,
                end: endOf(entry, start),
                ongoing: Boolean(entry.ongoing),
            };
        };

        const dated = experiences.filter(isDated);
        const internships = dated.filter((entry) => entry.integratedIn).map(toBar('job'));
        const projects = dated
            .filter((entry) => !entry.integratedIn && entry.track === 'projects')
            .map(toBar('project'));
        const jobs = dated
            .filter((entry) => !entry.integratedIn && entry.track !== 'projects')
            .map(toBar('job'));

        // Un segment par mandat : la frise se coupe à chaque rentrée de septembre.
        const associativeGroups: Bar[][] = associations.map((entry) =>
            (entry.roles ?? []).map((role) => ({
                key: `${entry.id}:${role.start}`,
                id: entry.id,
                prefix: 'associative' as const,
                kind: 'association' as const,
                nature: entry.nature ?? 'association',
                role: role.role,
                start: toMonths(role.start),
                end: toMonths(role.end),
                ongoing: false,
            })),
        );
        const associative = associativeGroups.flat();

        const all = [...cursus, ...exchanges, ...internships, ...jobs, ...projects, ...associative];
        const start = Math.min(...all.map((bar) => bar.start)) - 1;
        // Sans activité en cours, la frise doit quand même aller jusqu'à aujourd'hui.
        const end = Math.max(...all.map((bar) => bar.end), horizon + 1) + 1;

        const years: number[] = [];
        for (let year = Math.ceil(start / 12); year * 12 <= end; year += 1) {
            if (year * 12 >= start) years.push(year);
        }

        return {
            axisStart: start,
            span: Math.max(end - start, 1),
            ticks: years,
            tracks: [
                {
                    key: 'formation',
                    label: 'journey.track_formation',
                    groups: [
                        { key: 'cursus', label: null, lanes: packLanes(cursus), overlays: exchanges },
                        {
                            key: 'internships',
                            label: 'journey.track_internship',
                            lanes: packLanes(internships),
                            overlays: [] as Bar[],
                        },
                    ],
                },
                {
                    key: 'experiences',
                    label: 'journey.track_experience',
                    groups: [
                        { key: 'jobs', label: null, lanes: packLanes(jobs), overlays: [] as Bar[] },
                    ],
                },
                {
                    key: 'projects',
                    label: 'journey.track_projects',
                    groups: [
                        { key: 'projects', label: null, lanes: packLanes(projects), overlays: [] as Bar[] },
                    ],
                },
                {
                    key: 'associative',
                    label: 'journey.track_associative',
                    groups: [
                        { key: 'associative', label: null, lanes: packGroupedLanes(associativeGroups), overlays: [] as Bar[] },
                    ],
                },
            ],
        };
    }, [education, experiences, associations, todayMonth]);

    const left = (month: number) => ((month - axisStart) / span) * 100;
    const todayLeft = todayMonth !== null ? left(todayMonth) : null;
    const showToday = todayLeft !== null && todayLeft >= 0 && todayLeft <= 100;
    const todayLabel = now
        ? new Intl.DateTimeFormat(i18n.language, { day: 'numeric', month: 'short', year: 'numeric' }).format(now)
        : null;

    // La frise s'ouvre sur la période courante. Sur un écran étroit la fenêtre
    // visible ne couvre qu'une fraction de l'axe : démarrer à gauche laisserait
    // les voies Expérience, Projets et Stages vides, sans rien à lire.
    useEffect(() => {
        const scroller = scrollerRef.current;
        if (!scroller || !overflows || todayLeft === null || openedOnToday.current) return;
        openedOnToday.current = true;
        const target = (todayLeft / 100) * scroller.scrollWidth - scroller.clientWidth * 0.72;
        scroller.scrollLeft = Math.max(0, Math.min(target, scroller.scrollWidth - scroller.clientWidth));
    }, [overflows, todayLeft]);

    // Le détail s'ouvre sous la voie cliquée. S'il dépasse du bas de l'écran, la
    // page descend juste assez pour le montrer : un clic a toujours un effet visible.
    useEffect(() => {
        if (selected) detailRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }, [selected]);

    const renderDetail = (bar: Bar) => (
        <div
            key={bar.key}
            ref={detailRef}
            style={{ width: viewWidth }}
            className="animate-fade-in-down sticky left-0 z-30 mt-3 scroll-mb-6 rounded-lg border border-base-300 bg-base-100 p-4"
        >
            <p className="mb-1 text-xs text-base-content/70">{t(`journey.nature.${bar.nature}`)}</p>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-bold text-base-content">
                    {bar.flag && (
                        <span className="mr-1.5" aria-hidden="true">{bar.flag}</span>
                    )}
                    {t(`${bar.prefix}.${bar.id}.title`)}
                </p>
                <span className="text-xs font-semibold text-primary">
                    {bar.role
                        ? t('journey.year_range', {
                              from: Math.floor(bar.start / 12),
                              to: Math.floor((bar.end - 1) / 12),
                          })
                        : t(`${bar.prefix}.${bar.id}.period`)}
                </span>
            </div>
            {bar.role && (
                <p className="mt-1 text-xs font-semibold text-accent">{t(`associative.roles.${bar.role}`)}</p>
            )}
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-base-content/70">
                {t(`${bar.prefix}.${bar.id}.description`)}
            </p>
        </div>
    );

    const renderBar = (bar: Bar) => {
        const isSelected = selected?.key === bar.key;
        return (
            <button
                key={bar.key}
                type="button"
                onClick={() => setSelected((current) => (current?.key === bar.key ? null : bar))}
                aria-pressed={isSelected}
                title={t(`${bar.prefix}.${bar.id}.title`)}
                className={`absolute inset-y-0 flex items-center gap-1 overflow-hidden rounded-md border px-1.5 transition-colors duration-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary ${
                    BAR_STYLES[bar.kind]
                } ${bar.kind === 'exchange' ? 'z-10 shadow-xs' : ''} ${
                    isSelected ? 'ring-2 ring-primary ring-offset-1' : ''
                }`}
                style={{ left: `${left(bar.start)}%`, width: `${left(bar.end) - left(bar.start)}%` }}
            >
                <span className="flex min-w-0 flex-col items-start leading-tight">
                    <span className="max-w-full truncate text-xs opacity-80">
                        {bar.role ? t(`${bar.prefix}.${bar.id}.short`) : t(`journey.nature.${bar.nature}`)}
                    </span>
                    <span className="max-w-full truncate text-xs font-semibold">
                        {bar.role ? t(`associative.roles.${bar.role}`) : t(`${bar.prefix}.${bar.id}.short`)}
                    </span>
                </span>
                {bar.ongoing && (
                    <>
                        {/* Dégradé de fuite : l'activité se poursuit au-delà de la frise. */}
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-linear-to-r/srgb from-transparent to-base-100"
                        />
                        <span className="relative z-1 ml-auto shrink-0 text-xs opacity-80" aria-hidden="true">
                            →
                        </span>
                    </>
                )}
            </button>
        );
    };

    return (
        <div>
            {/* Légende */}
            <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-base-content/70">
                <span className="flex items-center gap-2">
                    <span className="h-3 w-6 rounded-sm border border-primary/30 bg-primary/[0.08]" aria-hidden="true" />
                    {t('journey.legend_formation')}
                </span>
                <span className="flex items-center gap-2">
                    <span className="h-3 w-6 rounded-sm border border-accent/70 bg-accent/20" aria-hidden="true" />
                    {t('journey.legend_exchange')}
                </span>
                <span className="flex items-center gap-2">
                    <span className="h-3 w-6 rounded-sm border border-amber-600/40 bg-amber-100/70" aria-hidden="true" />
                    {t('journey.legend_experience')}
                </span>
                <span className="flex items-center gap-2">
                    <span className="h-3 w-6 rounded-sm border border-teal-600/40 bg-teal-100/70" aria-hidden="true" />
                    {t('journey.legend_project')}
                </span>
                <span className="flex items-center gap-2">
                    <span className="h-3 w-6 rounded-sm border border-violet-600/40 bg-violet-100/70" aria-hidden="true" />
                    {t('journey.legend_association')}
                </span>
            </div>

            <p className="mb-3 text-xs text-base-content/70">
                {t('journey.hint')}
                {overflows && ` ${t('journey.scroll_hint')}`}
            </p>

            <div ref={scrollerRef} className="overflow-x-auto overflow-y-hidden overscroll-x-contain pb-3 pt-1">
                <div className="relative min-w-[1024px]">
                    {/* Repères des années */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 top-6">
                        {ticks.map((year) => (
                            <span
                                key={year}
                                className="absolute inset-y-0 w-px bg-base-content/10"
                                style={{ left: `${left(year * 12)}%` }}
                            />
                        ))}
                    </div>

                    {/* Repère « aujourd'hui », au-dessus des barres */}
                    {showToday && (
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 top-6 z-20">
                            <span
                                className="absolute inset-y-0 w-0.5 bg-secondary/60"
                                style={{ left: `${todayLeft}%` }}
                            />
                        </div>
                    )}

                    {/* Axe des années */}
                    <div className="relative h-6">
                        {ticks.map((year) => (
                            <span
                                key={year}
                                className="absolute -translate-x-1/2 text-xs font-semibold text-base-content/70"
                                style={{ left: `${left(year * 12)}%` }}
                            >
                                {year}
                            </span>
                        ))}
                        {showToday && (
                            <span
                                className="absolute -top-0.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-white"
                                style={{ left: `${todayLeft}%` }}
                            >
                                {t('journey.today')}
                                {todayLabel && <span className="font-medium opacity-70"> · {todayLabel}</span>}
                            </span>
                        )}
                    </div>

                    {/* Voies */}
                    <div className="relative space-y-5">
                        {tracks.map((track) => {
                            const trackBars = track.groups.flatMap((group) => [
                                ...group.lanes.flat(),
                                ...group.overlays,
                            ]);
                            return (
                            <div key={track.key}>
                                {/* Collé au bord gauche : sur mobile, la voie reste nommée
                                    quand on fait glisser la frise vers la droite. */}
                                <p className="sticky left-0 z-30 mb-1.5 w-fit rounded-r-full bg-base-100/90 py-0.5 pr-2 text-xs font-semibold text-base-content/75 backdrop-blur-xs">
                                    {t(track.label)}
                                    {/* La vie associative s'arrête avant la période sur laquelle
                                        la frise s'ouvre : sur téléphone, sa voie semblait vide.
                                        Ses années disent qu'il faut remonter. */}
                                    {track.key === 'associative' && trackBars.length > 0 && (
                                        <span className="font-normal">
                                            {' · '}
                                            {t('journey.year_range', {
                                                from: Math.floor(Math.min(...trackBars.map((bar) => bar.start)) / 12),
                                                to: Math.floor((Math.max(...trackBars.map((bar) => bar.end)) - 1) / 12),
                                            })}
                                        </span>
                                    )}
                                </p>
                                {track.groups
                                    .filter((group) => group.lanes.length > 0)
                                    .map((group) => (
                                        <div key={group.key}>
                                            {group.label && (
                                                <p className="sticky left-0 z-30 mb-1.5 mt-3 w-fit rounded-r-full bg-base-100/90 py-0.5 pr-2 text-xs font-medium text-amber-900 backdrop-blur-xs">
                                                    ↳ {t(group.label)}
                                                </p>
                                            )}
                                            <div className="space-y-2">
                                                {group.lanes.map((lane, index) => (
                                                    <div key={index} className="relative h-11">
                                                        {lane.map(renderBar)}
                                                        {group.overlays
                                                            .filter((overlay) =>
                                                                lane.some((bar) => bar.id === overlay.parentId),
                                                            )
                                                            .map(renderBar)}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                <div aria-live="polite">
                                    {selected && trackBars.some((bar) => bar.key === selected.key) && renderDetail(selected)}
                                </div>
                            </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ParallelTimeline;
