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
 * Agregira uključene stavke preko VIŠE ponuda (npr. svih iskustava u planu ili
 * paketu). Uzima tačno JEDNU, najreprezentativniju stavku PO PONUDI (istaknutu
 * ako postoji, inače prvu po redosledu) — nikad više njih iz iste ponude.
 * Time pregled uvek odražava raznovrsnost celog plana (npr. i večera i masaža
 * i wellness), umesto da tri sitne stavke jednog jedinog iskustva (npr. sto,
 * vino i meni večere) potisnu sva ostala iskustva iz prikaza.
 */
export function topInclusionLabelsAcrossOffers(offers: (PartnerOffer | undefined)[], max: number = MAX_CARD_ITEMS): string[] {
  const perOfferTop: string[] = [];
  for (const offer of offers) {
    if (!offer || offer.inclusions.length === 0) continue;
    const [label] = topInclusionLabels(offer.inclusions, 1);
    if (label && !perOfferTop.includes(label)) perOfferTop.push(label);
  }
  return perOfferTop.slice(0, max);
}
