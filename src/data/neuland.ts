// Inhalte aus dem Crawl von aed-neuland.de (Stand 28.07.2026).
// Kategorien, Kriterien, Preise, Jury und Teilnahmebedingungen sind Originalinhalte des Wettbewerbs 2025.

export { projekte, type Projekt } from "./projekte";

export const wettbewerbStatus = {
  offen: false,
  jahrgang: "2025",
  hinweis:
    "aed neuland 2025 ist abgeschlossen – über 250 Einreichungen, 25 Preisträger:innen. Der nächste Jahrgang wird über Newsletter und Instagram angekündigt.",
};

// Die fünf Kategorien des Wettbewerbs (Original)
export const kategorien = [
  {
    key: "architecture-engineering",
    name: "Architecture + Engineering",
    text: "Entwürfe und Abschlussarbeiten aus Architektur, Ingenieurwesen und Tragwerksplanung – vom Mikrohaus bis zur schwimmenden Infrastruktur.",
  },
  {
    key: "exhibition-interior",
    name: "Exhibition Design + Interior Design",
    text: "Ausstellungsgestaltung und Innenarchitektur – Räume, die vermitteln, orientieren und Haltung zeigen.",
  },
  {
    key: "product-design",
    name: "Product Design",
    text: "Objekte, Systeme und Serien vom Prototyp bis zur Serienreife – nachhaltig gedacht und nutzerzentriert gestaltet.",
  },
  {
    key: "communication-design",
    name: "Communication Design",
    text: "Kampagnen, Publikationen, Leitsysteme und visuelle Identitäten – Kommunikation mit gesellschaftlicher Relevanz.",
  },
  {
    key: "interaction-design",
    name: "Interaction Design",
    text: "Interfaces, Apps, AR/VR und interaktive Installationen – Gestaltung an der Schnittstelle von Mensch und Technologie.",
  },
];

// Die acht Auswahlkriterien (Original aus den Teilnahmebedingungen)
export const kriterien = [
  "Idee",
  "Funktion, Gebrauchswert und Benutzerführung",
  "Technische Realisierbarkeit",
  "Wirtschaftliche Verwertbarkeit",
  "Interdisziplinärer Ansatz",
  "Qualität der Präsentation",
  "Technisch-funktionale Innovation",
  "Berücksichtigung von Nachhaltigkeitsaspekten",
];

// Echte Preisstruktur: je Kategorie ein 1. Preis (2.000 €) + bis zu vier Auszeichnungen
export const preise = [
  {
    platz: "1. Preis",
    dotierung: "2.000 €",
    info: "je Kategorie – gespendet von Atelier Brückner, PHOENIX, Rat für Formgebung, studiokurbos und Werner Sobek",
  },
  {
    platz: "Auszeichnung",
    dotierung: "Urkunde",
    info: "bis zu vier Auszeichnungen je Kategorie, mit Jurystatement und Projektseite",
  },
];

export const sponsoren = [
  { name: "Karl Schlecht Stiftung", rolle: "Hauptförderer" },
  { name: "Atelier Brückner", rolle: "Preisgeldsponsor" },
  { name: "PHOENIX", rolle: "Preisgeldsponsor" },
  { name: "Rat für Formgebung", rolle: "Preisgeldsponsor" },
  { name: "studiokurbos", rolle: "Preisgeldsponsor" },
  { name: "Werner Sobek", rolle: "Preisgeldsponsor" },
];

// Termine des abgeschlossenen Jahrgangs 2025
export const termine = [
  { datum: "31. März 2025", text: "Einsendeschluss" },
  { datum: "Ende April 2025", text: "Jurysitzung in Stuttgart" },
  { datum: "3. Juli 2025", text: "Preisverleihung in der Architektenkammer Baden-Württemberg" },
];

