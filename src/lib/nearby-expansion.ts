import type { Locale } from '@/i18n/routing';
import type { NearbyAsset, Place, VisitDetails } from './nearby';
import { expansion } from './nearby-expansion-data';

interface LocalCopy {
  name: string;
  lead: string;
  history: string;
  detail: string;
  transport: string;
  route: string[];
  photo: string;
  pair: string;
  category: string;
  management: string;
  hours: string;
  tickets: string;
}

export interface NearbyExpansionEntry {
  asset: NearbyAsset;
  copy: Record<Locale, LocalCopy>;
}

type ExpansionSlug = keyof typeof expansion;
export const expansionSlugs = Object.keys(expansion) as ExpansionSlug[];

function mapExpansion<T>(select: (entry: NearbyExpansionEntry) => T) {
  return Object.fromEntries(expansionSlugs.map(slug => [slug, select(expansion[slug])])) as Record<ExpansionSlug, T>;
}

const faq = {
  en: (name: string) => [
    `How do I reach ${name}?`,
    `What should I look for at ${name}?`,
    `What can I pair with ${name}?`,
  ],
  sq: (name: string) => [
    `Si mund të shkoj te ${name}?`,
    `Çfarë të vëzhgoj te ${name}?`,
    `Me çfarë mund ta kombinoj vizitën te ${name}?`,
  ],
  zh: (name: string) => [
    `怎样前往${name}？`,
    `在${name}先看什么？`,
    `参观${name}时还能接着去哪儿？`,
  ],
};

export const expansionAssets = mapExpansion(entry => entry.asset);

export function expansionPlaces(locale: Locale) {
  return mapExpansion<Place>(({ copy }) => {
    const c = copy[locale];
    const [arrive, observe, pair] = faq[locale](c.name);
    return {
      name: c.name,
      lead: c.lead,
      about: c.history,
      history: c.history,
      architecture: c.detail,
      observe: c.detail,
      access: c.transport,
      route: c.route,
      photoTip: c.photo,
      management: c.management,
      faq: [
        [arrive, c.transport],
        [observe, c.detail],
        [pair, c.pair],
      ],
    };
  });
}

export function expansionVisits(locale: Locale) {
  return mapExpansion<VisitDetails>(({ copy }) => {
    const c = copy[locale];
    return {
      hours: c.hours,
      tickets: c.tickets,
      transport: c.transport,
      highlights: [c.detail],
      stay: c.pair,
    };
  });
}

export function expansionCategories(locale: Locale) {
  return mapExpansion(({ copy }) => copy[locale].category);
}
