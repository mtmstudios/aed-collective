// Erzeugt src/data/bild-manifest.ts aus den Bildordnern des Projekts.
// Aufruf: bun scripts/bild-manifest.mjs
import { readdirSync, statSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname, basename } from "node:path";

const ROOT = process.cwd();

function walk(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

/**
 * Maße einer WebP-Datei aus dem Dateikopf lesen – ohne Zusatzpaket.
 * Gebraucht werden sie, um für breite Laufbänder nur Bilder zu verwenden,
 * die groß genug sind; die alten Jimdo-Thumbnails sind es nicht.
 */
function masse(datei) {
  if (extname(datei).toLowerCase() !== ".webp") return null;
  const b = readFileSync(datei);
  if (b.length < 30) return null;
  if (b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WEBP") return null;
  const format = b.toString("ascii", 12, 16);
  if (format === "VP8X")
    return { breite: (b.readUIntLE(24, 3) & 0xffffff) + 1, hoehe: (b.readUIntLE(27, 3) & 0xffffff) + 1 };
  if (format === "VP8 ")
    return { breite: b.readUInt16LE(26) & 0x3fff, hoehe: b.readUInt16LE(28) & 0x3fff };
  if (format === "VP8L") {
    const n = b.readUInt32LE(21);
    return { breite: (n & 0x3fff) + 1, hoehe: ((n >> 14) & 0x3fff) + 1 };
  }
  return null;
}

const bildTypen = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".avif"]);
const eintraege = [];

const publicOrdner = [
  ["public/bilder/event", "event"],
  ["public/bilder/person", "person"],
  ["public/bilder/presse", "presse"],
  ["public/bilder/projekt/2019", "projekt", "2019"],
  ["public/bilder/projekt/2021", "projekt", "2021"],
  ["public/bilder/projekt/2023", "projekt", "2023"],
  ["public/bilder/projekt/2025", "projekt", "2025"],
];

