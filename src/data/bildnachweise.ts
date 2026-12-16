import { createContext, createElement, useContext, type ReactNode } from "react";
import handFoto from "@/assets/hand-jung-und-hungrig.jpg.asset.json";
import milenaRomeroFoto from "@/assets/milena-romero-jung-und-hungrig.jpg.asset.json";
import arndEngelnPortraet from "@/assets/dr-arnd-engeln-portraet.png.asset.json";
import katrinSchlechtPortraet from "@/assets/dr-katrin-schlecht-annette-koroll.png.asset.json";
import wernerSobekPortraet from "@/assets/werner-sobek-portraet.jpg.asset.json";
import frankHeinleinPortraet from "@/assets/frank-heinlein-portraet.jpeg.asset.json";
import stefanBehnischPortraet from "@/assets/stefan-behnisch-portraet.jpg.asset.json";
import johannaNevesPimentaPortraet from "@/assets/johanna-neves-pimenta-portraet.jpg.asset.json";
import andreasUebelePortraet from "@/assets/andreas-uebele-portraet.jpeg.asset.json";

/**
 * Bildangaben der Website, gepflegt im Bildverzeichnis unter
 * /admin/bildverzeichnis:
 *
 * - Wer dort als Urheber:in eingetragen ist, erscheint unter dem Bild.
 * - Bilder, deren Rechte dort auf "ungeklärt" oder "nicht verwendbar" stehen,
 *   werden auf der Seite durch das aed-Logo ersetzt, bis die Freigabe vorliegt.
 *
 * Die Werte kommen über den Root-Loader herein, damit sie auch serverseitig
 * gerendert werden.
 */

/** Bestätigte Nachweise bleiben auch bei einem Ausfall des Bildverzeichnisses sichtbar. */
export const bildnachweise: Record<string, string> = {
  [andreasUebelePortraet.url]: "Joachim Baldauf",
  [johannaNevesPimentaPortraet.url]: "Konradin Medien GmbH / Laura Androsevic",
  [stefanBehnischPortraet.url]: "goldbird Media",
  [frankHeinleinPortraet.url]: "Janine Kyofsky",
  [wernerSobekPortraet.url]: "Stylepark",
  [handFoto.url]: "H A N D",
  [milenaRomeroFoto.url]: "Martin Sigmund",
  "/bilder/person/prof-lucio-blandini.webp": "Janine Kyofsky",
  [katrinSchlechtPortraet.url]: "Annette Koroll",
  [arndEngelnPortraet.url]: "Dr. Arnd Engeln",
};

type Freigaben = { nachweise: Record<string, string>; gesperrt: Set<string> };

const Kontext = createContext<Freigaben>({ nachweise: {}, gesperrt: new Set() });

export function BildnachweisProvider({
  werte,
  gesperrt,
  children,
}: {
  werte: Record<string, string>;
  gesperrt: string[];
  children: ReactNode;
}) {
  return createElement(
    Kontext.Provider,
    { value: { nachweise: werte, gesperrt: new Set(gesperrt) } },
    children,
  );
}

/** Liefert den Nachweis-Text zu einem Bildpfad, sonst undefined. */
export function useBildnachweis(src?: string): string | undefined {
  const { nachweise } = useContext(Kontext);
  if (!src) return undefined;
  return nachweise[src] ?? bildnachweise[src];
}

/** Sagt, ob ein Bild mangels geklärter Rechte noch nicht gezeigt werden darf. */
export function useIstGesperrt(src?: string): boolean {
  const { gesperrt } = useContext(Kontext);
  if (!src) return false;
  return gesperrt.has(src);
}

/**
 * Filtert gesperrte Bilder aus einer Liste.
 * Für Bildreihen wie den Cover-Slider: Dort wäre ein Platzhalter mitten im
 * Lauf ein Fremdkörper – die betroffenen Bilder werden einfach ausgelassen.
 */
export function useFreigegebeneBilder(bilder: readonly string[]): string[] {
  const { gesperrt } = useContext(Kontext);
  const frei = bilder.filter((b) => !gesperrt.has(b));
  // Wäre am Ende nichts übrig, ist eine leere Fläche schlechter als die Bilder
  return frei.length > 0 ? frei : [...bilder];
}

/** Variante ohne Hook, etwa für Exporte außerhalb der Komponenten. */
export function bildnachweis(src?: string): string | undefined {
  if (!src) return undefined;
  return bildnachweise[src];
}