// Teilnahmebedingungen 2025 (Original, redaktionell gekürzt)
export const teilnahmebedingungen = [
  {
    titel: "1. Allgemeines",
    text: "Der aed lobt mit Unterstützung der Karl Schlecht Stiftung und weiterer Förder:innen den „neuland“-Förderpreis aus, einen Nachwuchswettbewerb für junge Gestalter:innen. Ziel ist es, innovative und nachhaltige Gestaltung zu fördern, die sich durch größtmögliche ökonomische wie ökologische Qualität auszeichnet, funktional und nutzerfreundlich ist und höchsten ästhetischen Anforderungen entspricht. Im Mittelpunkt stehen immer der Mensch und der gesellschaftliche Nutzen. Der Wettbewerb ist bewusst disziplinübergreifend und nicht auf bestimmte Fachgebiete oder Hochschulen beschränkt. Der Wettbewerb ist kostenfrei, digital und offen für Studierende und Absolvent:innen aller Hochschulen, Akademien und Universitäten – bis 28 Jahre, disziplinübergreifend.\nEbenso können Semesterarbeiten oder freie Arbeiten eingereicht werden.",
  },
  {
    titel: "2. Preise",
    text: "In jeder der fünf Kategorien gibt es eine:n Gold-Preisträger:in mit einem Preisgeld von 2.000 Euro, gespendet von Atelier Brückner, PHOENIX, Rat für Formgebung, studiokurbos und Werner Sobek. Außerdem gibt es bis zu vier Anerkennungen pro Kategorie. Alle Preisträger:innen werden mit Jurystatements auf der Website vorgestellt – so können Studierende ihre ausgezeichneten Arbeiten in Bewerbungen verlinken.",
  },
  {
    titel: "3. Kategorien",
    text: "Der Förderpreis wird in fünf Kategorien vergeben: Architecture + Engineering, Exhibition Design + Interior Design, Product Design, Communication Design und Interaction Design.",
  },
  {
    titel: "4. Auswahlkriterien",
    text: "Bewertet werden: Idee, Funktion/Gebrauchswert/Benutzerführung, technische Realisierbarkeit, wirtschaftliche Verwertbarkeit, interdisziplinärer Ansatz, Qualität der Präsentation, technisch-funktionale Innovation sowie die Berücksichtigung von Nachhaltigkeitsaspekten.",
  },
  {
    titel: "5. Jury",
    text: "Über die Vergabe entscheidet eine unabhängige Jury aus rund 20 anerkannten Fachleuten aus Architektur, Ingenieurwesen und Design. Die Beratungen sind nicht öffentlich, die Jury entscheidet mit einfacher Stimmenmehrheit. Ihre Entscheidung ist nicht anfechtbar; der Rechtsweg ist ausgeschlossen.",
  },
  {
    titel: "6. Veranstalter und Förderer",
    text: "Veranstalter ist der aed – Verein zur Förderung von Architektur, Engineering und Design in Stuttgart e.V. Hauptförderer ist die Karl Schlecht Stiftung, eine gemeinnützige Stiftung mit Fokus auf „Good Leadership“, die rund 100 Projekte mit jährlich etwa 8 Millionen Euro fördert.",
  },
  {
    titel: "7. Kosten",
    text: "Für die Teilnahme am Nachwuchswettbewerb „neuland“ wird keine Gebühr erhoben.",
  },
  {
    titel: "8. Einzureichende Unterlagen",
    text: "Jede Arbeit wird online registriert; für jede eingereichte Arbeit ist eine separate Anmeldung nötig. Die Bewerbung wird auf maximal zehn Seiten als PDF (max. 10 MB) erklärt. Auf der Titelseite: Name, Anschrift, Hochschule, Titel der Arbeit und Kategorie. Links zu Filmen oder Websites können eingearbeitet werden; Modelle oder weitere Unterlagen sind nicht erforderlich.",
  },
  {
    titel: "9. Teilnahmevoraussetzungen",
    text: "Teilnahmeberechtigt sind Studierende und Absolvent:innen von Hochschulen, Akademien und Universitäten, die zum Einsendeschluss nicht älter als 28 Jahre sind. Eingereicht werden können Abschlussarbeiten ebenso wie Semesterarbeiten und freie Arbeiten.",
  },
  {
    titel: "10. Termine",
    text: "Jahrgang 2027: Einsendeschluss 31. März 2027, Jurysitzung im Frühjahr 2027, Veröffentlichung der Preisträger:innen im Sommer 2027.",
  },
  {
    titel: "11. Nutzungsrechte",
    text: "Die Urheberrechte an den eingereichten Arbeiten bleiben bei den Teilnehmenden. Mit der Einreichung räumen sie dem aed das Recht ein, die Arbeit und die hochgeladenen Abbildungen im Zusammenhang mit dem Wettbewerb zu zeigen – auf der Website, in der Presse- und Öffentlichkeitsarbeit sowie bei Ausstellungen des Vereins. Bei jeder Veröffentlichung werden die Urheberinnen und Urheber genannt. Wer Abbildungen einreicht, an denen Dritte Rechte halten, etwa Fotografinnen oder Fotografen, stellt sicher, dass diese der Veröffentlichung zugestimmt haben.",
  },
  {
    titel: "12. Kontakt",
    text: "aed e.V., Olgastraße 138, 70180 Stuttgart · +49 160 8894377 · info@aed-stuttgart.de",
  },
];

