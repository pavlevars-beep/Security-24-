import type { InclusionItem, PartnerOffer } from '@/types';

const MAX_CARD_ITEMS = 3;

/**
 * Bira najviše `max` najrelevantnijih uključenih stavki za prikaz na kartici —
 * nikad kompletnu listu. Prioritet imaju stavke označene kao `featured` u
 * admin panelu, zadržavajući njihov redosled; ostatak popunjava preostale
 * slotove istim redosledom kojim su unete. Ništa se ne izmišlja niti izvlači
 * iz opisa — izvor je isključivo strukturirana `inclusions` lista ponude.
 */
export function topInclusionLabels(items: InclusionItem[], max: number = MAX_CARD_ITEMS): string[] {
  if (items.length <= max) return items.map((item) => item.label);
  const featured = items.filter((item) => item.featured);
  const rest = items.filter((item) => !item.featured);
  return [...featured, ...rest].slice(0, max).map((item) => item.label);
}

/**
 * Agregira top uključene stavke preko više ponuda (npr. svih iskustava u
 * paketu ili planu), bez duplikata, i dalje ograničeno na `max` ukupno.
 */
export function topInclusionLabelsAcrossOffers(offers: (PartnerOffer | undefined)[], max: number = MAX_CARD_ITEMS): string[] {
  const featured: string[] = [];
  const rest: string[] = [];
  for (const offer of offers) {
    if (!offer) continue;
    for (const item of offer.inclusions) {
      const target = item.featured ? featured : rest;
      if (!featured.includes(item.label) && !rest.includes(item.label)) target.push(item.label);
    }
  }
  return [...featured, ...rest].slice(0, max);
}