for (const [ordner, kategorie, jahrgang] of publicOrdner) {
  for (const datei of walk(join(ROOT, ordner))) {
    if (!bildTypen.has(extname(datei).toLowerCase())) continue;
    const rel = datei.slice(ROOT.length + 1);
    eintraege.push({
      pfad: rel,
      dateiname: basename(datei),
      kategorie,
      jahrgang: jahrgang ?? null,
      url: "/" + rel.replace(/^public\//, ""),
      ...(masse(datei) ?? {}),
    });
  }
}

const cdnPortraets = walk(join(ROOT, "src/assets")).filter(
  (datei) => datei.endsWith(".asset.json") && (basename(datei).startsWith("dr-katrin-schlecht-") || basename(datei).startsWith("dr-arnd-engeln-") || basename(datei).startsWith("werner-sobek-portraet") || basename(datei).startsWith("frank-heinlein-portraet") || basename(datei).startsWith("stefan-behnisch-portraet") || basename(datei).startsWith("johanna-neves-pimenta-portraet") || basename(datei).startsWith("andreas-uebele-portraet")),
);
const cdnEvents = walk(join(ROOT, "src/assets")).filter(
  (datei) => datei.endsWith(".asset.json") && (basename(datei).startsWith("milena-romero-") || basename(datei).startsWith("hand-jung-und-hungrig")),
);
for (const datei of [...walk(join(ROOT, "src/assets/cover")), ...cdnPortraets, ...cdnEvents]) {
  if (!datei.endsWith(".asset.json")) continue;
  const meta = JSON.parse(readFileSync(datei, "utf8"));
  const rel = datei.slice(ROOT.length + 1).replace(/\.asset\.json$/, "");
  eintraege.push({
    pfad: cdnPortraets.includes(datei) || cdnEvents.includes(datei) ? meta.url : rel,
    dateiname: basename(rel),
    kategorie: cdnPortraets.includes(datei) ? "person" : cdnEvents.includes(datei) ? "event" : "cover",
    jahrgang: null,
    url: meta.url,
  });
}

eintraege.sort((a, b) => a.pfad.localeCompare(b.pfad));

/* ---------- Verwendungsorte im Quellcode ermitteln ---------- */

const quellDateien = walk(join(ROOT, "src")).filter(
  (f) => /\.(ts|tsx|js|jsx)$/.test(f) && !f.endsWith("src/data/bild-manifest.ts"),
);
const inhalt = new Map();
for (const f of quellDateien) inhalt.set(f, readFileSync(f, "utf8"));

function aufloesen(spez, vonDatei) {
  let basis;
  if (spez.startsWith("@/")) basis = join(ROOT, "src", spez.slice(2));
  else if (spez.startsWith(".")) basis = join(vonDatei, "..", spez);
  else return null;
  const kandidaten = [
    basis,
    basis + ".ts",
    basis + ".tsx",
    join(basis, "index.ts"),
    join(basis, "index.tsx"),
  ];
  return kandidaten.find((k) => inhalt.has(k)) ?? null;
}

// Wer importiert welche Datei?
const importeure = new Map();
for (const [datei, text] of inhalt) {
  for (const m of text.matchAll(/from\s+["']([^"']+)["']/g)) {
    const ziel = aufloesen(m[1], datei);
    if (!ziel) continue;
    if (!importeure.has(ziel)) importeure.set(ziel, new Set());
    importeure.get(ziel).add(datei);
  }
}

function routePfad(rel) {
  const name = rel.slice("src/routes/".length).replace(/\.(tsx|ts)$/, "");
  if (name === "index") return "/";
  if (name === "__root") return "Layout (alle Seiten)";
  return (
    "/" +
    name
      .replace(/\[\.\]/g, ".")
      .split(".")
      .filter((t) => t !== "index")
      .join("/")
  );
}

function label(datei) {
  const rel = datei.slice(ROOT.length + 1);
  if (rel.startsWith("src/routes/")) return `Seite ${routePfad(rel)}`;
  if (rel.startsWith("src/components/"))
    return `Komponente ${basename(rel).replace(/\.(tsx|ts)$/, "")}`;
  if (rel.startsWith("src/data/")) return `Daten ${basename(rel).replace(/\.(tsx|ts)$/, "")}`;
  return rel;
}

for (const eintrag of eintraege) {
  const treffer = new Set();
  const begriffe = new Set([eintrag.url, eintrag.pfad, eintrag.dateiname].filter(Boolean));

  for (const [datei, text] of inhalt) {
    if ([...begriffe].some((s) => text.includes(s))) treffer.add(datei);
  }

  // Schlüssel aus Datenmodulen (z. B. "sammlung-amann": "/bilder/...") mitsuchen
  for (const datei of treffer) {
    if (!datei.includes("/src/data/")) continue;
    for (const zeile of inhalt.get(datei).split("\n")) {
      if (!zeile.includes(eintrag.url) && !zeile.includes(eintrag.dateiname)) continue;
      for (const m of zeile.matchAll(/["']([A-Za-z0-9][\w-]{3,})["']/g)) {
        const kandidat = m[1];
        if (!kandidat.includes("/") && !kandidat.includes(".")) begriffe.add(`"${kandidat}"`);
      }
    }
  }
  for (const [datei, text] of inhalt) {
    if ([...begriffe].some((s) => text.includes(s))) treffer.add(datei);
  }

  // Komponenten eine Ebene zu ihren Seiten hochlaufen
  const alle = new Set(treffer);
  for (const d of treffer) {
    if (!d.includes("/src/components/")) continue;
    for (const imp of importeure.get(d) ?? []) if (imp.includes("/src/routes/")) alle.add(imp);
  }

  eintrag.verwendungen = [...new Set([...alle].map(label))].sort();
}

const out = `// AUTOMATISCH ERZEUGT von scripts/bild-manifest.mjs – nicht manuell bearbeiten.
export type BildManifestEintrag = {
  pfad: string;
  dateiname: string;
  kategorie: "event" | "person" | "projekt" | "presse" | "cover";
  jahrgang: string | null;
  url: string;
  breite?: number;
  hoehe?: number;
  verwendungen: string[];
};

export const BILD_MANIFEST: BildManifestEintrag[] = ${JSON.stringify(eintraege, null, 2)};
`;

writeFileSync(join(ROOT, "src/data/bild-manifest.ts"), out);
console.log(`${eintraege.length} Bilder erfasst.`);