// Die echte Jury 2025 (21 Mitglieder)
export const jury2025 = [
  { name: "Silvia Olp", rolle: "Initiatorin & Management aed neuland, aed Beirat" },
  {
    name: "Olaf Barski",
    rolle: "Barski Design, Industriedesigner",
    link: "https://www.barskidesign.com",
  },
  { name: "Kai Bierich", rolle: "Architekt" },
  {
    name: "Prof. Lucio Blandini",
    rolle: "Bauingenieur / Architekt, ILEK Universität Stuttgart",
    link: "https://www.ilek.uni-stuttgart.de",
  },
  { name: "Lutz Dietzold", rolle: "CEO, Rat für Formgebung", link: "https://www.gdc.de" },
  {
    name: "Prof. Rahel Flechtner",
    rolle: "Design Research + Interaction Design, HfG Schwäbisch Gmünd",
  },
  {
    name: "May-Britt Frank-Grosse",
    rolle: "Chefredakteurin, baunetz interior|design",
    link: "https://www.baunetz-id.de",
  },
  { name: "Dina Gallo", rolle: "Industriedesignerin, TRUMPF Leitung Designmanagement" },
  {
    name: "Ben Kauffmann",
    rolle: "Architekt, KTP Architekten",
    link: "https://www.ktp-architekten.de",
  },
  {
    name: "Moritz Kemper",
    rolle: "UX/UI Principal Designer, PHOENIX",
    link: "https://www.phoenixdesign.com",
  },
  {
    name: "Dr. Petra Kiedaisch",
    rolle: "Geschäftsführerin, avedition",
    link: "https://www.avedition.de",
  },
  {
    name: "Andreas Kurbos",
    rolle: "Designer und Geschäftsführer, studiokurbos",
    link: "https://www.kurbos.com",
  },
  { name: "Nils Holger Moormann", rolle: "Art Direction", link: "https://nhm-ad.de" },
  { name: "Johanna Neves Pimenta", rolle: "Chefredakteurin, md", link: "https://www.md-mag.com" },
  {
    name: "Peter Scheerer",
    rolle: "Kommunikationsdesigner, SEO, SEA",
    link: "https://www.peterscheerer.com",
  },
  {
    name: "Dr. Katrin Schlecht",
    rolle: "Vorstandsvorsitzende, Karl Schlecht Stiftung",
    link: "https://www.karlschlechtstiftung.de",
  },
  { name: "Prof. Jürgen Späth", rolle: "Interaction Designer" },
  { name: "Petra Stephan", rolle: "Chefredakteurin, AIT", link: "https://ait-xia-dialog.de" },
  {
    name: "Joachim Stumpp",
    rolle: "Geschäftsführer und Architekt, Material Bank Studio",
    link: "https://www.materialbank.eu",
  },
  {
    name: "Prof. Andreas Uebele",
    rolle: "Kommunikationsdesigner, büro uebele",
    link: "https://www.uebele.com",
  },
  { name: "Lisa Zech", rolle: "Kommunikationsdesignerin, STUDIO LZ", link: "https://studio-lz.de" },
];

// Jury 2027 – übernommene Mitglieder aus 2025 plus neue Mitglieder
const ausJury2025 = (name: string) => {
  const p = jury2025.find((j) => j.name === name);
  if (!p) throw new Error(`Jurymitglied fehlt: ${name}`);
  return p;
};

