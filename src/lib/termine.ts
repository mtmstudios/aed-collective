import type { EventItem } from "@/data/site";

/**
 * Heute als JJJJ-MM-TT in Berliner Zeit.
 *
 * Bewusst nicht `new Date().toISOString()`: das rechnet in UTC und lässt den
 * Tag erst um 01:00 (Winter) bzw. 02:00 (Sommer) Ortszeit wechseln. Für die
 * Frage, ob ein Termin noch ansteht, zählt der Kalendertag in Stuttgart –
 * unabhängig davon, in welcher Zone der Server läuft.
 *
 * "sv-SE" ist das gängige Gebietsschema, das direkt JJJJ-MM-TT liefert.
 */
export function heuteISO(): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date());
}

/** Letzter Tag, an dem ein Termin läuft – bei mehrtägigen Formaten das Ende. */
export const letzterTag = (e: EventItem) => e.datumEnde ?? e.datum;

/**
 * Ein Termin steht an, solange sein letzter Tag nicht vorbei ist. Ein Abend-
 * vortrag bleibt damit den ganzen Tag über sichtbar und wandert erst in der
 * Nacht ins Archiv; eine Ausstellung bleibt bis zum Schlusstag stehen.
 */
export const stehtAn = (e: EventItem, heute = heuteISO()) => letzterTag(e) >= heute;

/** Anstehende Termine, der nächste zuerst. */
export function kommendeTermine(alle: EventItem[], heute = heuteISO()): EventItem[] {
  return alle.filter((e) => stehtAn(e, heute)).sort((a, b) => a.datum.localeCompare(b.datum));
}

/** Vergangene Termine, der jüngste zuerst. */
export function vergangeneTermine(alle: EventItem[], heute = heuteISO()): EventItem[] {
  return alle.filter((e) => !stehtAn(e, heute)).sort((a, b) => b.datum.localeCompare(a.datum));
}

/** Läuft ein Zeitraum – etwa eine Ausstellung – heute noch? */
export const zeitraumLaeuft = (bis: string, heute = heuteISO()) => bis >= heute;