export type PersonLink = { url: string; typ: "website" | "linkedin" | "instagram" };

export const jury2027: {
  name: string;
  rolle: string;
  link?: string;
  links?: PersonLink[];
  statement?: string;
}[] = [
  {
    name: "Prof. Anne Bergner",
    rolle:
      "Professorin für Grundlagen des Designs und Prototyping, Staatl. Akademie der Bildenden Künste Stuttgart",
    links: [
      { url: "https://www.abk-stuttgart.de/person/anne-bergner/", typ: "website" },
      { url: "https://www.linkedin.com/in/anne-bergner-25a89642/", typ: "linkedin" },
    ],
  },
  {
    ...ausJury2025("Prof. Lucio Blandini"),
    rolle:
      "Vorsitzender des wissenschaftlichen Beirats und Partner der Werner Sobek AG sowie Leiter des ILEK",
    links: [
      { url: "https://www.ilek.uni-stuttgart.de", typ: "website" },
      { url: "https://www.wernersobek.com", typ: "website" },
      { url: "https://www.linkedin.com/in/lucio-blandini-bba2a54/", typ: "linkedin" },
    ],
  },
  {
    name: "Joachim Bosse",
    rolle: "Künstler & Mitgründer der Werbeagentur Dojo",
    links: [
      { url: "https://joachimbosse.com", typ: "website" },
      { url: "https://www.linkedin.com/in/joachim-bosse-16a36a18b/", typ: "linkedin" },
    ],
    statement:
      "Joachim Bosse (*1983, Bukarest) ist ein deutscher Konzeptkünstler, der zwischen Berlin und Zürich lebt und arbeitet.\nBosse arbeitet mit skulpturalen, typografischen und medienübergreifenden Ansätzen und nutzt Popkultur als zeitgenössisches Material. Ausgehend von Massenmedien, Werbung und Darstellungssystemen untersucht er, wie Bilder, Symbole und Narrative zirkulieren, Bedeutung erzeugen und kulturellen wie ökonomischen Wert gewinnen.\nSein partizipatives Projekt DIKTAT untersucht, wie digitale Inhalte unsere Wahrnehmung, Aufmerksamkeit und unser Denken prägen. Es wurde 2025 am Ernst Deutsch Theater und 2026 in den Deichtorhallen Hamburg präsentiert.\nBevor er sich vollständig der Kunst widmete, war Bosse rund 15 Jahre lang Mitgründer und Kreativgeschäftsführer der Berliner Kreativagentur DOJO.\nSeine Werke befinden sich unter anderem in der Boros Collection, der Yoram Roth Collection und der Sammlung der Galerie Johann König und werden in Medien wie Monopol, brand eins, Die Zeit, ARD, Highsnobiety und Hypebeast diskutiert.",
  },
  {
    name: "Prof. Dr. rer. nat. habil. Arnd Engeln",
    rolle: "Institute for Mobility and Digital Innovation, HdM",
    links: [
      {
        url: "https://www.medienmaster.de/institute-for-mobility-and-digital-innovation-alt/",
        typ: "website",
      },
      {
        url: "https://hdm-stuttgart.de/hochschule/forschung/aktuelle-forschung-an-der-hdm/inspire/",
        typ: "website",
      },
    ],
  },
  {
    name: "Alexander Fehre",
    rolle: "Innenarchitekt, Studio Alexander Fehre GmbH",
    links: [
      { url: "https://www.alexanderfehre.de/", typ: "website" },
      { url: "https://www.linkedin.com/in/alexander-fehre/", typ: "linkedin" },
    ],
  },
  {
    ...ausJury2025("May-Britt Frank-Grosse"),
    rolle: "baunetz interior|design",
    links: [
      { url: "https://www.baunetz-id.de/", typ: "website" },
      { url: "https://www.linkedin.com/in/may-britt-frank-grosse-9136115/", typ: "linkedin" },
    ],
  },
  {
    name: "Ulrike Kunkel",
    rolle: "Stellv. Chefredakteurin AIT",
    links: [
      { url: "https://ait-xia-dialog.de/ait-home/", typ: "website" },
      { url: "https://www.linkedin.com/in/ulrike-kunkel-2a247073/", typ: "linkedin" },
    ],
  },
  {
    ...ausJury2025("Andreas Kurbos"),
    rolle: "studiokurbos GmbH",
    links: [
      { url: "https://www.kurbos.com", typ: "website" },
      { url: "https://www.linkedin.com/in/andreas-kurbos-2879027/", typ: "linkedin" },
    ],
  },
  {
    name: "Prof. Laurent Lacour",
    rolle: "Hauser Lacour GmbH",
    links: [
      { url: "https://www.hauserlacour.de/", typ: "website" },
      { url: "https://www.linkedin.com/in/prof-laurent-lacour-5740b817/", typ: "linkedin" },
    ],
  },
  {
    name: "Yijing Lu",
    rolle: "Head of Finance & Operations, Atelier Brückner",
    links: [
      { url: "https://www.atelier-brueckner.com", typ: "website" },
      { url: "https://www.linkedin.com/in/yijing-lu-677b2ab4/", typ: "linkedin" },
    ],
    statement:
      "Yijing Lu ist Architektin und Mitglied der Geschäftsleitung bei ATELIER BRÜCKNER. Ihre internationale Laufbahn führte sie von Wien über München bis nach Peking. Sie studierte Architektur an der Technischen Universität Wien und der Tongji University in Shanghai.\nSeit 2017 ist sie Teil von ATELIER BRÜCKNER und hat an zahlreichen internationalen Projekten mitgewirkt, darunter das Natural History Museum in Oslo, das Museum of the Future in Dubai und das Grand Egyptian Museum in Gizeh. Sie begegnet jeder neuen Aufgabe mit kreativen Lösungsansätzen und einer klaren Haltung zu Gestaltung und Umsetzung.\nNeben ihrer Tätigkeit bei ATELIER BRÜCKNER hält sie regelmäßig Vorträge und engagiert sie sich als Jurymitglied bei Designwettbewerben, unter anderem beim Designpreis Rheinland-Pfalz.\nBesonders am Herzen liegt ihr die Förderung junger Designtalente. Sie schätzt den frischen Blick der nächsten Generation, ihren Mut, Konventionen zu hinterfragen, und ihre Fähigkeit, mit neuen Perspektiven bestehende Denk- und Arbeitsweisen herauszufordern.\nStatement:\nIn einer Zeit, in der KI kreative Prozesse und Arbeitsweisen grundlegend verändert, ist es wichtiger denn je, junge Talente in ihrem eigenständigen kreativen Denken zu stärken, unkonventionelle Ideen zu fördern, sie zu ermutigen, Bestehendes zu hinterfragen, und den zwischenmenschlichen Austausch zu stärken.",
  },
  { name: "Eva Marguerre", rolle: "Studio Besau Marguerre" },
  {
    ...ausJury2025("Nils Holger Moormann"),
    rolle: "Nils Holger Moormann Art Direction",
    links: [
      { url: "https://nhm-ad.de/", typ: "website" },
      { url: "https://www.linkedin.com/company/nils-holger-moormann-gmbh/", typ: "linkedin" },
    ],
  },
  {
    ...ausJury2025("Johanna Neves Pimenta"),
    rolle: "Chefredakteurin md",
    links: [
      { url: "https://www.md-mag.com", typ: "website" },
      { url: "https://www.linkedin.com/in/johanna-neves-pimenta/", typ: "linkedin" },
    ],
  },
  {
    name: "Gerd Richter",
    rolle: "Key Account Manager Bauwirtschaft, NFG Gruppe",
    links: [
      { url: "https://www.nfg-gruppe.de", typ: "website" },
      { url: "https://www.linkedin.com/in/gerd-richter-758b27134/", typ: "linkedin" },
    ],
  },
  {
    name: "Hannes Riehle",
    rolle: "Geschäftsführer RIEHLE KOETH Architekten",
    links: [{ url: "https://riehlekoeth.com/de", typ: "website" }],
  },
  {
    ...ausJury2025("Dr. Katrin Schlecht"),
    rolle: "Vorstandsvorsitzende Karl Schlecht Stiftung",
    links: [{ url: "https://www.ksg-stiftung.de/katrin-schlecht_profil", typ: "website" }],
  },
  {
    name: "Carolin Schmitt",
    rolle: "Principal Researcher & Strategist PHOENIX Design",
    links: [
      { url: "https://www.phoenixdesign.com", typ: "website" },
      { url: "https://www.linkedin.com/in/carolin-schmitt-7290a3116/", typ: "linkedin" },
    ],
  },
  {
    name: "Matthias Siegert",
    rolle: "Geschäftsführer VON M",
    links: [
      { url: "https://vonm.de", typ: "website" },
      { url: "https://www.linkedin.com/in/matthias-siegert-b50aa85a/", typ: "linkedin" },
    ],
  },
  {
    ...ausJury2025("Prof. Jürgen Späth"),
    rolle: "ZHdK",
    links: [
      { url: "https://www.zhdk.ch/person/prof-juergen-spaeth-11062", typ: "website" },
      { url: "https://www.linkedin.com/in/j%C3%BCrgen-sp%C3%A4th-6557481/", typ: "linkedin" },
    ],
  },
  {
    ...ausJury2025("Prof. Andreas Uebele"),
    rolle: "büro uebele",
    links: [
      { url: "https://www.uebele.com", typ: "website" },
      { url: "https://www.linkedin.com/in/andreas-uebele-89793295/", typ: "linkedin" },
    ],
  },
  {
    name: "Julia Voigtländer",
    rolle: "German Design Council",
    links: [
      { url: "https://www.german-design-council.de", typ: "website" },
      { url: "https://www.linkedin.com/in/julia-voigtl%C3%A4nder-127a04181/", typ: "linkedin" },
    ],
  },
];

export const jahrgaenge = ["2025", "2023", "2021", "2019"];

// Echte Kennzahlen des Jahrgangs 2025
export const kennzahlen = [
  { wert: "250+", label: "Einreichungen 2025" },
  { wert: "25", label: "Preisträger:innen 2025" },
  { wert: "5", label: "Kategorien" },
  { wert: "2.000 €", label: "je 1. Preis" },
];

export const karlSchlechtText =
  "Die Karl Schlecht Stiftung ist eine gemeinnützige Stiftung mit Fokus auf „Good Leadership“. Ihre Leitidee ist die Verbesserung von Führung in Business und Gesellschaft durch humanistische Werte. Sie fördert die ganzheitliche, wertebasierte Persönlichkeitsentwicklung junger Menschen und angehender Führungskräfte – derzeit rund 100 Fremdprojekte sowie eigene Projekte mit jährlich etwa 8 Millionen Euro. Gegründet wurde die Stiftung 1998 von Dipl.-Ing. Karl Schlecht, dem Gründer des Betonpumpenherstellers Putzmeister. Mit ihrer Unterstützung wurde aed neuland 2025 bereits zum zehnten Mal ausgelobt.";

// Echtes Pressekit (Dateien der Bestands-Website)
export const presseKit = [
  {
    titel: "Pressemitteilung Preisverleihung 2025",
    typ: "PDF, 0,4 MB",
    url: "/downloads/neuland-2025-pressemitteilung.pdf",
  },
  {
    titel: "Banner quadratisch, Farbe (PNG, RGB)",
    typ: "PNG, 42 KB",
    url: "/bilder/presse/aed-neuland-square-color.png",
  },
  {
    titel: "Banner quer mit Jahreszahl (JPG, RGB)",
    typ: "JPG, 1,1 MB",
    url: "/bilder/presse/aed-neuland-banner-2025.jpg",
  },
  {
    titel: "Anzeige DIN quer, schmal (PDF, CMYK)",
    typ: "PDF, 0,9 MB",
    url: "/downloads/neuland-anzeige-dinquer-schmal.pdf",
  },
  {
    titel: "Anzeige DIN quer (PDF, CMYK)",
    typ: "PDF, 0,9 MB",
    url: "/downloads/neuland-anzeige-dinquer.pdf",
  },
  {
    titel: "Anzeige groß, Hochformat (PDF, CMYK)",
    typ: "PDF, 0,7 MB",
    url: "/downloads/neuland-anzeige-form-gross.pdf",
  },
];
