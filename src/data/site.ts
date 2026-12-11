// Inhalte aus dem Crawl von aed-stuttgart.de (Stand 28.07.2026).
// Personen, Statements, Events und Partner sind Originalinhalte der Bestands-Website.

export const kontakt = {
  name: "aed stuttgart e.V.",
  strasse: "Olgastraße 138",
  plz: "70180",
  ort: "Stuttgart",
  telefon: "+49 160 8894377",
  telefonHref: "+491608894377",
  email: "iris.enderle@aed-stuttgart.de",
  geschaeftsstelle: "Iris Enderle",
  geschaeftsstelleRolle: "Office-Management",
  zeiten: "Geschäftszeiten 09:00 bis 18:00 Uhr\nBesuche bitte anmelden.",
};

/**
 * Die Auftritte des Vereins in den sozialen Netzwerken.
 *
 * Eine Quelle für die Fußzeile und für `sameAs` in den strukturierten Daten.
 * Lagen die Adressen an zwei Stellen, liefen sie früher oder später
 * auseinander – und `sameAs` ist genau die Angabe, an der Suchmaschinen den
 * Verein über Seitengrenzen hinweg wiedererkennen.
 *
 * Die Adressen stehen so auch in der Datenschutzerklärung.
 *
 * LinkedIn läuft als persönliches Profil statt als Unternehmensseite: dort
 * liegen sämtliche Beiträge. Die Unternehmensseite unter
 * /company/aed-stuttgart-e-v hat eine Handvoll Follower und wird nicht
 * bespielt – sie ist nicht die richtige Adresse.
 */
export const soziales = {
  instagram: "https://www.instagram.com/aed_stuttgart/",
  linkedin: "https://www.linkedin.com/in/aed-stuttgart-e-v-421977101",
  facebook: "https://www.facebook.com/aedStuttgart",
} as const;

export const eventFormate = [
  "Vortrag",
  "Führung",
  "aed Drinks",
  "jung & hungrig",
  "Fest",
  "Film",
] as const;

export type EventItem = {
  slug: string;
  titel: string;
  datum: string; // ISO
  /**
   * Letzter Tag bei mehrtägigen Formaten (Ausstellung, Reihe, Fest über ein
   * Wochenende), ISO. Ohne Angabe gilt `datum` als einziger Tag. Startseite
   * und Programm führen den Termin bis einschließlich dieses Tages unter den
   * anstehenden – sonst fiele eine laufende Ausstellung am zweiten Tag ins
   * Archiv.
   */
  datumEnde?: string;
  uhrzeit?: string;
  ort: string;
  format: (typeof eventFormate)[number];
  teaser: string;
  text: string;
  anmeldung?: string;
};

/**
 * Laufzeit des aed STUDIO in der Christophstr. 6.
 *
 * Startseite und Programm zeigen den Studio-Block nur, solange die Ausstellung
 * läuft; danach fällt er von allein weg. Für die nächste Ausstellung hier die
 * neuen Daten eintragen – an zwei Stellen im Code muss dafür nichts geändert
 * werden, auch die angezeigten Datumszeilen hängen an diesen Werten.
 */
export const aedStudio = {
  von: "2026-12-05",
  bis: "2027-02-28",
} as const;

export const events: EventItem[] = [
  {
    slug: "jung-und-hungrig-hand",
    titel: "jung & hungrig: zu Gast bei H A N D",
    datum: "2026-12-16",
    uhrzeit: "19:00–21:00",
    ort: "H A N D, Stuttgart",
    format: "jung & hungrig",
    teaser:
      "Zu Gast bei H A N D: Das interdisziplinäre Designstudio von Valentin Alisch, Niklas Berlec und Tobias Hönow gibt Einblicke in seine experimentierfreudige Gestaltung.",
    text: "Diesmal sind wir zu Gast bei H A N D. Das interdisziplinäre Designstudio wurde 2021 von Valentin Alisch, Niklas Berlec und Tobias Hönow gegründet. Die drei Absolventen der ABK Stuttgart gestalten visuelle Identitäten, Bücher, Printmedien und digitale Auftritte für Kund:innen aus Architektur, Kunst, Design und Wirtschaft. Für ihren experimentierfreudigen Umgang mit Typografie, Gestaltung und Produktion haben sie bereits zahlreiche nationale und internationale Auszeichnungen erhalten.\n\njung & hungrig ist mehr als ein Studiobesuch: Wir wollen Brücken bauen zwischen Nachwuchs und Profis, Erfahrungen teilen, Kontakte knüpfen und neue Perspektiven eröffnen. Besonders willkommen sind alle, die ihr Wissen, ihre Erfahrung oder ihr Netzwerk einbringen möchten. Und natürlich alle, die neugierig sind auf frische Ideen und spannende Köpfe!\n\nDie Veranstaltungsreihe wird mit freundlicher Unterstützung des Förderprogramms „Creative Connection“ der Wirtschaftsförderung der Stadt Stuttgart ermöglicht.",
    anmeldung:
      "https://eventfrog.de/de/p/kurse-seminare/kunst-kultur/jung-hungrig-zu-gast-bei-hand-international-stuttgart-7530693118632416419.html",
  },
  {
    slug: "jung-und-hungrig-milena-romero",
    titel: "jung & hungrig: zu Gast bei Milena Romero",
    datum: "2026-12-07",
    ort: "Stuttgart",
    format: "jung & hungrig",
    teaser:
      "Milena Romero öffnet ihre Türen und gibt einem kleinen Gästekreis Einblicke in ihr Werk – mit anschließendem Get Together.",
    text: "Geboren in Venezuela, aufgewachsen in Kolumbien, ausgebildet in Mexiko und in Stuttgart zu Hause: Milena Romeros Entwürfe sind so facettenreich wie ihr Lebenslauf. Ob Möbel oder ganze Interiors – ihre Arbeiten verbinden Komplexität und Präzision mit Wärme, Liebe zum Detail mit einem Augenzwinkern. Statt auf laute Effekte setzt Romero auf eine ruhige Gestaltung treu ihrem Leitsatz: „true luxury is quite“.\n\nAm 7. Dezember öffnet die Designerin für die aed-Reihe „jung&hungrig“ ihre Türen und gibt einem kleinen Gästekreis Einblicke in ihr Werk. In intimer Runde können wir in ihr Werk eintauchen - und im Anschluss, wie üblich, bei einem leckeren Get Together den Abend ausklingen lassen.\n\nFair sein: „jung&hungrig“ ist immer schnell ausgebucht. Bitte sichert nur ein Ticket, wenn ihr 100% sicher seid, dass ihr kommen könnt.",
  },
  {
    slug: "erinnerungskultur-im-oeffentlichen-raum",
    titel: "Erinnerungskultur im öffentlichen Raum",
    datum: "2026-12-09",
    uhrzeit: "19:00–21:00",
    ort: "Hospitalhof Stuttgart, Büchsenstraße 33",
    format: "Vortrag",
    teaser:
      "Reihe „Grenzen überwinden“: Wie wird das Gestern im Heute sichtbar – und welche Rolle spielen Kunst, Architektur und Gestaltung?",
    text: "Die Grenze zwischen Gegenwart und Vergangenem ist fließend. Erinnerungen und Relikte sind allgegenwärtig, aber nicht immer können oder wollen wir sie sehen. Wie kann das Gestern im Heute sichtbar gemacht werden? Und welche Rolle spielen hierbei Kunst, Architektur und Gestaltung? Konkrete Projekte werden vorgestellt und diskutiert: der Birkenkopf als Erinnerungszeichen, die Konzeption und Architektur der Gedenkstätte »Zeichen der Erinnerung« an den Gleisen im Inneren Nordbahnhof, die künstlerische Intervention als Element der Erinnerungskultur. Referent:innen: Giuliana Fronte (Institut für Grundlagen moderner Architektur und Entwerfen (IGmA) der Universität Stuttgart), Nikolaus Koliusis (freier Künstler), Prof. Ole Saß (Gedenkstätte Zeichen der Erinnerung e. V.), Franziska Weber (Koordinationsstelle Erinnerungskultur der Stadt Stuttgart). Eine Kooperationsveranstaltung des aed e.V. mit dem Internationalen Zentrum für Kultur- und Technikforschung der Universität Stuttgart (IZKT) und dem Evangelischen Bildungszentrum Hospitalhof Stuttgart.",
    anmeldung:
      "https://eventfrog.de/de/p/fuehrungen-vortraege/geschichte-gesellschaft/erinnerungskultur-im-oeffentlichen-raum-stuttgart-7531343084841360111.html",
  },
  {
    slug: "barrierefreie-leitsysteme",
    titel: "Vom Trennen und Verbinden – barrierefreie Leitsysteme",
    datum: "2026-10-21",
    uhrzeit: "19:00–21:00",
    ort: "Hospitalhof Stuttgart, Büchsenstraße 33",
    format: "Vortrag",
    teaser:
      "Auftakt der Reihe „Grenzen überwinden“: Was hilft Menschen, sich zu orientieren – und was steht im Weg?",
    text: "Grenzen prägen unser Leben. Sie sind allgegenwärtig, zwischen Ländern, Menschen, Systemen oder Sprachen. In einigen Fällen bieten sie Schutz und Orientierung. In vielen anderen trennen sie. Durch die Definition von Grenzen werden Unterschiede und Differenzen festgeschrieben, oft im wahrsten Sinne des Wortes in Zement gegossen. In dieser Veranstaltungsreihe befassen wir uns mit Grenzen in unterschiedlichen Bereichen. Das Spektrum reicht dabei weit: Es geht um Barrierefreiheit, um den Umgang mit der Vergangenheit, um die Zukunft des Wohnens und um die unsichtbaren Grenzen in unseren Köpfen. Im Mittelpunkt steht dabei immer die Frage: Wie können sie überwunden werden? Wie können Gestaltung und Kommunikation dabei helfen? Welche Grenzen sind uns bekannt – und welche haben wir bisher noch gar nicht richtig wahrgenommen? Der erste Abend unserer Reihe „Grenzen überwinden“ widmet sich der Frage, was Menschen hilft, sich in einem Raum, einer Stadt oder einer Fülle an Informationen zu orientieren. Was ist dienlich, was hinderlich? An diesem Abend wollen wir die unterschiedlichen Herausforderungen beleuchten, denen sich Gestalterinnen und Gestalter dabei stellen müssen. Wie lassen sich diese am besten meistern? Und was sagen eigentlich die Nutzerinnen und Nutzer dazu? Referent:innen: Luk Bornhak (Inkluencer), Torsten Karl (typenraum gmbH & co. KG), Prof. Dipl.-Ing. Irene Lohhaus (TU Dresden), Thomas Mann (Inklusionsbeauftragter, Evangelische Landeskirche in Württemberg). Moderation: Dr. Frank Heinlein (aed e.V.). Eine Kooperationsveranstaltung des aed e.V. mit dem Internationalen Zentrum für Kultur- und Technikforschung der Universität Stuttgart (IZKT) und dem Evangelischen Bildungszentrum Hospitalhof Stuttgart. Eintritt gratis – bitte anmelden.",
    anmeldung:
      "https://eventfrog.de/de/p/fuehrungen-vortraege/vortrag/vom-trennen-und-verbinden-barrierefreie-leitsysteme-7511799140579318257.html",
  },
  {
    slug: "fassaden-beschreiben",
    titel: "Fassaden beschreiben – Kunst im öffentlichen Raum",
    datum: "2026-10-01",
    uhrzeit: "18:00–20:00",
    ort: "Freie Tanz- und Theaterszene Stuttgart, Kriegsbergstraße 30",
    format: "Vortrag",
    teaser:
      "Eine Fassade kann viel – aber kann sie auch erzählen? Claude Horstmann über ihre Arbeit „about architecture“.",
    text: "Eine Fassade kann viel – aber kann sie auch erzählen? Wir denken: ja. Wie genau das geht, wollen wir uns bei diesem Event näher anschauen. Gemeinsam mit der Künstlerin Claude Horstmann schauen wir uns ihre Arbeit „about architecture“ in der Kriegsbergstraße an – eine sprachlich-zeichnerische Intervention, bei der zehn Wörter direkt auf die steinverkleidete Fassade gesetzt wurden. Architektur und Text treten dabei in einen unmittelbaren Dialog: Aus der Nähe wird gelesen, aus der Distanz betrachtet. Im anschließenden Talk gibt Claude Horstmann Einblicke in ihr künstlerisches Vorgehen und spricht über die Entstehung der Arbeit, von der ersten Idee über Konzeption und Planung bis zur Realisierung im öffentlichen Raum. Was bedeutet es, für einen konkreten Ort zu arbeiten? Wie verändert sich eine künstlerische Arbeit durch ihre Umgebung? Und wie viel Architektur steckt eigentlich in Kunst – und umgekehrt? Claude Horstmann, geboren 1960 in Minden, studierte Kunstwissenschaft und Bildhauerei in Osnabrück und Stuttgart. Sie lebt und arbeitet in Stuttgart und Marseille. In ihren Arbeiten verbindet sie Skulptur, Zeichnung, Text und Performance und beschäftigt sich immer wieder mit Sprache, Raum und den Spuren menschlicher Präsenz. Anschließend lassen wir den Abend bei Getränken und guten Gesprächen ausklingen. Moderation: Sara Dahme (aed e.V.). Eintritt inklusive Drinks und Snacks: 8 € für Mitglieder, 12 € für Gäste.",
  },
  {
    slug: "hoelderlinhaus",
    titel: "aed on Tour – ein Besuch im Hölderlinhaus",
    datum: "2026-09-27",
    uhrzeit: "15:00–17:00",
    ort: "Hölderlinhaus, Nordheimer Straße 5, Lauffen am Neckar",
    format: "Führung",
    teaser: "Architektur. Literatur. Und ein Haus mit Geschichte.",
    text: "Wir machen uns auf den Weg nach Lauffen am Neckar und schauen uns das Hölderlinhaus genauer an – gemeinsam mit Matthias Siegert vom Stuttgarter Büro VON M, das die Sanierung umgesetzt hat. Anlässlich des 250. Geburtstags von Friedrich Hölderlin wurde sein Geburtshaus zu einem Museum umgebaut und um einen Neubau ergänzt. Dabei ging es um weit mehr als die Sanierung eines denkmalgeschützten Gebäudes: Bestand, Neubau und Ausstellungsgestaltung wurden als zusammenhängende Aufgabe gedacht. Wie lässt sich ein historischer Ort zeitgemäß weiterbauen? Wie treffen Denkmalpflege, Architektur, Ausstellung und Möbeldesign aufeinander? Und wie wird Architektur selbst zum Teil einer atmosphärischen Inszenierung? Bei der speziell für den aed arrangierten Führung gibt Matthias Siegert Einblicke in die Planung und Umsetzung des Projekts und nimmt uns mit hinter die Kulissen – vom Umgang mit dem historischen Bestand über die Erweiterung bis zur Ausstellungskonzeption. Anschließend lassen wir den gemeinsamen Ausflug bei Wein und Snack gemütlich ausklingen. Moderation: Sara Dahme (aed e.V.). Eintritt inklusive Drinks und Snack: 8 € für Mitglieder, 12 € für Gäste.",
  },
  {
    slug: "sommerfest-2026",
    titel: "aed Sommerfest – Räume für alle!",
    datum: "2026-09-17",
    uhrzeit: "18:00–22:00",
    ort: "Circuleum, Stuttgart",
    format: "Fest",
    teaser:
      "Wir feiern gemeinsam mit mätsch im Circuleum Stuttgart – Netzwerken und Austauschen in spätsommerlicher Atmosphäre.",
    text: "Unser Thema: Räume für alle! In offener, spätsommerlicher Atmosphäre laden wir zum Netzwerken und Austauschen ein. Im Fokus stehen Orte, die allen offenstehen: unentgeltlich, im Freien, ohne Hindernisse. Wir wollen diesem Thema mehr Aufmerksamkeit schenken und gemeinsam Bewusstsein schaffen – denn nur durch engeren Zusammenhalt, Begegnung und gemeinsames Wirken entsteht das Vertrauen, das unsere Gesellschaft braucht, um Verantwortung für eine gesunde Zukunft zu übernehmen.",
    anmeldung:
      "https://eventfrog.de/de/p/fuehrungen-vortraege/symposium/aed-x-maetsch-sommerfest-7483504099096298561.html",
  },
  {
    slug: "brenzkirche-iba27",
    titel: "Baustellenbesuch Brenzkirche – ein IBA'27-Projekt",
    datum: "2026-07-24",
    uhrzeit: "17:00–19:00",
    ort: "Brenzkirche, Stuttgart (bei der Weissenhofsiedlung)",
    format: "Führung",
    teaser:
      "Hinter einer mehrfach überformten Fassade verbirgt sich eines der spannendsten Umbauprojekte Stuttgarts.",
    text: "Unweit der Weissenhofsiedlung verbirgt sich hinter einer mehrfach überformten Fassade eines der spannendsten Umbauprojekte Stuttgarts: die Brenzkirche. 1933 im Stil der Neuen Sachlichkeit als offenes Gemeindehaus errichtet, wurde sie auf Druck der Nationalsozialisten traditionalistisch umgestaltet – Nachkriegsumbauten verfestigten das unharmonische Erscheinungsbild zusätzlich. Beim Baustellenbesuch erleben wir, wie das Gebäude im Rahmen der IBA'27 neu gedacht wird.",
    anmeldung:
      "https://eventfrog.de/de/p/fuehrungen-vortraege/fuehrung/baustellenbesuch-brenzkirche-ein-iba-27-projekt-748210",
  },
  {
    slug: "recycling-karle",
    titel: "Zu Besuch bei Recycling Karle",
    datum: "2026-07-22",
    uhrzeit: "19:00–21:00",
    ort: "Recycling Karle, Region Stuttgart",
    format: "Führung",
    teaser: "Baustoffe neu denken. Ressourcen neu bewerten.",
    text: "Was passiert eigentlich mit Baumaterialien, wenn ein Gebäude zurückgebaut wird? Welche Baustoffe lassen sich wiederverwenden – und wo liegen die größten Herausforderungen? Welche Trends lassen sich gerade in der Baustoffindustrie ausmachen und welche Rolle spielt Nachhaltigkeit? Diesen Fragen gehen wir beim Besuch vor Ort nach.",
    anmeldung:
      "https://eventfrog.de/de/p/fuehrungen-vortraege/firmenvortrag/recycling-nachhaltiges-bauen-ein-besuch-bei-karle",
  },
  {
    slug: "3d-druck-wohin-geht-die-reise",
    titel: "3D-Druck – wohin geht die Reise?",
    datum: "2026-07-16",
    uhrzeit: "19:00–21:00",
    ort: "Material Bank Studio, Stuttgart",
    format: "Vortrag",
    teaser:
      "Ein Abend des aed und der 3D Pioneers Challenge über additive Fertigung, neue Materialien und intelligente Technologien.",
    text: "Wie verändern additive Fertigung, neue Materialien und intelligente Technologien die Welt von Architektur, Design und Konstruktion? Diesen Fragen widmet sich dieser besondere Abend vom aed e.V. und der 3D Pioneers Challenge im Material Bank Studio Stuttgart.",
    anmeldung:
      "https://eventfrog.de/de/p/fuehrungen-vortraege/vortrag/3d-druck-wohin-geht-die-reise-7476305864866933955.html",
  },
  {
    slug: "papierkunst-preview-waiblingen",
    titel: "Zeichnung und Papierkunst – Preview für den aed",
    datum: "2026-07-14",
    uhrzeit: "17:30–20:00",
    ort: "Galerie Stihl Waiblingen / Galerie im Kameralamt",
    format: "Führung",
    teaser:
      "Exklusive Preview: die Entstehung zeitgenössischer Kunst und einer Ausstellung aus nächster Nähe.",
    text: "Die künstlerischen Ergebnisse der Künstlerresidenz werden vom 25. Juli bis 18. Oktober 2026 in der Galerie Stihl Waiblingen und in der Galerie im Kameralamt präsentiert. Bei einer exklusiven Preview für den aed haben wir die seltene Möglichkeit, noch vor der Vernissage die Entstehung zeitgenössischer Kunst und die Entwicklung einer Ausstellung aus nächster Nähe mitzuerleben.",
  },
  {
    slug: "gruener-bauen-geht-doch",
    titel: "Grüner bauen? Geht doch!",
    datum: "2026-07-02",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Stuttgarter Wissenschaftsfestival trifft Klima-Innovationsfonds: Positives aus der gebauten Umwelt.",
    text: "Klimawandel, Ressourcenschwund, explodierende Kosten – angesichts all der schlechten Nachrichten könnte man fast die Lust auf Zukunft verlieren. Muss aber nicht sein: Es gibt auch viel Positives zu berichten, auch in Stuttgart, sogar im Bereich der gebauten Umwelt. Unser Abend verbindet das Stuttgarter Wissenschaftsfestival mit einem After-Work-Ausklang, die Projekte des Stuttgarter Klima-Innovationsfonds mit einem Fokus auf Gebäude und Stadtgrün sowie die Stadtverwaltung mit dem Netzwerk des aed.",
    anmeldung:
      "https://eventfrog.de/de/p/fuehrungen-vortraege/vortrag/gruener-bauen-geht-doch-7473074872345713854.html",
  },
  {
    slug: "aed-drinks-x-ecotrii",
    titel: "aed Drinks x ecotrii",
    datum: "2026-07-01",
    uhrzeit: "18:00–21:00",
    ort: "Stuttgart",
    format: "aed Drinks",
    teaser:
      "Rosa Pöttinger präsentiert ihr mobiles Begrünungsmodul für urbane Räume – wir testen direkt vor Ort.",
    text: "Lust auf frische Ideen für die Stadt von morgen? Rosa Pöttinger präsentiert ihr innovatives mobiles Begrünungsmodul für urbane Räume. Der ecotrii, gefördert vom Stuttgarter Klima-Innovationsfonds, sorgt für mehr Grün, weniger Hitze und ein besseres Mikroklima in unseren Städten – nachhaltig, ressourcenschonend und wirtschaftlich.",
    anmeldung:
      "https://eventfrog.de/de/p/fuehrungen-vortraege/business-treff/aed-drinks-x-ecotrii-7473362797771901085.html",
  },
  {
    slug: "haus-des-tourismus",
    titel: "Blickfang am Marktplatz: das Haus des Tourismus",
    datum: "2026-06-23",
    uhrzeit: "18:00–20:00",
    ort: "Haus des Tourismus, Marktplatz Stuttgart",
    format: "Führung",
    teaser:
      "Vom Modehaus Breitling zum neuen Stadtbaustein – umgebaut von asp Architekten und Ippolito Fleitz Group.",
    text: "Wo über viele Jahre gediegene Herrenmode verkauft wurde, findet sich nun Stuttgarts neues Haus des Tourismus. Das ehemalige Modehaus Breitling wurde von den Stuttgarter Büros asp Architekten und Ippolito Fleitz Group grundlegend umgestaltet – bei weitgehendem Erhalt der historischen Bausubstanz. Transparente Fassaden und Glaswände im Inneren schaffen eine helle Atmosphäre; die neue Dachterrasse und die Rooftopbar bieten einen ungewohnten Blick auf die Innenstadt.",
    anmeldung:
      "https://eventfrog.de/de/p/fuehrungen-vortraege/fuehrung/blickfang-am-marktplatz-das-haus-des-tourismus-7470371",
  },
  {
    slug: "sammlung-amann",
    titel: "Verborgenes Juwel – die Sammlung Amann",
    datum: "2026-06-11",
    uhrzeit: "19:00–20:00",
    ort: "Galerie Sammlung Amann, Stuttgart",
    format: "Führung",
    teaser:
      "Unser diesjähriger Galerie-Termin: ein Projektraum für Kunst und Design zwischen Moderne und Gegenwart.",
    text: "Stuttgart gilt nicht zufällig als „Stadt der Galerien“ – mehr als 50 Ausstellungsorte bereichern die Kunstlandschaft. Grund genug für den aed, einige dieser kulturellen Hotspots näher zu betrachten. Die Galerie Sammlung Amann versteht sich als Projektraum für Kunst und Design sowie als Plattform für künstlerische Positionen – aus der eigenen Sammlung wie von Gästen. Der Projektraum vereint Positionen der Moderne und der klassischen Moderne mit zeitgenössischen Künstler:innen.",
    anmeldung:
      "https://eventfrog.de/de/p/kunst-ausstellungen/ausstellung/verborgenes-juwel-die-sammlung-amann-746033776669545",
  },
  {
    slug: "curious-career-club",
    titel: "The Curious Career Club – Agenturen, Talente & Perspektiven",
    datum: "2026-06-10",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Experience Design wird zum entscheidenden Faktor – ein Abend über das neue Spielfeld für Talente, Studios und Agenturen.",
    text: "Die Kreativbranche hat sich verändert und Experience Design wird zum entscheidenden Faktor – nicht nur für Marken. In einer Welt voller Content entsteht Relevanz nicht mehr allein durch Sichtbarkeit, sondern durch Verbindungen. Mit „The Smart & The Curious“ entsteht eine Plattform, die den Bereich Experience Design sichtbar macht. Gemeinsam mit dem aed wird der Abend zum „Curious Career Club“.",
    anmeldung:
      "https://eventfrog.de/de/p/fuehrungen-vortraege/business-treff/the-curious-career-club-agenturen-talente-perspe",
  },
  {
    slug: "aed-drinks-vins",
    titel: "aed Drinks im Vins",
    datum: "2026-04-29",
    uhrzeit: "18:00–20:00",
    ort: "Vins, Stuttgart-Mitte",
    format: "aed Drinks",
    teaser:
      "An wechselnden Orten laden wir zum lockeren Austausch – offen für alle, Freund:innen willkommen.",
    text: "Wir wollen ins Gespräch kommen: Welche Themen interessieren euch, welche Projekte stehen an, was bewegt Stuttgart? An wechselnden Orten laden wir zum lockeren „aed Drinks“ ein. Wir starten im Herzen Stuttgarts: im Vins. Sebastian Werning betreibt nicht nur das Restaurant „Im Künstlerhaus“, sondern auch den coolsten Weinladen der Innenstadt.",
  },
  {
    slug: "groundbreaking-future",
    titel: "Groundbreaking Future – Startups der Baubranche",
    datum: "2026-04-22",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Der Abend mit den GROUNDBREAKERS: Startups stellen ihre Innovationen für das Bauen von Morgen vor.",
    text: "Nachhaltige Lösungen, die das Bauen auf den Kopf stellen und die Transformation möglich machen: Der Abend mit den GROUNDBREAKERS gibt Einblicke in die Arbeit als Accelerator, und Startups stellen ihre Innovationen für das Bauen von Morgen vor.",
    anmeldung:
      "https://eventfrog.de/de/p/wissenschaft-und-technik/groundbreaking-future-startups-der-baubranche-7447738524038",
  },
  {
    slug: "bauen-in-zeiten-des-klimawandels",
    titel: "Für eine bessere Welt: Bauen in Zeiten des Klimawandels",
    datum: "2026-04-14",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Abschluss der Reihe: Was ist möglich, was ist Best Practice – und was kann jede:r selbst tun?",
    text: "Architekt:innen und andere Planende haben eine besondere Verantwortung, wenn es um die Frage geht, wie wir unsere Gesellschaft vor den Folgen des Klimawandels schützen können. Beim Abschluss unserer Veranstaltungsreihe fragen wir: Welche Konzepte werden bereits erfolgreich umgesetzt, welche Ideen werden gerade entwickelt – und was kann (und sollte) jede:r von uns tun, um die Erde kommenden Generationen in einem besseren Zustand zu hinterlassen?",
    anmeldung:
      "https://eventfrog.de/de/p/fuehrungen-vortraege/vortrag/fuer-eine-bessere-welt-bauen-in-zeiten-des-klimawandels",
  },
  {
    slug: "e-1027-eileen-gray",
    titel: "E.1027 – Eileen Gray und das Haus am Meer",
    datum: "2026-04-08",
    uhrzeit: "20:00–22:00",
    ort: "Arthaus Kino, Stuttgart",
    format: "Film",
    teaser:
      "Filmabend mit Podiumsdiskussion über eine der wichtigsten Architektinnen des frühen 20. Jahrhunderts.",
    text: "Eileen Gray gehörte zu den wichtigsten Architektinnen und Designerinnen des frühen 20. Jahrhunderts. 1929 baute sie sich ein Refugium an der Côte d’Azur – E.1027, ein diskretes, avantgardistisches Meisterwerk. Der Film, den wir in Kooperation mit dem Stuttgarter Haus für Film und Medien präsentieren, erzählt von der Macht des weiblichen Ausdrucks – und dem Wunsch der Männer, ihn zu kontrollieren. Im Anschluss beleuchten wir in einer Podiumsdiskussion die Herausforderungen von Gestalterinnen damals und heute.",
    anmeldung: "https://arthaus-kino.de/hfmxarthaus/",
  },
  {
    slug: "areal-sued",
    titel: "Kreatives Stuttgart – Standortentwicklung im Bestand: Areal Süd",
    datum: "2026-03-19",
    uhrzeit: "19:00–21:00",
    ort: "Tübinger Straße, Stuttgart-Süd",
    format: "Vortrag",
    teaser:
      "Wie baut man einen kreativen Standort im Bestand? Über 100 Kreativschaffende rund um die Tübinger Straße.",
    text: "Rund um die Tübinger Straße arbeiten bereits über 100 Kreativschaffende aus den verschiedenen Teilbranchen der Kultur- und Kreativwirtschaft. Wie baut man einen kreativen Standort im Bestand? Wie schafft man gemeinsame Identität, Austausch und Synergien – nach dem Motto „Kochen mit dem, was im Kühlschrank ist“, mit vorhandenen Räumen, Akteur:innen, Kompetenzen und Beziehungen?",
    anmeldung:
      "https://www.eventbrite.de/e/kreatives-stuttgart-standortentwicklung-im-bestand-das-projekt-areal-sud-tickets-1984860042819",
  },
  {
    slug: "jung-und-hungrig-johannes-breuer",
    titel: "jung & hungrig spezial: zu Gast bei Johannes Breuer",
    datum: "2026-03-04",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "jung & hungrig",
    teaser:
      "Unsere Reihe für aufstrebende Studios – diesmal in Kooperation mit der Designmesse BLICKFANG.",
    text: "Stuttgart ist eine heimliche Kreativmetropole – doch neben all den Namen mit internationaler Strahlkraft haben es junge Studios umso schwerer, aufzufallen. Das ändern wir mit unserer Veranstaltungsreihe „jung & hungrig“: Mit freundlicher Unterstützung des Förderprogramms „Creative Connection“ der Stadt Stuttgart besuchen wir aufstrebende Büros – diesmal in Kooperation mit der internationalen Designmesse BLICKFANG.",
    anmeldung:
      "https://www.eventbrite.de/e/jung-hungrig-spezial-zu-gast-bei-johannes-breuer-tickets-1983728085103",
  },
  {
    slug: "jung-und-hungrig-haus-otto",
    titel: "jung & hungrig: Haus Otto",
    datum: "2026-02-03",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "jung & hungrig",
    teaser:
      "Wir besuchen aufstrebende Büros der Region – gefördert von „Creative Connection“ der Stadt Stuttgart.",
    text: "Stuttgart ist eine heimliche Kreativmetropole – doch neben all den Namen mit internationaler Strahlkraft haben es junge Studios umso schwerer, aufzufallen. Mit freundlicher Unterstützung des Förderprogramms „Creative Connection“ der Stadt Stuttgart besuchen wir aufstrebende Büros.",
    anmeldung: "https://www.eventbrite.de/e/jung-hungrig-haus-otto-tickets-1982455479706",
  },
  {
    slug: "zero-riehle-koeth",
    titel: "Bauen neu gedacht – ZERO.",
    datum: "2026-01-21",
    uhrzeit: "19:00–21:00",
    ort: "ZERO., Stuttgart-Möhringen",
    format: "Führung",
    teaser: "Architekturführung durch den kreislauffähigen Holz-Modulbau des Büros Riehle Köth.",
    text: "Über Nachhaltigkeit, Innovation und modulares Bauen wird viel geredet. Was aber passiert, wenn die schöne Theorie in die raue Wirklichkeit von Kosten, Termindruck und „Stand der Technik“ überführt werden muss? Mit dem Neubau „ZERO.“ des Stuttgarter Büros Riehle Köth gibt es ein überzeugendes Beispiel: Mit einer innovativen, kreislauffähigen Holz-Modulbauweise und langlebigen, wartungsarmen Energie- und Techniklösungen minimiert ZERO. seinen CO₂-Ausstoß in Herstellung und Betrieb.",
  },
  {
    slug: "aed-drinks-book-club-edition",
    titel: "aed drinks: Book Club Edition",
    datum: "2026-09-15",
    uhrzeit: "17:30–20:00",
    ort: "Burkhardt Leitner Modular Spaces, Olgastr. 138, 70180 Stuttgart",
    format: "aed Drinks",
    teaser:
      "Der Sommer ist noch lange nicht vorbei – aber unsere Veranstaltungspause schon! Wer den Tag bei einem kühlen Getränk und interessanten Gesprächen über die Bedeutung von …",
    text: "Der Sommer ist noch lange nicht vorbei – aber unsere Veranstaltungspause schon! Wer den Tag bei einem kühlen Getränk und interessanten Gesprächen über die Bedeutung von Büchern für gute Gestaltung ausklingen lassen will, ist bei der nächsten Ausgabe unserer „aed drinks“ genau richtig: Am 15.09.2026 treffen wir uns in den Räumen von Burkhardt Leitner (die zugleich auch unsere Geschäftsstelle sind…) zu einem Gespräch mit zwei renommierten Verlegerinnen, die über viele Jahre Bücher über Architektur, Engineering und Design (nicht nur) aus Stuttgart herausgebracht haben: Dr. Petra Kiedaisch und Bettina Klett von av edition. Hinzu kommt ein Überraschungsgast von einem kleinen, aber feinen Kunstbuch-Verlag aus der unmittelbaren Nachbarschaft... Für uns ist dieser Abend nicht nur eine gute Gelegenheit zum Wiedersehen nach der Sommerpause. Wir wollen ihn auch nutzen, um av edition für die jahrelange Unterstützung unserer Arbeit durch wunderschöne Buchgeschenke für unsere Referentinnen und Referenten zu danken. Und damit dieser Abend für alle Teilnehmer:innen ganz besonders wird, gibt es diesmal für alle Gäste ein besonderes Präsent aus der Kollektion des Verlags… Lasst Euch überraschen! Unser Programm für Dienstag, den 15.09.206: 17:30 – 18:00: Ankunft 18:00 – 18:30: Gespräch und offener Austausch über Gegenwart und Zukunft des Verlagswesens: Welche Bedeutung haben Bücher aktuell – und ",
  },
  {
    slug: "biodiversitaet-begruenung-geometrien-nachhaltigkeit-im-staed",
    titel: "Biodiversität, Begrünung, Geometrien: Nachhaltigkeit im Städtebau",
    datum: "2025-12-02",
    uhrzeit: "19:00–21:00",
    ort: "Hospitalhof Stuttgart, Büchsenstr. 33, 70174 Stuttgart",
    format: "Vortrag",
    teaser:
      "Wenn es um Nachhaltigkeit in der gebauten Umwelt geht, wird in vielen Fällen noch immer hauptsächlich über einzelne Gebäude geredet. Allzu oft steht dabei einzig und …",
    text: "Wenn es um Nachhaltigkeit in der gebauten Umwelt geht, wird in vielen Fällen noch immer hauptsächlich über einzelne Gebäude geredet. Allzu oft steht dabei einzig und allein der Energieverbrauch im Gebäudebetrieb im Fokus. Ein Umstand, dem wir dringend begegnen müssen, denn die Zukunftsfähigkeit unserer Städte geht uns alle an. Gerade auf der Ebene des Städtebaus gibt es viele Möglichkeiten zum Schutz vor den Folgen des Klimawandels. Dazu werden drei beispielhafte Konzepte vorgestellt, die zeigen, was heute schon möglich ist.",
  },
  {
    slug: "gebaute-firmenphilosophie-ein-besuch-bei-gustav-epple",
    titel: "Gebaute Firmenphilosophie: Ein Besuch bei Gustav Epple",
    datum: "2025-11-13",
    uhrzeit: "18:00–20:00",
    ort: "Gustav Epple Bauunternehmung GmbH, Tränkestr. 4, 70597 Stuttgart",
    format: "Führung",
    teaser:
      "1909 als kleine Zimmerei gegründet, ist die Gustav Epple Bauunternehmung heute eine fest etablierte Größe im Stuttgarter Baugeschehen. Der Firmensitz befindet sich in …",
    text: '1909 als kleine Zimmerei gegründet, ist die Gustav Epple Bauunternehmung heute eine fest etablierte Größe im Stuttgarter Baugeschehen. Der Firmensitz befindet sich in einem eigens für das Unternehmen errichteten Verwaltungsgebäude. Dieser "kraftvolle Baukörper" (Baunetz) im Degerlocher Gewerbegebiet soll in Form und Funktion die Firmenphilosophie von Gustav Epple - nämlich "Anders.Bauen" - widerspiegeln. Wie dies gelungen ist, wollen wir bei unserem Vor-Ort-Termin erkunden. Beim Entwurf des Stuttgarter Architekturbüros a+r spielten die Werkstoffe Beton und Holz eine zentrale Rolle. Die monolithische Außenwand besteht aus 60 cm starkem Leichtbeton - auf Dämmstoffe konnte hierdurch ganz verzichtet werden! Die Arbeitsplätze im Inneren sind als flexibler Open Space konzipiert. Spannend ist auch das Energiekonzept: Das Gebäude wird mittels Wärmepumpe, Rückkühlwerk und unterirdischem Eisspeicher mit Wärme bzw. Kälte versorgt. Auf dem Dach befindet sich zudem eine Photovoltaik-Anlage. Die Preisrichter des Hugo Häring Preises lobten das Bauwerk 2023 als "anspruchsvollen, ästhetischen Beitrag inmitten seines vorstädtischen industriellen Kontextes" und hoben das Arbeitsplima in den offen organisierten Büroetagen hervor. Wir sind gespannt auf den speziell für den aed arrangierten Blick hinter Entwurf und Technik dieses innovativen Neubaus.',
  },
  {
    slug: "ai-vs-creative-intelligence-die-zukunft-der-kreativbranche",
    titel: "AI vs. Creative Intelligence: die Zukunft der Kreativbranche",
    datum: "2025-11-12",
    uhrzeit: "19:00–21:00",
    ort: "Jung von Matt NECKAR GmbH, Neckarstraße 155, 70190 Stuttgart",
    format: "Vortrag",
    teaser: "Künstliche Intelligenz verändert gerade die Spielregeln – radikal und rasant.",
    text: 'Künstliche Intelligenz verändert gerade die Spielregeln – radikal und rasant. Aber was heißt das konkret für Kreative? Brauchen wir morgen noch Kameraleute, Sprecher:innen, Komponist:innen, Designer:innen, Architekt:innen, Texter:innen, Coder:innen – braucht es uns überhaupt noch? Oder frisst KI die Kreativität schneller, als wir „Prompt“ sagen können? Lars "Laser" Reiners liefert keine Buzzwords, sondern Real Talk: Als Senior Creative Art & AI bei Jung von Matts „Artificial Craft“-Unit ist er seit Jahren an vorderster Front der spannendsten AI-Projekte der Branche. Er zeigt echte Cases, teilt harte Learnings und stellt die unbequemen Fragen: Was geht wirklich mit KI? Was (noch) nicht? Und wohin führt die Reise für die Kreativbranche? Freut euch auf einen Reality-Check statt Safe-Space – und auf eine offene Diskussion im Anschluss. Eure Fragen. Klare Worte. Keine Filter.',
  },
  {
    slug: "japan-calling-stuttgarter-designer-auf-der-expo",
    titel: "Japan Calling: Stuttgarter Designer auf der EXPO",
    datum: "2025-11-04",
    uhrzeit: "18:00",
    ort: "Atelier Brückner, Krefelder Str. 32, 70367 Stuttgart",
    format: "Vortrag",
    teaser:
      "Hiermit laden wir Sie herzlich zu einem interessanten Blick hinter die Kulissen der diesjährigen Weltausstellung ein. Im Fokus stehen dabei die Beiträge Stuttgarter …",
    text: "Hiermit laden wir Sie herzlich zu einem interessanten Blick hinter die Kulissen der diesjährigen Weltausstellung ein. Im Fokus stehen dabei die Beiträge Stuttgarter Gestalterinnen und Gestalter. Die Welt zu Gast in Osaka: Von April bis Oktober präsentierten sich auf der Expo 2025 in Japan 153 Nationen zum Thema „Designing Future Society for Our Lives“ und suchten gemeinsam Antworten auf die drängendsten Fragen unserer Zeit – architektonisch, technologisch und kulturell. Die Liste der Akteur:innen, die an den einzelnen Ausstellungsbauten mitgewirkt haben, liest sich wie das „Who’s Who“ der internationalen Architektur – allein diese geballte Baukunst ist schon eine Reise wert. Doch auch die deutsche Beteiligung, insbesondere bei der Szenografie, braucht sich nicht zu verstecken. Ganz im Gegenteil: Hier steckt viel Stuttgart drin! Nicht nur im Deutschen Pavillon, sondern auch in den Beiträgen Usbekistans, der Vereinigten Arabischen Emirate, Luxemburgs oder Singapurs – Inszenierungen, die von Stuttgarter Kreativschaffenden entwickelt, gebaut und mit einer ordentlichen Portion schwäbischem Perfektionismus und gestalterischem Feinsinn versehen wurden. Was treibt die Gestaltenden an, wenn sie nationale Identität in den Raum übersetzen? Wie entstehen Geschichten, die Menschen weltweit berühren – und was bleibt, wenn der letzte Pavillon abgebaut ist? Darüber sprechen wir mit den Macher:",
  },
  {
    slug: "einladung-zum-trendlabor-mit-giulio-cappellini",
    titel: "Einladung zum Trendlabor mit Giulio Cappellini",
    datum: "2025-10-16",
    uhrzeit: "18:00",
    ort: "Wahl Showroom Stuttgart | Unter dem Birkenkopf 16 | 70197 Stuttgart",
    format: "Vortrag",
    teaser:
      "Er gilt als Entdecker internationaler Designtalente, prägt seit Jahrzehnten die Welt des Interiordesigns und hat mit seiner Marke Cappellini Ikonen geschaffen: Giulio Cappellini.",
    text: "Er gilt als Entdecker internationaler Designtalente, prägt seit Jahrzehnten die Welt des Interiordesigns und hat mit seiner Marke Cappellini Ikonen geschaffen: Giulio Cappellini. Geboren 1954 in Mailand, wuchs er in einer Designfamilie auf und studierte Architektur an der Politecnico di Milano. Sei es der “Proust Chair” von Alessandro Mendini, der “Thinking Man’s Chair” von Jasper Morrison oder der “Knotted Chair” von Marcel Wanders: Viele Cappellini-Möbel haben Kultstatus erreicht. Doch niemand baut ein derart erfolgreiches Designunternehmen auf, indem er seinen Blick ausschließlich auf Möbel richtet. Nun kommt Giulio Cappellini nach Stuttgart - und gemeinsam mit Wahl laden wir Sie herzlich ein, ihn beim Trendlabor unter derm Thema “Design für die Sinne. Neue Perspektiven im Bad- & Möbeldesign” persönlich zu erleben. In seinem Vortrag nimmt uns der italienische Vordenker mit auf eine Reise durch aktuelle Strömungen im Bad- und Möbeldesign. Dabei eröffnet er neue Sichtweisen auf Materialien, Farben und Formen – und zeigt, wie Design über die reine Funktion hinaus alle Sinne berührt. Seien Sie dabei, wenn einer der einflussreichsten Designunternehmer unserer Zeit exklusive Einblicke in seine Arbeit und seine Visionen gibt. Die Veranstaltung ist mit zwei Fortbildungspunkten der Architektenkammer Baden-Württemberg anerkannt. Wahl Trendlabor: Design für die Sinne. Neue Perspektiven",
  },
  {
    slug: "extremwetter-und-hitzerekorde-der-klimawandel-und-die-gebaut",
    titel: "Extremwetter und Hitzerekorde – der Klimawandel und die gebaute Umwelt",
    datum: "2025-10-14",
    uhrzeit: "19:00–21:00",
    ort: "Hospitalhof, Büchsenstr. 33, 70174 Stuttgart",
    format: "Vortrag",
    teaser:
      "die Erde erwärmt sich. Jedes Jahr ein kleines bisschen mehr. Das hat konkrete Auswirkungen. Nicht nur auf die Natur oder auf weit entfernte Länder. Auch wir selbst sind …",
    text: "die Erde erwärmt sich. Jedes Jahr ein kleines bisschen mehr. Das hat konkrete Auswirkungen. Nicht nur auf die Natur oder auf weit entfernte Länder. Auch wir selbst sind immer öfter von Extremwetterereignissen und Hitzerekorden betroffen. Was genau bedeutet dies für unsere Gebäude, was heißt es für unsere Gesellschaft, wen betrifft diese Entwicklung besonders – und worauf müssen wir uns in den kommenden Jahren einstellen? Ein Blick voraus – nicht in die ferne Zukunft, sondern in die nächsten Jahre. In unsere eigene Zukunft. Diesem wichtigen Themenkomplex, der uns alle betrifft, gehen wir bei der Auftaktveranstaltung unserer Reihe “Architektur und Ethik: der Klimawandel” in Zusammenarbeit mit dem Hospitalhof und dem IZKT nach.",
  },
  {
    slug: "kultur-x-politik-kultursalon-mit-lisa-muehleisen",
    titel: "Kultur x Politik – Kultursalon mit Lisa Mühleisen",
    datum: "2025-10-01",
    uhrzeit: "17:30–22:00",
    ort: "Treffpunkt um 17:30Uhr ist im Foyer des Rathauses Stuttgart",
    format: "Vortrag",
    teaser: "Wir laden zu einem kleinen feinen Abend ein:",
    text: "Wir laden zu einem kleinen feinen Abend ein: Gemeinsam mit Sara Dahme besuchen wir aktuelle Arbeiten von Lisa Mühleisen im Stuttgarter Rathaus und treffen die Künstlerin vor Ort. Lisa Mühleisen ist Malerin und momentan auch die Assistentz von Professor Andreas Opiolka an der ABK Stuttgart. Sie beschäftigt sich in ihren Arbeiten mit dem Medium der Malerei und der Sprache. Ihre aktuelle Werkreihe heißt “Blues Period”. Im Anschluss gehen wir gemeinsam zu studiokurbos , dort wartet ein besonderes Dinner auf uns, welches die Foodartist Marcela Majchrzak für uns gestaltet. Im Kultursalon wird über die Relevanz von Kunst gesprochen, die Verantwortung, die Kommunen hier tragen, künstlerische Strategien und natürlich über Blues Period. Das Dinner ist vegetarisch und vegan, dazu gibt es Wein von Thomas Diehl & Wasser. …und am besten Mal ohne Begleitung kommen, um neue Kunstfreund:innen kennenzulernen…",
  },
  {
    slug: "aed-eventreihe-jung-und-hungrig-zu-gast-bei-studio-bovti-x-f",
    titel: "aed-Eventreihe jung & hungrig zu Gast bei Studio Bovti x Florian Siegel",
    datum: "2025-09-24",
    uhrzeit: "19:00–21:00",
    ort: "Innenarchitektur & Werkstatt, Filderstraße 65, 70180 Stuttgart",
    format: "jung & hungrig",
    teaser:
      "Stuttgart ist eine heimliche Kreativmetropole - doch neben all den Namen mit internationaler Strahlkraft haben junge Studios es umso schwerer, aufzufallen. Das ändern …",
    text: 'Stuttgart ist eine heimliche Kreativmetropole - doch neben all den Namen mit internationaler Strahlkraft haben junge Studios es umso schwerer, aufzufallen. Das ändern wir mit unserer neuen Veranstaltungsreihe "jung & hungrig": Mit freundlicher Unterstützung des Förderprogramms "Creative Connection" der Stadt Stuttgart besuchen wir aufstrebende Büros. Dieses Mal laden uns Inna Strokous und Marius Schwald ein, ihre Arbeit zu entdecken: Als Studio Bovti setzen sie auf unkonventionelle Materialkombinationen und experimentelle Fertigungsmethoden, sei es mit Stein, Holz oder Pappmaché. In den Räumlichkeiten von Florian Siegel inszenieren sie ihre ungewöhnlichen Möbel und Leuchten und geben im Dialog Einblick in ihre Entwurfsprozesse - wie üblich mit anschließendem Get Together. Besonders willkommen sind alle, die Lust haben, ihr Wissen, ihre Erfahrungen oder ihr Netzwerk einzubringen. Aber auch wer einfach nur schauen, staunen und sich inspirieren lassen möchte, ist bei "jung & hungrig" goldrichtig.',
  },
  {
    slug: "aed-expert-dinner",
    titel: "aed Expert Dinner",
    datum: "2025-09-18",
    ort: "Stuttgart",
    format: "Fest",
    teaser:
      "Vor wenigen Tagen trafen sich Architekt:innen zum ersten aed Expert Dinner. Dieses neue Format soll es uns ermöglichen, bei gutem Essen (und gutem Wein) in einem …",
    text: "Vor wenigen Tagen trafen sich Architekt:innen zum ersten aed Expert Dinner. Dieses neue Format soll es uns ermöglichen, bei gutem Essen (und gutem Wein) in einem kleinen, ausgewählten Teilnehmerkreis über aktuelle Themen rund um Architektur, Engineering und Design zu sprechen. Das Gespräch und das gegenseitige Kennenlernen stehen dabei im Fokus. Ein paar kurze Statements von Experten aus unterschiedlichen Bereichen geben uns die Impulse für unsere Diskussion und fördern den Blick über den Tellerrand. Welche Anforderungen und Zielsetzungen sind für andere Disziplinen und Arbeitsbereiche wichtig – und was bedeutet das für unser eigenes Tun? Bei unserem Treffen am 18.09.2025 stand das Thema „Energiegewinnung & Gebäude“ im Fokus: Welche Möglichkeiten der Energiegewinnung und -speicherung am und im Gebäude gibt es – und was bedeuten die technologischen und gesetzlichen Entwicklungen der letzten Jahre eigentlich für Bauherren, Planende, Ausführende und Hersteller? Wir bedanken uns bei unseren Förderern: Andreas Riedel, Nelskamp GmbH und bei Gerd Richter, NFG-Gruppe. Und natürlich für die inspirierenden Gespräche mit den Gästen und der wunderbaren Küche von Mario Ohno.",
  },
  {
    slug: "aed-eventreihe-jung-und-hungrig-zu-gast-bei-matter-of",
    titel: "aed-Eventreihe jung & hungrig | Zu Gast bei Matter Of",
    datum: "2025-07-30",
    uhrzeit: "19:00–21:00",
    ort: "Matter Of Visual Practice, Neckarstr. 237, 70190 Stuttgart",
    format: "jung & hungrig",
    teaser:
      "Stuttgart ist eine heimliche Kreativmetropole - doch neben all den Namen mit internationaler Strahlkraft haben junge Studios es umso schwerer, aufzufallen. Das ändern …",
    text: 'Stuttgart ist eine heimliche Kreativmetropole - doch neben all den Namen mit internationaler Strahlkraft haben junge Studios es umso schwerer, aufzufallen. Das ändern wir mit unserer neuen Veranstaltungsreihe "jung & hungrig": Mit freundlicher Unterstützung des Förderprogramms "Creative Connection" der Stadt Stuttgart besuchen wir aufstrebende Büros. Unsere zweite Veranstaltung bringt uns zu Matter Of in den Stuttgarter Osten. Matter Of konzentriert sich auf den Aufbau grenzüberschreitender visueller Praktiken. Das Studio arbeitet sowohl praktisch im Bereich Gestaltung als auch konzeptionell beratend – mit einem Schwerpunkt auf Art- und Creative Direction – und setzt dabei auf offene Aushandlungsprozesse statt auf feste Lösungen und starre Grenzen. Neben Auftragsarbeiten initiiert Matter Of eigene Projekte und arbeitet in Kooperationen. Besonders willkommen sind alle, die Lust haben, ihr Wissen, ihre Erfahrungen oder ihr Netzwerk einzubringen. Aber auch wer einfach nur schauen, staunen und sich inspirieren lassen möchte, ist bei "jung & hungrig" goldrichtig.',
  },
  {
    slug: "hinter-den-kulissen-das-literaturarchiv-marbach",
    titel: "Hinter den Kulissen: das Literaturarchiv Marbach",
    datum: "2025-07-23",
    uhrzeit: "17:00–22:00",
    ort: "Deutsches Literaturarchiv, Schillerhöhe 8-10, 71672 Marbach am Neckar",
    format: "Führung",
    teaser:
      "Deutschland, deine Dichter... Was sich hinter diesen Worten verbirgt, passt nicht zwischen zwei Buchdeckel, sondern braucht mehr Platz. Den bietet das Deutsche …",
    text: 'Deutschland, deine Dichter... Was sich hinter diesen Worten verbirgt, passt nicht zwischen zwei Buchdeckel, sondern braucht mehr Platz. Den bietet das Deutsche Literaturarchiv (DLA) in Marbach am Neckar reichlich: ein Hort des geschriebenen Wortes, der das Schiller-Nationalmuseum und das Literaturmuseum der Moderne unter einem Dach vereint. Ein spannender Ort, nicht nur für Literatur-Fans... Das DLA ist auch ein wichtiges Betätigungsfeld für Architekt:innen und Ausstellungsgestalter. Besonders spannend ist hierbei sicher der von David Chipperfield entworfene Neubau. Dieser hat es "auf nichts weniger als die Seele der deutschen Literatur abgesehen". Neben einer Dauerausstellung und einem virtuellen Museum des 21. Jahrhunderts gibt es hier immer wieder große Wechselausstellungen zu sehen, aktuell z.B. über Franz Kafka. Bei unserer speziell für den aed kuratierten Veranstaltung wollen wir nicht nur einen Blick hinter die Kulissen des Archiv- und Ausstellungsbetriebs werfen, sondern uns auch mit architektonischen und gestalterischen Fragestellungen beschäftigen. Welche Besonderheiten zeichnen das DLA aus, wie funktioniert eigentlich so ein Literaturarchiv, wie stellt man das geschriebene Wort aus - und was für Pläne gibt es für die Zukunft? Nach der Führung haben wir dann die Möglichkeit, das Gehörte bei einem Glas Wein mit den Referent:innen zu vertiefen und den Abend mit wunderba',
  },
  {
    slug: "design-und-neue-arbeitskultur-zu-besuch-in-den-urban-spaces",
    titel: "Design und neue Arbeitskultur – zu Besuch in den Urban Spaces",
    datum: "2025-07-07",
    uhrzeit: "18:00–22:00",
    ort: "Urban Spaces, Schulze-Delitzsch-Straße 41, 70565 Stuttgart",
    format: "Führung",
    teaser: "Ist Anwesenheitspflicht der einzige Weg, um Mitarbeitende in Büros zu bringen?",
    text: 'Ist Anwesenheitspflicht der einzige Weg, um Mitarbeitende in Büros zu bringen? Coworkingspaces beweisen: Nein. Ihre Betreiber haben aus attraktiven Arbeitswelten ein Geschäftsmodell gemacht. Beim aed-Abend in den Urban Spaces Vaihingen bringen wir die Perspektive von Planern, Betreibern und Ausstattern zusammen. Gemeinsam diskutieren wir über neue Arbeitswelten, erkunden die Räumlichkeiten - und lassen den Abend beim Sundowner auf der Dachterrasse (oder bei schlechtem Wetter in den Eventräumen) ausklingen. Mit den Innenarchitekten von Studio Komo, den Fachhändlern und Möbelproduzenten von Unternehmen Form sowie den Urban-Spaces-Machern selbst tauchen wir fachkundig in das Thema ein und erschließen uns einen Rundumblick auf zukunftsfähige Arbeitswelten. md-Chefredakteurin und aed-Vorständin Johanna Neves Pimenta führt durch den Abend. Fotos: Philip Kottlorz Agenda 18:00 - 18:30: Ankunft & Get Together 18:30 - 19:30: Podiumsdiskussion "Design für neue Arbeitskultur" 19:30 - 22:00: Führung durch die Urban Spaces & Sundowner auf der Dachterrasse',
  },
  {
    slug: "aed-eventreihe-jung-und-hungrig-zu-gast-bei-studio-creative",
    titel: "aed-Eventreihe jung & hungrig | Zu Gast bei Studio Creative Underdogs",
    datum: "2025-06-30",
    uhrzeit: "19:00–21:00",
    ort: "Studio Creative Underdogs, Kolbstraße 21, 70180 Stuttgart",
    format: "jung & hungrig",
    teaser:
      "Stuttgart ist eine heimliche Kreativmetropole - doch neben all den Namen mit internationaler Strahlkraft haben junge Studios es umso schwerer, aufzufallen. Das ändern …",
    text: 'Stuttgart ist eine heimliche Kreativmetropole - doch neben all den Namen mit internationaler Strahlkraft haben junge Studios es umso schwerer, aufzufallen. Das ändern wir mit unserer neuen Veranstaltungsreihe "jung & hungrig": Mit freundlicher Unterstützung des Förderprogramms "Creative Connection" der Stadt Stuttgart besuchen wir aufstrebende Büros. Den Auftakt macht Alex Klein vom Studio Creative Underdogs . Er öffnet sein Studio am Marienplatz, gibt Einblick in seine Arbeit – unter eigener Flagge sowie für namhafte Brands – und verwöhnt uns mit frischen Leckereien der Brotique. Besonders willkommen sind alle, die Lust haben, ihr Wissen, ihre Erfahrungen oder ihr Netzwerk einzubringen. Aber auch wer einfach nur schauen, staunen und sich inspirieren lassen möchte, ist bei "jung & hungrig" goldrichtig.',
  },
  {
    slug: "100-jahre-frei-otto-vergangenheit-gegenwart-und-zukunft-des",
    titel: "100 Jahre Frei Otto – Vergangenheit, Gegenwart und Zukunft des Leichtbaus",
    datum: "2025-06-03",
    uhrzeit: "18:00–20:00",
    ort: "Institut für Leichtbau Entwerfen und Konstruieren (ILEK), Pfaffenwaldring 14, 70569 Stuttgart",
    format: "Vortrag",
    teaser:
      "Wir freuen uns sehr, Sie zu unserer Veranstaltung 100 Jahre Frei Otto - Vergangenheit, Gegenwart und Zukunft des Leichtbaus einladen zu dürfen.",
    text: "Wir freuen uns sehr, Sie zu unserer Veranstaltung 100 Jahre Frei Otto - Vergangenheit, Gegenwart und Zukunft des Leichtbaus einladen zu dürfen. Am 31. Mai dieses Jahres hätte Frei Otto, der Vordenker des Leichtbaus, seinen 100. Geburtstag gefeiert. 10 Jahre nach seinem Tod und der Verleihung des renommierten Pritzker-Preises, der wichtigsten internationalen Auszeichnung im Bereich der Architektur, ist Frei Ottos intellektuelles Erbe bedeutsamer denn je. Am Institut für Leichtbau Entwerfen und Konstruieren (ILEK) der Universität Stuttgart findet deshalb im Juni 2025 ein internationales Symposium statt, bei dem renommierte Forschende sowie Konstrukteure aus vielen Ländern über das Erbe Frei Ottos sowie das Potenzial des Leichtbaus für künftige Generationen sprechen. In einer exklusiven Sneak-Preview für unseren Verein gibt uns aed-Mitglied Prof. Lucio Blandini (der heutige Leiter des ILEK und - nach Werner Sobek - Nachfolger von Frei Otto) einen Einblick in das, was im Rahmen des Symposiums besprochen und diskutiert wird. Wie hat Frei Otto in Stuttgart gewirkt? Warum ist sein Vermächtnis noch heute so wichtig? Und wie entwickelt sich der Leichtbau in der Zukunft? Ein wunderbarer Blick hinter die Kulissen. Wir freuen uns auf Ihre Anmeldung! 100 Jahre Frei Otto - Vergangenheit, Gegenwart und Zukunft des Leichtbaus",
  },
  {
    slug: "die-danneckerstrasse-gestern-und-heute",
    titel: "Die Danneckerstraße – gestern und heute.",
    datum: "2025-05-19",
    uhrzeit: "17:00–19:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Wir freuen uns sehr, Sie zu unserer Veranstaltung Die Danneckerstraße - gestern und heute einladen zu dürfen.",
    text: "Wir freuen uns sehr, Sie zu unserer Veranstaltung Die Danneckerstraße - gestern und heute einladen zu dürfen. Welcher an Gestaltung interessierte Mitbürger hat sich nicht schon einmal die steile Danneckerstraße im Stuttgarter Süden hochgekämpft, um im Haus der Architektinnen und Architekten an einer Veranstaltung teilzunehmen (wie zum Beispiel der Preisverleihung für unseren Nachwuchswettbewerb aed neuland)? Auch wenn allein schon der faszinierende Ausblick auf die Dächer Stuttgarts den Weg lohnt - er ist zugegebenermaßen anstrengend. Aber wir versprechen: Bald vergessen Sie die müden Beine! Denn bei unserem architektur- und designhistorischen Stadtspaziergang zeigen wir Ihnen nicht nur viele bekannte und weniger bekannte Highlights dieser Straße - wir öffnen auch die Türen zum Minotti Haus, das von Kampe 54 aufwändig renoviert wurde. Gemeinsam entdecken wir dort ein Stück italienische Designkultur. Im Anschluss an unseren Stadtspaziergang und eine kurze Führung durch die Ausstellung findet dort ein kleines Get-Together mit Snacks und Drinks statt. Entdecken Sie mit den neuen aed-Vorständinnen Sara Dahme und Johanna Pimenta eine Straße, die (teilweise) so schön ist, dass sie selbst edelste italienische Designproduzenten anzieht. Die Veranstaltung ist leider schon ausverkauft.",
  },
  {
    slug: "automotive-design-was-bringt-die-zukunft",
    titel: "Automotive Design – Was bringt die Zukunft?",
    datum: "2025-05-08",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Automotive Design ist heute mehr als reine Form – es spiegelt Wandel, Verantwortung und neue Denkweisen. Zwischen globalen Märkten, Elektromobilität, Chinas Aufbruch und …",
    text: "Automotive Design ist heute mehr als reine Form – es spiegelt Wandel, Verantwortung und neue Denkweisen. Zwischen globalen Märkten, Elektromobilität, Chinas Aufbruch und frischen Impulsen im Luxussegment entstehen neue Perspektiven. Wo Technologie und Ressourcen auf Kreativität treffen, wird entschieden, wie vielfältig und nachhaltig die Zukunft des Designs aussieht. Andreas Kurbos ist ein deutsch-französischer Designer und Gründer / CEO von studiokurbos, einem preisgekrönten Automobildesignstudio mit Sitz in Stuttgart und Shanghai. Der in Frankreich aufgewachsene Designer machte eine Ausbildung in Textildesign und studierte Transportation Design am Istituto Europeo di Design (IED) in Turin. Andreas Kurbos war 5 Jahre lang Designer bei smart und leitete ab 2005 das Designteam der MBtech Group (Daimler AG). Im Jahr 2013 gründete er studiokurbos und realisiert mit seinem globalen Team Mobilitäts-, Produkt- und UI/UX-Designprojekte. Andreas Kurbos ist Mitglied der Stiftung Rat für Formgebung und Mitglied des Beirats des aed e.V., Förderverein für Architektur, Technik und Design in Stuttgart. Sara Dahme mag auch alte Autos - sie ist seit diesem Jahr neu im Vorstand des aed e.V.",
  },
  {
    slug: "die-macht-der-sprache-gestaltung-fuer-kunst-und-kultur",
    titel: "Die Macht der Sprache: Gestaltung für Kunst und Kultur",
    datum: "2025-05-07",
    uhrzeit: "19:00–21:00",
    ort: "Akademie des gesprochenen Wortes, Haußmannstr. 22, 70180 Stuttgart",
    format: "Vortrag",
    teaser: 'Wir freuen uns sehr, Sie zu unserer Veranstaltung "',
    text: 'Wir freuen uns sehr, Sie zu unserer Veranstaltung " Die Macht der Sprache: Gestaltung für Kunst und Kultur" einladen zu dürfen. Sprache ist ein mächtiges Werkzeug, das Künstler und Gestalter nutzen, um ihre Botschaften zu vermitteln. Ob durch geschriebene Worte, gesprochene Dialoge oder visuelle Darstellungen: Sprache weckt Emotionen und hilft uns, komplexe Ideen zu vermitteln. Für uns umso mehr ein Grund, den Fokus auf Gestaltung für Kunst und Kultur zu richten - und der Frage nachzugehen, welche Rolle Sprache dabei spielen kann. Mit Grafikdesignerin Lisa Zech und Autor Mikael Vogel sprechen wir darüber, wie Sprache zur Form wird, welche Interaktion es zwischen Inhalten und Gestaltung gibt - und wie man Ideen am besten kommuniziert. Eine Abend rund um das Thema "Sprache" und ihre Bedeutung für Künstler und Gestalter. Denn: Sprache schafft Realität und beeinflusst unsere Wahrnehmung. Ort unserer Veranstaltung ist deshalb nicht zufällig die Akademie des gesprochenen Wortes ...',
  },
  {
    slug: "wein-und-design-ein-praxistest",
    titel: "Wein & Design: ein Praxistest",
    datum: "2025-04-09",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Wir freuen uns sehr, Sie zu unserer Veranstaltung Wein & Design: ein Praxistest einladen zu dürfen. Ein Einblick in eine spannende Eventlocation im Stuttgarter Osten, …",
    text: 'Wir freuen uns sehr, Sie zu unserer Veranstaltung Wein & Design: ein Praxistest einladen zu dürfen. Ein Einblick in eine spannende Eventlocation im Stuttgarter Osten, die Wein und Design zusammenbringt. Alle pilgern zu neuen Projekten - so auch beim mittlerweile fast schon legendären "club traube", eine Location im Stuttgarter Osten, die nicht dem stationären und digitalen Weinhandel dient, sondern wo auch immer wieder spezielle Events stattfinden. Der club traube hat seit 2019 etliche Architekturpreise gewonnen und viel Aufmerksamkeit auf sich gezogen. Doch erst in der Nutzung bewährt sich Architektur wirklich. Wir laden deshalb zu einem Blick hinter die Kulissen. Marco Hippmann von Hippmann Architekten stellt gemeinsam mit Oliver Schmid, dem Macher des club traube, das Gebäude und die Idee dahinter vor. Was hat sich bewährt, was nicht? Welche Rolle spielt die Architektur für den Erfolg der Institution? Und gibt es etwas, das beide mit heutigem Wissen ändern würden? Diesen Fragen und vielen anderen wollen wir bei der extra für uns konzipierten Abendveranstaltung nachgehen. Wir freuen uns auf viele interessante Einblicke. Guten Wein und Gelegenheit zum Networken gibt es natürlich auch! Wein & Design: ein Praxistest',
  },
  {
    slug: "aed-lebenswege-gabriele-fischer-brand-eins",
    titel: "aed Lebenswege: Gabriele Fischer (brand eins)",
    datum: "2025-03-26",
    uhrzeit: "19:00–21:00",
    ort: "Material Bank Studio, Dieselstraße 32, 70469 Stuttgart",
    format: "Vortrag",
    teaser:
      "Wir freuen uns sehr, Sie zu unserer Veranstaltung Lebenswege: Gabriele Fischer einladen zu dürfen. Ein Gespräch mit der Frau, die hinter einer Ikone der deutschen …",
    text: "Wir freuen uns sehr, Sie zu unserer Veranstaltung Lebenswege: Gabriele Fischer einladen zu dürfen. Ein Gespräch mit der Frau, die hinter einer Ikone der deutschen Magazinlandschaft steht. Rund 50.000 verkaufte Exemplare pro Ausgabe, sechs Mal so viele Leser:innen: Das Wirtschaftsmagazin brand eins steht seit 1999 für kluge Inhalte und exzellente Gestaltung gleichermaßen. Dass das Magazin auch in der Kreativbranche Kultstatus genießt, liegt maßgeblich an Mitbegründerin und Chefredakteurin Gabriele Fischer: Nun ist sie in unserer Reihe „Lebenswege“ zu Gast. Die Frau, die „Durchhaltevermögen“ als ihre größte Stärke (und „Durchhaltewillen“ als ihre größte Schwäche) bezeichnet, blickt mit uns zurück und voraus: Am 26. März um 19 Uhr gibt sie in der Material Bank Einblick in ihren Werdegang und ihre Haltung. brand eins porträtiert Unternehmen und deren Persönlichkeiten. Das Magazin beschäftigt sich auch mit wirtschafts- und gesellschaftspolitischen Themen sowie Berichten, Reportagen und Interviews aus der Praxis.",
  },
  {
    slug: "politisches-design-demokratie-gestalten",
    titel: "Politisches Design: Demokratie gestalten?",
    datum: "2025-03-13",
    uhrzeit: "19:00–21:00",
    ort: "Hospitalhof, Büchsenstr. 33, 70174 Stuttgart",
    format: "Vortrag",
    teaser:
      "Wir freuen uns sehr, Sie in Kooperation mit dem Hospitalhof, dem IZKT und der BLICKFANG Designmesse zu unserer Veranstaltung Politisches Design: Demokratie gestalten? …",
    text: "Wir freuen uns sehr, Sie in Kooperation mit dem Hospitalhof, dem IZKT und der BLICKFANG Designmesse zu unserer Veranstaltung Politisches Design: Demokratie gestalten? einladen zu dürfen Kommunikations- und Industrie-Designer:innen gestalten unserer Umwelt – nicht nur im ästhetischen Sinne. Ihr Handeln hat konkrete Auswirkungen darauf, mit welchen Produkten wir leben, wie verständlich Formulare und Websiten sind - und wie unsere Gesellschaft organisiert ist, nicht zuletzt im demokratischen Miteinander. In der Veranstaltungsreihe „Design und Ethik“ befassen wir uns deshalb unter unterschiedlichen Gesichtspunkten mit der gesellschaftlichen Verantwortung der Gestaltenden. Wie wirkt sich ihr Handeln auf uns alle aus – und was können (und sollten) sie tun, um für eine zukunftssichere Gestaltung unserer Umwelt zu sorgen? Schwerpunkt dieses Abends ist die Frage, was gutes Design eigentlich mit Demokratie zu tun hat - und wie Gestalter:innen dazu beitragen können, das gesellschaftliche Miteinander ebenso wie den Einsatz für unser Gemeinwesen zu stärken und zu fördern. Vorträge und Diskussionen rund um ein Thema, das uns alle betrifft ...",
  },
  {
    slug: "circular-design-summit-rethinking-the-economy",
    titel: "Circular Design Summit: Rethinking the Economy",
    datum: "2025-03-11",
    uhrzeit: "09:30–18:00",
    ort: "Stuttgart",
    format: "Führung",
    teaser:
      'Wir freuen uns sehr, Sie auf die Kooperationsveranstaltung "Circular Design Summit" des Rats für Formgebung aufmerksam machen zu dürfen.',
    text: 'Wir freuen uns sehr, Sie auf die Kooperationsveranstaltung "Circular Design Summit" des Rats für Formgebung aufmerksam machen zu dürfen. Der Circular Design Summit des German Design Council bringt führende Köpfe aus Wirtschaft, Industrie und Design zusammen, die eine gemeinsame Vision verfolgen: wirtschaftlichen Erfolg im Einklang mit ökologischer Nachhaltigkeit. Erfahren Sie, wie Circular Design die Transformation der Wirtschaft vorantreibt und wie Sie Teil dieser Entwicklung werden können. Weitere Informationen: Website des Circular Design Summit',
  },
  {
    slug: "inklusives-design-gestaltung-ohne-barrieren",
    titel: "Inklusives Design: Gestaltung ohne Barrieren",
    datum: "2025-01-22",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Wir freuen uns sehr, Sie in Kooperation mit dem Hospitalhof Stuttgart zu unserer Veranstaltung „Inklusives Design: Gestaltung ohne Barrieren?“ einladen zu dürfen.",
    text: "Wir freuen uns sehr, Sie in Kooperation mit dem Hospitalhof Stuttgart zu unserer Veranstaltung „Inklusives Design: Gestaltung ohne Barrieren?“ einladen zu dürfen. Produkt- und Kommunikationsdesigner:innen gestalten unserer Umwelt – nicht nur im ästhetischen Sinne. Ihr Handeln hat konkrete Auswirkungen darauf, mit welchen Produkten wir leben, wie verständlich Formulare und Webseiten sind - und wie langlebig all das ist, was wir an Gegenständen konsumieren. In der Veranstaltungsreihe „Design und Ethik“ befassen wir uns deshalb unter unterschiedlichen Gesichtspunkten mit der gesellschaftlichen Verantwortung der Gestaltenden. Wie wirkt sich ihr Handeln auf uns alle aus – und was können (und sollten) sie tun, um für eine zukunftssichere Gestaltung unserer Umwelt zu sorgen? Nicht alles, was gut aussieht, ist auch gut nutzbar … Gleiches gilt für die Verständlichkeit, für die „Lesbarkeit“ dieser Gegenstände oder Designs. Gutes Design bietet Orientierung und schließt niemanden aus. Wie aber können Designerinnen und Designer dazu beitragen, dass ihre Produkte nicht nur gut aussehen, sondern auch möglichst vielen Menschen zugänglich sind? Was ist inklusives Design – und welche Rolle spielen dabei die Schnittstellen zwischen den Gewerken?",
  },
  {
    slug: "20-jahre-aed-ein-grund-zu-feiern",
    titel: "20 Jahre aed – ein Grund zu feiern!",
    datum: "2024-12-16",
    uhrzeit: "19:00–21:00",
    ort: "Material Bank Studio (ehemals Raumprobe), Dieselstraße 32, 70469 Stuttgart",
    format: "Fest",
    teaser: "Wir freuen uns sehr, Sie zu unserer Veranstaltung „20 Jahre aed“ einladen zu dürfen.",
    text: "Wir freuen uns sehr, Sie zu unserer Veranstaltung „20 Jahre aed“ einladen zu dürfen. Am 15.12.2004 trat unser Verein im (damals noch nicht eröffneten) Kunstmuseum Stuttgart das erste Mal an das Licht der Öffentlichkeit. Mehr als 300 Gäste folgten unserer Einladung – ein toller Startschuss für unsere Initiative. Im April 2005 begann dann unsere erste Veranstaltungsreihe mit einer Ausstellung zur neuen Messe Stuttgart und verschiedenen Themenabenden zur Zukunft des Kommunikationsdesigns. Hunderte von weiteren Veranstaltungen folgten in den nächsten zwei Jahrzehnten: Neben Vortrags- und Diskussionsveranstaltungen gab es zahlreiche Exkursionen, Baustellenbesuche, Stadtführungen, Blicke hinter die Kulissen und mehr – immer in guter Kooperation mit lokalen Büros und Unternehmen ebenso wie mit Institutionen wie dem Kunstmuseum, dem Design Center Baden-Württemberg, der Architektenkammer, dem BDA und vielen anderen mehr. Ohne die Unterstützung unserer vielen Mitglieder und zahlreicher ehrenamtlich engagierter Personen wäre all dies nicht möglich gewesen. Auch „neuland“, unseren Nachwuchswettbewerb für junge Gestalter, hätten wir ohne die großzügige Förderung durch die Karl-Schlecht-Stiftung dieses Jahr nicht schon zum 10. Mal ausloben können. 20 Jahre aed, 20 Jahre Förderung von Architektur, Engineering und Design in Stuttgart – wir finden: ein guter Grund zu feiern. Und uns bei al",
  },
  {
    slug: "new-work-aufbruch-in-eine-neue-zeit-einmal-bitte-alles-ander",
    titel: "„New Work – AUFBRUCH IN EINE NEUE ZEIT“ Einmal bitte alles anders.",
    datum: "2024-11-27",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Wie verändert New Work die Arbeitswelt und die Räume, in denen wir arbeiten? Vortragsveranstaltung in Kooperation mit Vitra.",
    text: "Vortragsveranstaltung in Kooperation mit Vitra",
  },
  {
    slug: "design-und-ethik-alles-fuer-die-tonne",
    titel: "Design und Ethik: Alles für die Tonne?",
    datum: "2024-11-21",
    uhrzeit: "19:00–21:00",
    ort: "Hospitalhof Stuttgart, Büchsenstr. 33, 70174 Stuttgart",
    format: "Vortrag",
    teaser:
      "Jeden Tag kommen unzählige neue Produkte auf den Markt – vom Fernseher über das neueste Handy bis hin zum T-Shirt für wenige Euro.",
    text: "Jeden Tag kommen unzählige neue Produkte auf den Markt – vom Fernseher über das neueste Handy bis hin zum T-Shirt für wenige Euro. Viele dieser Produkte haben nur eine kurze Lebensdauer. Die einen verlieren schnell die Gunst der Konsumenten und landen auf dem Müll. Die anderen erweisen sich als wenig haltbar und werden eher entsorgt denn repariert. Dieser immer schnellere Durchlauf von Produkten frisst Ressourcen und lässt das Abfallvolumen immer weiter anschwellen. Welche Möglichkeiten haben Designer:innen und Unternehmen dem entgegenzuwirken – und welche Verantwortung tragen sie selbst an diesen Entwicklungen? Produkt- und Kommunikationsdesigner:innen gestalten unserer Umwelt, nicht nur im ästhetischen Sinne. Ihr Handeln hat konkrete Auswirkungen darauf, mit welchen Produkten wir leben, wie verständlich Formulare und Websites sind und wie langlebig all das ist, was wir an Gegenständen nutzen. In der Veranstaltungsreihe „Design und Ethik“ geht es unter unterschiedlichen Gesichtspunkten um die Frage nach der gesellschaftlichen Verantwortung der Gestaltenden. Wie wirkt sich ihr Handeln auf uns alle aus, und was können (und sollten) sie tun, um für eine zukunftssichere Gestaltung unserer Umwelt zu sorgen?",
  },
  {
    slug: "quo-vadis-rosenstein-die-ausstellung",
    titel: "Quo vadis, Rosenstein? Die Ausstellung.",
    datum: "2024-11-06",
    uhrzeit: "19:00–21:00",
    ort: "Ausstellung Stuttgart-Rosenstein, Eichstraße 9, 70173 Stuttgart-Mitte",
    format: "Führung",
    teaser: "Wir freuen uns sehr, Sie zu unserer Veranstaltung „Quo vadis, Rosenstein?",
    text: "Wir freuen uns sehr, Sie zu unserer Veranstaltung „Quo vadis, Rosenstein? Die Ausstellung“ einladen zu dürfen. Stuttgart-Rosenstein mit all seinen Facetten entdecken – das geht in einer neuen Dauerausstellung im Ausstellungsraum in der Eichstraße 9 in Stuttgart. Die Ausstellung zeigt alles Wissenswerte über das mit 85 Hektar derzeit größte Stadtentwicklungsprojekt der Landeshauptstadt Stuttgart. Höhepunkt und zentrales Element der Ausstellung ist das riesige interaktive Stadtmodell. Auf rund 25 Quadratmetern ist zu sehen, wie der künftige Stadtteil im Herzen Stuttgarts entwickelt wird. Verschiedene Stationen zeigen einzelne Bausteine der städtebaulichen Planung an. Projektionen erwecken den neuen Stadtteil zum Leben. Der Architekt und Stadtplaner Markus Weismann von asp Architekten wird uns gemeinsam mit dem Landschaftsarchitekten Jochen Köber durch die Ausstellung führen und aktuelle Entwicklungen aufzeigen. Das Architekturbüro asp hatte gemeinsam mit Koeber LA in einem mehrstufigen internationalen Wettbewerb den Zuschlag für den Rahmenplan zum Rosenstein-Quartier erhalten.",
  },
  {
    slug: "bello-e-possibile-die-villa-massimo-zu-gast",
    titel: "bello e possibile: die Villa Massimo zu Gast",
    datum: "2024-10-18",
    uhrzeit: "18:00–20:00",
    ort: "büro uebele visuelle kommunikation, Heusteigstr. 94a, 70180 Stuttgart",
    format: "Führung",
    teaser:
      "Wir freuen uns sehr, Sie zu unserer Veranstaltung bello e possibile: die Villa Massimo zu Gast einladen zu dürfen.",
    text: "Wir freuen uns sehr, Sie zu unserer Veranstaltung bello e possibile: die Villa Massimo zu Gast einladen zu dürfen. Die Veranstaltung läuft unter der Schirmherrschaft der Deutschen Akademie Rom Villa Massimo. Bello e possibile: Treffen sich zwei Schwaben in Rom: die Künstlerin Karin Sander und der Kommunikationsdesigner Andreas Uebele. Beide sind gut miteinander befreundet und, wie sich herausstellt, zur selben Zeit Stipendiaten in der Villa Massimo. Eigentlich ganz und gar unmöglich, so ein Zufall! Aber schön! In der Villa arbeiten sie, jeder für sich und beide zusammen: am Superromkomplex (gemeinsam), an der Arbeit Karin Sander: Karin Sander und an der Schrift Massimo grafia. Diese Arbeiten zeigen und erklären die beiden bei der aed-Veranstaltung am 18. Oktober im büro uebele in der Heusteigstraße 94 a. Dazu gibt es Wein, was sonst.",
  },
  {
    slug: "aed-on-tour-die-sammlung-froehlich",
    titel: "aed on tour: Die Sammlung Froehlich",
    datum: "2024-10-11",
    uhrzeit: "18:30–20:00",
    ort: "Sammlung Froehlich, Kohlhammerstr. 20, 70771 Leinfelden-Echterdingen",
    format: "Führung",
    teaser:
      "Wir freuen uns sehr, Sie zu unserer Veranstaltung „aed on tour: Die Sammlung Froehlich“ einladen zu dürfen.",
    text: "Wir freuen uns sehr, Sie zu unserer Veranstaltung „aed on tour: Die Sammlung Froehlich“ einladen zu dürfen. Wir besuchen ein echtes Hidden Jewel in Leinfelden: die Sammlung Froehlich. 2007 fand der Spatenstich für den Bau des Depots und des Stiftungsgebäudes statt, welches von Gabriele Glöckler geplant wurde. Josef W. Froehlich brachte dort seine bereits 1995 gegründete Stiftung unter, direkt neben seiner Maschinenfabrik JW FROEHLICH. Seit diesem Jahr ist auch der Neubau mit dem Schaulager der gesamten Sammlung zugänglich - wir besuchen diese und werfen einen Blick auf eine bemerkenswerte Sammlung und deren Geschichte…. Den Impuls für die Sammlung Froehlich gab übrigens der auf der documenta 1982 ausgestellte Friedenshase von Joseph Beuys. Die Begegnung mit dem Aktionskünstler prägte die Ausrichtung der Sammlung maßgeblich. Wurden anfangs gezielt ganze Werkgruppen zusammengetragen, um das Œvre eines Künstlers in der Tiefe darzustellen, kamen später auch einzelne Werke hinzu. Von Sigmar Polke bis Gerhard Richter, über Donald Judd bis Andy Warhol sind vorwiegend deutsche und amerikanische Künstler vertreten. Eine bemerkenswerte Sammlung in einem spannenden Gebäude – wir freuen uns auf diesen besonderen Blick hinter die Kulissen.",
  },
  {
    slug: "design-und-ethik-gesundheit-gestalten",
    titel: "Design und Ethik: Gesundheit gestalten",
    datum: "2024-09-25",
    uhrzeit: "19:00–21:00",
    ort: "Hospitalhof Stuttgart, Büchsenstr. 33, 70174 Stuttgart",
    format: "Vortrag",
    teaser:
      "Wir freuen uns sehr, Sie in Kooperation mit dem Hospitalhof Stuttgart zu unserer Veranstaltung „Design und Ethik: Gesundheit gestalten“ einladen zu dürfen.",
    text: "Wir freuen uns sehr, Sie in Kooperation mit dem Hospitalhof Stuttgart zu unserer Veranstaltung „Design und Ethik: Gesundheit gestalten“ einladen zu dürfen. Produkt- und Kommunikationsdesigner:innen gestalten unsere Umwelt, nicht nur im ästhetischen Sinne. Ihr Handeln hat konkrete Auswirkungen darauf, mit welchen Produkten wir leben, wie verständlich Formulare und Websites sind und wie langlebig all das ist, was wir an Gegenständen nutzen. In der Veranstaltungsreihe „Design und Ethik“ geht es unter unterschiedlichen Gesichtspunkten um die Frage nach der gesellschaftlichen Verantwortung der Gestaltenden. Wie wirkt sich ihr Handeln auf uns alle aus, und was können (und sollten) sie tun, um für eine zukunftssichere Gestaltung unserer Umwelt zu sorgen? Von der blendungsfreien OP-Lampe über die smarte Gehhilfe bis zum filigranen Gerät für minimalinvasive Eingriffe: Das Spektrum, in dem Designer:innen dazu beitragen, wichtige Aspekte rund um unsere Gesundheit zu gestalten, ist sehr groß. Bei dieser Veranstaltung werden gelungene Beispiele präsentiert und unter der Fragestellung diskutiert, welche Rolle gute Gestaltung für unsere Gesundheit in der Zukunft spielen kann.",
  },
  {
    slug: "architektur-des-wassers",
    titel: "Architektur des Wassers",
    datum: "2024-09-12",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Wir freuen uns sehr, Sie zu unserer Veranstaltung „Die Architektur des Wassers“ einladen zu dürfen.",
    text: "Wir freuen uns sehr, Sie zu unserer Veranstaltung „Die Architektur des Wassers“ einladen zu dürfen. Das sinnliche Erleben von Wasser in außergewöhnlicher Architektur ist heute in vielen Wellness-Hotels und öffentlichen Bädern selbstverständlich. Der Erholungseffekt wie auch Spaß und Sport stehen im Fokus. Hersteller machen sich Gedanken, wie wir mit der Ressource Wasser die Zukunft nachhaltiger und klimagerecht gestalten können. Der aed Abend bei der Wahl GmbH in Stuttgart bringt Architektur, Engineering und Design rund um Wasser auf den Punkt. Aus dem Innovationslabor von AXOR/Hansgrohe erfahren wir von neuen Technologien, die Nachhaltigkeit nicht mit Verzicht in Verbindung bringen, sondern mit Genuss, Qualität, Langlebigkeit und Design. Außergewöhnliche Bäderbauten präsentieren 4a Architekten – hier in Stuttgart uns allen bekannt: deren ReDesign vom Bad Berg. Und den Wellness-Aspekt vertritt des renommierte Büro Matteo Thun Milano: „die Architektur sollte unsere Gesundheit und unser Wohlbefinden beschützen“ – ein Zitat aus den Werten des Studios. Wir bedanken uns bereits heute für die Vorträge und die Zeit, die wir mit den Referenten verbringen werden. Dankeschön ebenso an die Marke AXOR für die Förderung dieses aed Abends und dem Team der Wahl GmbH für das Hosting.",
  },
  {
    slug: "kalte-platte-der-kleine-schlossplatz-gestern-heute-morgen",
    titel: "Kalte Platte: Der Kleine Schlossplatz – gestern, heute, morgen",
    datum: "2024-07-12",
    uhrzeit: "19:00–21:00",
    ort: "Kunstmuseum Stuttgart, Kleiner Schlossplatz 1, 70173 Stuttgart",
    format: "Vortrag",
    teaser:
      "Geliebt, gehasst, ignoriert – der Kleine Schlossplatz ruft die unterschiedlichsten Emotionen hervor. Seine Gestaltung war in den vergangenen Jahren immer wieder …",
    text: "Geliebt, gehasst, ignoriert – der Kleine Schlossplatz ruft die unterschiedlichsten Emotionen hervor. Seine Gestaltung war in den vergangenen Jahren immer wieder Gegenstand heftiger Diskussionen. Warum dieses wichtige Stück Stadt heute so aussieht, wie wir es kennen, wie es im Vergleich mit anderen Plätzen abschneidet und was hier in Zukunft vielleicht Neues entstehen kann – all diesen Fragen wollen wir an unserem Vortrags- und Gesprächsabend nachgehen. Anlass unserer Veranstaltung ist die aktuelle Hajek-Ausstellung im Kunstmuseum. Hajek war davon überzeugt, dass „die bildende Kunst den Menschen in seinem Verhalten verändern kann“. Diese Überzeugung war auch Anstoß für sein Projekt „Platzmal“: Auf dem Kleinen Schlossplatz ließ Hajek den Boden großflächig mit geometrischen Formen bemalen und stellte Plastiken auf, die zum Sitzen und Verweilen einladen sollten. Auch die Wände der umliegenden Gebäude wurden bespielt. Die Betonwüste des damaligen Kleinen Schlossplatzes – auch „kalte Platte“ genannt – wurde nicht zuletzt durch die Interventionen von Hajek zum belebten Hotspot. Im Zuge des Neubaus des Kunstmuseums wurde dieser Bereich 2002 umgestaltet – zum Leidwesen vieler Stuttgarter. Mit dem Projekt „Platzprobe“ aktualisiert das Kunstmuseum nun Hajeks Vision einer sozialen, demokratischen und künstlerischen Gestaltung des öffentlichen Raums. Wie die Zukunft des Platzes aussehen mag",
  },
  {
    slug: "grundlagen-der-architektur-das-igma",
    titel: "Grundlagen der Architektur: das IGmA",
    datum: "2024-06-26",
    uhrzeit: "18:00–20:00",
    ort: "Universität Stuttgart, Institut für Grundlagen moderner Architektur und Entwerfen (IGmA), Keplerstrasse 11 (Gebäude K1), 6. Stock, 70174 Stuttgart",
    format: "Vortrag",
    teaser:
      "Das IGmA (Institut für Grundlagen moderner Architektur und Entwerfen) wurde 1967 an der damaligen TH Stuttgart als erstes Hochschulinstitut für Architekturtheorie in der …",
    text: "Das IGmA (Institut für Grundlagen moderner Architektur und Entwerfen) wurde 1967 an der damaligen TH Stuttgart als erstes Hochschulinstitut für Architekturtheorie in der Bundesrepublik gegründet. Der Gründungsdirektor Jürgen Joedicke leitete das Institut bis 1993 und prägte als Publizist, Wissenschaftler, Lehrer und praktizierender Architekt – unter anderem war er Teil des Planungsteams für die Olympiabauten in München 1972 – Generationen von Studierenden. Anlässlich des 99. Geburtstags Joedickes lädt das IGmA in die Institutsräume im denkmalgeschützten Kollegiengebäude 1 (K1) der Universität Stuttgart auf dem Campus Stadtmitte. Prof. Dr. Stephan Trüby – seit 2018 Lehrstuhlinhaber und Leiter des Instituts – und seine Mitarbeitenden blicken zurück auf beinahe sechs Jahrzehnte Reflexion moderner Architektur in Forschung, Lehre und Praxis und geben Einblick in aktuelle Projekte des IGmA. Eine offene Diskussionsrunde schließt den Abend ab.",
  },
  {
    slug: "hinter-den-kulissen-die-neue-nikolauspflege",
    titel: "Hinter den Kulissen: die neue Nikolauspflege",
    datum: "2024-06-05",
    uhrzeit: "18:00–20:00",
    ort: "Nikolauspflege Stuttgart, Am Kräherwald 271, 70193 Stuttgart",
    format: "Führung",
    teaser:
      "Die Nikolauspflege - eine Stuttgarter Institution, die auch weit über die Stadtgrenzen bekannt ist. Seit 1856 bietet sie blinden und sehbehinderten Menschen …",
    text: "Die Nikolauspflege - eine Stuttgarter Institution, die auch weit über die Stadtgrenzen bekannt ist. Seit 1856 bietet sie blinden und sehbehinderten Menschen Hilfeleistungen an und fördert ihre schulische und berufliche Bildung. Der historische Campus der Stiftung am Kräherwald wurde nun durch einen beeindruckenden Neubau erweitert. Mit einem der Topographie sinnfällig folgenden Baukörper grenzt der Schulneubau des Architekturbüros Birk Heilmeyer und Frenzel das Areal schalltechnisch zur Krä­herwaldstraße ab. Die kompakte Gebäudeform schafft eine respektvolle Distanz zum Altbau. Der entstehende Zwischenraum zwischen Neu- und Altbau bildet die neue Campusmitte und lädt zum Verweilen ein. Bei der inneren Organisation folgt die Struktur den Gestaltungsprinzipien für blinde und sehbehinderte Menschen. Um den hellen Innenhof herum bindet eine Ringerschließung mit rechten Winkeln und kontrastreichen Orientierungsmöglich­keiten sämtliche Klassenzimmer an. Die Öffnungen der zweischaligen Klinkerfassade sind mit großflächigen Verglasungen (bei geringer Brüstungshöhe) so gesetzt, dass alle Nutzer:innen des Gebäudes, Rollstuhlfahrer und Fußgänger, Blickbezüge in die Landschaft haben. Die exklusive Führung für den aed ermöglicht – noch vor der Eröffnung – Einblicke in den neuen Campus und seine verschiedenen Gebäude.",
  },
  {
    slug: "architektur-und-ethik-oeffentlicher-raum",
    titel: "Architektur und Ethik: Öffentlicher Raum",
    datum: "2024-05-15",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Podiumsdiskussion in Kooperation mit dem Hospitalhof Stuttgart sowie dem Internationalen Zentrum für Kultur- und Technikforschung Universität Stuttgart (IZKT) und der …",
    text: "Podiumsdiskussion in Kooperation mit dem Hospitalhof Stuttgart sowie dem Internationalen Zentrum für Kultur- und Technikforschung Universität Stuttgart (IZKT) und der Hochschule für Technik Stuttgart Architekt:innen, Ingenieur:innen und andere Beteiligte des Bauwesens haben eine große Verantwortung für die Gestaltung unserer Umwelt. Ihr Handeln hat konkrete Auswirkungen darauf, wie lebenswert unsere Städte sind, welche Ressourcen der Erde entnommen werden und wie sich unser Klima künftig entwickelt. Was können und sollten sie tun, um für eine zukunftssichere Gestaltung unserer Umwelt zu sorgen? Im Mittelpunkt steht an diesem Abend die Frage nach der Gestaltung des öffentlichen Raums. Denn der öffentliche Raum betrifft uns alle. Er bestimmt, welche Räume der Begegnung es gibt, wie sicher wir uns fühlen, und wie das Mikroklima in unserer unmittelbaren Umgebung ist. Welche Möglichkeiten haben Architekt:innen ebenso wie Fachplaner:innen und Bauherren, um öffentlichen Raum lebenswert und nachhaltig zu gestalten – und welche Konsequenzen haben ihre jeweiligen Entscheidungen für uns alle? Referentinnen: Prof. Dr. Martina Baum (Städtebau-Institut, Universität Stuttgart), Dr. Kerstin Renz (Akademie Bad Boll)",
  },
  {
    slug: "stand-der-dinge-der-littmann-bau",
    titel: "Stand der Dinge: der Littmann-Bau",
    datum: "2024-05-13",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Der 1912 eröffnete Littmann-Bau im Oberen Schlossgarten ist eines der wenigen historischen Gebäude in Stuttgart, das den Zweiten Weltkrieg weitgehend …",
    text: "Der 1912 eröffnete Littmann-Bau im Oberen Schlossgarten ist eines der wenigen historischen Gebäude in Stuttgart, das den Zweiten Weltkrieg weitgehend unbeschadet überstanden hat. Er entfaltet in seiner zentralen Lage in unmittelbarer Nähe zu vielen weiteren herausragenden Kultureinrichtungen der Landeshauptstadt und des Landtags große Strahl- und Symbolkraft. Als Hauptspielstätte des Stuttgarter Balletts und der Staatsoper Stuttgart ist er Teil der Württembergischen Staatstheater Stuttgart, der größten Kultureinrichtung des Landes. Fast eine halbe Million Menschen besuchen in jeder Spielzeit die Vorstellungen der Württembergischen Staatstheater, die Arbeitgeber für mehr als 1.400 Mitarbeiterinnen und Mitarbeiter sind. Der Littmann-Bau - ein Architektur-Juwel, das in die Jahre gekommen ist. Er soll nun durch eine umfassende Sanierung, Modernisierung und Erweiterung zukunftsfähig gemacht werden. In Stuttgart-Bad Cannstatt an der Zuckerfabrik soll ein Neubau für die dauerhafte Auslagerung der Dekorationswerkstätten entstehen. Während der Bauarbeiten am Oberen Schlossgarten soll der Spielbetrieb von Oper und Ballett in ein Interimstheater in der künftigen Maker City an den Wagenhallen in Stuttgart Nord verlegt werden. Im europaweiten Wettbewerb für diesen Interimsstandort setzte sich im Juni 2023 der gemeinsame Entwurf von a+r Architekten (Stuttgart) & NL Architec",
  },
  {
    slug: "aed-on-tour-hamburg",
    titel: "aed on tour: Hamburg",
    datum: "2024-04-27",
    ort: "Stuttgart",
    format: "Führung",
    teaser: "Wir freuen uns sehr, Sie in Kooperation mit",
    text: "Wir freuen uns sehr, Sie in Kooperation mit ReiseArchitekTour Claudia Epple zu unserer Exkursion „aed on tour: Hamburg“ einladen zu dürfen. Hamburg – die schönste Stadt der Welt, so jedenfalls die Überzeugung der Hamburger selbst. Über solche Selbstzuschreibungen mag man streiten. Unstrittig ist aber, dass die Elb-Metropole im Norden eine große Fülle an interessanten Agenturen, Architektur- und Design-Büros sowie an neuen (und alten) Bauwerken aufweist, die eine Reise mehr als wert sind. Hamburg macht nicht nur mit der Elbphilharmonie Schlagzeilen, sondern auch mit vielen anderen Projekten wie z.B. der vorbildlichen Entwicklung eines ganz neuen Stadtquartiers mitten im Herzen des Hafens. Bei unserer Exkursion wollen wir deshalb dem nachgehen, was Hamburg so einzigartig macht und was sich in den letzten Jahren alles an Neuem entwickelt hat. Auf unserem Programm stehen Gespräche mit Redakteuren (brand eins), Agenturen wie die Peter Schmidt Group, Architekturvermittlern (AIT Architektursalon) ebenso wie Besuche von weltberühmten Büros (caspar, gmp und Hadi Teherani) und gerade in Fertigstellung befindlichen Bauten, die die Architekturikonen von Morgen sind (u.a. Deutschlandhaus und im Überseequartier). Alles handverlesene Stationen, die uns besonders interessant erscheinen – und die meist (noch) nicht zum Standardrepertoire einer Hamburg-Reise zählen. Eine Hafenrundfahrt und eine ",
  },
  {
    slug: "hinter-den-kulissen-der-neue-bonatz",
    titel: "Hinter den Kulissen: der neue Bonatz",
    datum: "2024-04-12",
    uhrzeit: "15:00–17:30",
    ort: "Bonatzbau, Treffpunkt: Zugang Z11 (Tür im Verbindungssteg zwischen Gleis 16 und Schlossgarten/Planetarium), 70173 Stuttgart",
    format: "Führung",
    teaser:
      "Der Umbau des Stuttgarter Hauptbahnhofs ist eines von Deutschlands größten Infrastrukturprojekten. Herzstück des Umbaus ist – neben der unterirdischen Bahnhofshalle – …",
    text: "Der Umbau des Stuttgarter Hauptbahnhofs ist eines von Deutschlands größten Infrastrukturprojekten. Herzstück des Umbaus ist – neben der unterirdischen Bahnhofshalle – die Revitalisierung des sogenannten Bonatzbaus. Dieses Gebäude geht auf einen Planungswettbewerb der königlichen Generaldirektion von 1914 zurück. Das 1923 eingeweihte Empfangsgebäude wurde nach einem Entwurf von Paul Bonatz und Friedrich Eugen Scholer errichtet. Es zählte seinerzeit zu den spektakulärsten Bauten der Weimarer Republik. Im Zuge des Umbaus des Stuttgarter Bahnhofs wird der Bonatzbau nun vollständig modernisiert. Das historische Empfangsgebäude erhält ein stabilisierendes Tragwerk. Der Eingang ist künftig ebenerdig – der Zugang zu den Gleisen der neuen Bahnsteighalle wird so erleichtert. Auf zwei neuen, lichtdurchfluteten Ebenen entstehen Flächen für den Einzelhandel, in den oberen Geschossen wird ein modernes Vier-Sterne Hotel mit Lounge und Meeting-Flächen untergebracht. Das stadtbildprägende Äußere des denkmalgeschützten Bauwerks bleibt erhalten. Im Rahmen der speziell für den aed arrangierten Baustellenführung können wir uns nicht nur einen persönlichen Eindruck der aktuellen Situation vor Ort verschaffen. Wir erhalten auch einen detaillierten Einblick in die Besonderheiten einer so kompakten Baustelle im Herzen der Stadt und all die besonderen Herausforderungen, die aus Lage und Zustand des Best",
  },
  {
    slug: "aed-design-talk-was-ist-gut-the-power-of-design",
    titel: "aed Design Talk: Was ist gut? The Power of Design",
    datum: "2024-03-19",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser: "Eine Podiumsdiskussion in Kooperation mit",
    text: "Eine Podiumsdiskussion in Kooperation mit Blickfang Designmesse Sarah Maier Collection und dem Deutschen Design Club (DDC). Was ist gutes Design? Welche Aspekte gehören zur guten Gestaltung von Kommunikation, Produkten, Räumen, Architektur und Lebensraum? Wie verändert das, was wir gestalten, die Welt? Wie können wir mit Design Horizonte erweitern und Möglichkeitsräume entwickeln, die Menschen verbinden und Wissen schaffen? Wie können wir Projekte und Konzepte für die Zukunft gestalten, die Sinn stiften und Lebenswelten nachhaltig prägen für uns Menschen? Und welche gesellschaftsverändernde Kraft kann gutes Design entfalten? Diese Fragestellungen rund um die Power von Design diskutieren renommierte Stuttgarter Gestalter:innen und DDC Mitglieder: Shirin Frangoul-Brückner (Architektin, CEO Atelier Brückner), Peter Ippolito (Architekt, CEO Ippolito Fleitz Group), Björn Peters (Kommunikationsdesigner, CEO Designklinik) und Susanne Wacker (Kommunikationsdesignerin, CEO design hoch drei) unter der Moderation von Poonam Choudhry (Designerin, CEO poonamdesigners studio, Director CreativeDays Stuttgart).",
  },
  {
    slug: "komplexitaet-kommunizieren-das-non-nobis-projekt",
    titel: "Komplexität kommunizieren: das non nobis-Projekt",
    datum: "2024-03-15",
    uhrzeit: "19:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Wie lassen sich komplexe Daten und wissenschaftliche Fakten verständlich in Buchform bringen? Werner Sobek über die Trilogie non nobis.",
    text: "Vortragsveranstaltung in Kooperation mit dem Literaturhaus Stuttgart Wie lassen sich umfangreiche Daten, wissenschaftliche Fakten und komplexe Prozesse leicht verständlich und anschaulich in Buchform gestalten? Mit der erfolgreichen Trilogie non nobis: über die Zukunft des Bauens hat Werner Sobek eine weitsichtige und alarmierende Analyse des globalen Bauschaffens und seiner fatalen Folgen für die Umwelt verfasst, die auch grafisch für Aufsehen sorgte. Ihr plakatives Design in Pop-Art-Ästhetik präsentiert „trockenes Material“ wie Tabellen, Schaubilder, Fachbegriffe und Fußnoten in so ansprechender Form, dass die ersten zwei Bände der Reihe im Handumdrehen zu Bestsellern wurden. Zusammen mit dem Grafiker Andreas Uebele diskutiert der Autor darüber, welche Rolle die Gestaltung bei diesem umfangreichen editorischen Projekt spielt und wie sie dabei helfen kann, neue Leserkreise außerhalb des Fachpublikums zu erschließen. Nicht zuletzt geht es auch um die Frage: darf man hässlichen Fakten mit schöner Form begegnen? Moderiert wird das Gespräch von der Verlegerin der Trilogie Petra Kiedaisch. Werner Sobek ist vielfach ausgezeichneter Architekt und Bauingenieur, Träger des Bundesverdienstkreuzes und gilt als einer der wichtigsten Vordenker unserer Zeit. Andreas Uebele ist ein bekannter Kommunikationsdesigner und Gründer des international erfolgreichen büro uebele in Stuttgart.",
  },
  {
    slug: "architektur-und-ethik-materialien",
    titel: "Architektur und Ethik: Materialien",
    datum: "2024-02-22",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser:
      "Mit welchen Materialien wollen und können wir künftig bauen - und wie gehen wir mit den Ressourcen um, die bereits verbaut sind?",
    text: "Mit welchen Materialien wollen und können wir künftig bauen - und wie gehen wir mit den Ressourcen um, die bereits verbaut sind? Podiumsdiskussion in Kooperation mit dem Hospitalhof Stuttgart sowie dem Internationalen Zentrum für Kultur- und Technikforschung Universität Stuttgart (IZKT) und der Hochschule für Technik Stuttgart Architekten, Ingenieure und andere Beteiligte des Bauwesens haben eine große Verantwortung für die Gestaltung unserer Umwelt – nicht nur im ästhetischen Sinne. Ihr Handeln hat konkrete Auswirkungen darauf, wie lebenswert unsere Städte sind, welche Ressourcen der Erde entnommen werden und wie sich unser Klima künftig entwickelt. In der Veranstaltungsreihe „Architektur und Ethik“ befassen wir uns unter unterschiedlichen Gesichtspunkten mit der gesellschaftlichen Verantwortung des Bauwesens. Wie wirkt sich das Handeln der Planenden auf uns alle aus – und was können (und sollten) sie tun, um für eine zukunftssichere Gestaltung unserer Umwelt zu sorgen? Der dritte Abend unserer Reihe ist der Frage gewidmet, mit welchen Materialien künftig gebaut werden soll und kann – und wie wir verantwortlich mit den Ressourcen umgehen, die sich bereits in unserer gebauten Umwelt befinden. Welche Anforderungen müssen an die Rezyklierbarkeit von Häusern gestellt werden, und was bedeutet das konkret für diejenigen, die sie nutzen? Welche Baustoffe können künftig überhaupt",
  },
  {
    slug: "aed-neujahrsempfang-2024-in-kooperation-mit-literaturhaus-st",
    titel: "aed Neujahrsempfang 2024 – in Kooperation mit dem Literaturhaus Stuttgart",
    datum: "2024-01-24",
    ort: "Literaturhaus Stuttgart, Breitscheidstraße 4, 70174 Stuttgart",
    format: "Fest",
    teaser:
      "Kulturdenkmale erzählen Geschichten – von Bauwerken über archäologische Funde bis zu Gärten. Podiumsgespräch im Literaturhaus Stuttgart.",
    text: "Podiumsdiskussion in Kooperation mit dem Literaturhaus Stuttgart Kulturdenkmale erzählen Geschichten! Dabei geht es nicht nur um sichtbare Bauwerke, sondern auch um archäologische Denkmale im Untergrund, um Gartendenkmale oder Kleindenkmale. Das Buch von Christian Ottersbach „Stuttgart – Kulturdenkmale vom Römerkastell bis zum Fernsehturm“ präsentiert exemplarisch einen Teil dieser Dokumente und setzt sie in einen zeitlichen und typologischen Zusammenhang. Ergänzt wird die kunsthistorische Perspektive um denkmalpflegerische, stadtgeschichtliche und literarische Aspekte: Angelika Reiff (bis 2022 Landesdenkmalamt), Roland Müller (bis 2021 Leiter des Stadtarchivs Stuttgart) und Moderatorin Julia Schröder (Literaturwissenschaftlerin und Journalistin) gehen der Bedeutung von Kulturdenkmalen in Geschichte und Gegenwart nach. Im Anschluss an die Veranstaltung laden wir Sie ein zu einem Neujahrsumtrunk. Eine Veranstaltung des aed e.V. Stuttgart in Zusammenarbeit mit dem Literaturhaus Stuttgart.",
  },
  {
    slug: "architektur-und-ethik-wohnen",
    titel: "Architektur und Ethik: Wohnen",
    datum: "2023-12-14",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser: "Podiumsdiskussion in Kooperation mit dem Hospitalhof Stuttgart",
    text: "Podiumsdiskussion in Kooperation mit dem Hospitalhof Stuttgart Architekten, Ingenieure und andere Beteiligte des Bauwesens haben eine große Verantwortung für die Gestaltung unserer Umwelt – nicht nur im ästhetischen Sinne. Ihr Handeln hat konkrete Auswirkungen darauf, wie lebenswert unsere Städte sind, welche Ressourcen der Erde entnommen werden und wie sich unser Klima künftig entwickelt. In der Veranstaltungsreihe „Architektur und Ethik“ befassen wir uns unter unterschiedlichen Gesichtspunkten mit der gesellschaftlichen Verantwortung des Bauwesens. Wie wirkt sich das Handeln der Planenden auf uns alle aus – und was können (und sollten) sie tun, um für eine zukunftssichere Gestaltung unserer Umwelt zu sorgen? Der zweite Abend unserer Reihe ist dem Thema Wohnen gewidmet. Das Gespräch stellt die Frage in den Mittelpunkt: Wie viel Fläche braucht der Mensch eigentlich? Was braucht es für ein menschenwürdiges Wohnen für alle? Wie kann Wohnungsbau zum Zusammenhalt in der Gesellschaft beitragen? Diesen und anderen Fragen wollen wir bei unserer Veranstaltung nachgehen. Diese Veranstaltung wird von der Architektenkammer Baden-Württemberg als Fort-/Weiterbildung mit einem Umfang von 1,5 Unterrichtsstunden für Mitglieder und Architekten/Stadtplaner im Praktikum für die Fachrichtungen Architektur, Innenarchitektur und Stadtplanung anerkannt.",
  },
  {
    slug: "kreislauffaehiges-design-eine-utopie",
    titel: "Kreislauffähiges Design – eine Utopie?",
    datum: "2023-11-29",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser: "Vortragsveranstaltung in Kooperation mit dem Design Center",
    text: "Vortragsveranstaltung in Kooperation mit dem Design Center Baden-Württemberg Nachhhaltige Gestaltung und Materialien für Designprojekte im zirkulären Prozess: geht das überhaupt? Vorgestellt werden herrschende Denkansätze, typische Sachzwänge, Fehlentwicklungen und Widersprüche genauso wie vorbildliche ganzheitliche Entwicklungen in der aktuellen Designbranche. Dabei werden alle relevanten Themenfelder der Transformationsentwicklung behandelt: Suffizienzbestrebungen, bestmöglicher Ressourceneinsatz und Upcycling, aber auch soziokulturelle Aspekte und Biodiversität. Die Referent:innen zeigen mit ihren Statements, wie neue Betrachtungsweisen durchaus zu neuen Ansatzpunkten führen können und welche wichtige Rolle das Design dabei spielt.",
  },
  {
    slug: "hospitality-design-trends-und-entwicklungen",
    titel: "Hospitality Design: Trends und Entwicklungen",
    datum: "2023-11-15",
    uhrzeit: "19:00–21:00",
    ort: "Häfele Blackbox, Naststr. 15b, 70376 Stuttgart",
    format: "Vortrag",
    teaser:
      "Hospitality Design vereint Gestalter:innen und Designer:innen aus ganz unterschiedlichen Bereichen in einer zentralen Aufgabe.",
    text: "Hospitality Design vereint Gestalter:innen und Designer:innen aus ganz unterschiedlichen Bereichen in einer zentralen Aufgabe. Hospitality Design vereint Gestalter:innen und Designer:innen aus ganz unterschiedlichen Bereichen in einer zentralen Aufgabe: das Schaffen des perfekten Aufenthaltsorts für alle Gäste. Was aber bedeutet dies ganz praktisch, wenn es um die Gestaltung und Planung von Licht, Materialien und Oberflächen in einem modernen Hotel geht? Angesichts immer vielfältigerer Lebensstile und unterschiedlichster Interessen der Gäste steigen die Anforderungen an die Hotellerie. Durch verschiedene soziokulturelle Ausdifferenzierungen wird es dabei immer schwieriger, sich als Hotelmarke zu differenzieren. Das Hospitality Design rückt deshalb zunehmend ins Zentrum des Interesses aller Beteiligten. Gemeinsam mit Experten aus Projektentwicklung und Hotellerie möchten wir der Fragestellung nachgehen, wie Hotel-Marken künftig einen gemeinsamen Nenner finden und sich je nach Standort dennoch individuell präsentieren können. Beleuchten wollen wir dies anhand von Beispielen wie dem neuen Hotel im Gerber, Ruby Hanna. Im Anschluss an die Vorträge und die Podiumsdiskussion gibt es bei Getränken und Fingerfood die Möglichkeit, das Gehörte im Gespräch zu vertiefen – und in der Blackbox auch einige innovative Lösungen in Augenschein zu nehmen, die aktuell für die Hotellerie in Entwickl",
  },
  {
    slug: "gdc-summit-2023-im-porsche-museum-stuttgart",
    titel: "GDC Summit 2023 im Porsche Museum Stuttgart",
    datum: "2023-11-09",
    ort: "Stuttgart",
    format: "Führung",
    teaser:
      "Die wunderschöne Villa Berg im Stuttgarter Osten ist vielen unbekannt - das wollen wir ändern!",
    text: "Die wunderschöne Villa Berg im Stuttgarter Osten ist vielen unbekannt - das wollen wir ändern! Sind branchenübergreifende Zusammenarbeit und kollaborative Ansätze die Schlüsselfaktoren für erfolgreiche Innovationsprozesse in Unternehmen? Sieht so eine erfolgversprechende Arbeitskultur der Zukunft aus? Unter dem Leitmotiv „connect. collaborate. continue.“ geht der GDC Summit 2023 diesen Fragen nach. Gemeinsam mit Branchenexpert*innen, Markenspezialist*innen und Designer*innen wird auf dem Kongress diskutiert, welche Potenziale in wissensvernetzten und kollaborativen Ansätze für erfolgreiche Transformationsprozesse liegen. Informationen zum Programm und den Speakern werden in Kürze bekanntgegeben. Die Teilnahme für aed Mitglieder zu Konditionen der Stiftermitglieder des Rat für Formgebung.",
  },
  {
    slug: "architektur-und-ethik-klima-und-emissionen",
    titel: "Architektur und Ethik: Klima und Emissionen",
    datum: "2023-10-26",
    uhrzeit: "19:00–21:00",
    ort: "Evang. Bildungszentrum Hospitalhof, Büchsenstraße 33, 70174 Stuttgart",
    format: "Vortrag",
    teaser:
      "Architekten und Ingenieure haben eine große gesellschaftliche Verantwortung. Was ist ihre Rolle in Bezug auf Klima und Emissionen?",
    text: "Architekten und Ingenieure haben eine große gesellschaftliche Verantwortung. Was ist ihre Rolle in Bezug auf Klima und Emissionen? Architekten, Ingenieure und andere Beteiligte des Bauwesens haben eine große Verantwortung für die Gestaltung unserer Umwelt – nicht nur im ästhetischen Sinne. Ihr Handeln hat konkrete Auswirkungen darauf, wie lebenswert unsere Städte sind, welche Ressourcen der Erde entnommen werden und wie sich unser Klima künftig entwickelt. In der Veranstaltungsreihe „Architektur und Ethik“ wollen wir uns unterschiedlichen Gesichtspunkten mit der gesellschaftlichen Verantwortung des Bauwesens befassen. Wie wirkt sich das Handeln der Planenden auf uns alle aus – und was können (und sollten) sie tun, um für eine zukunftssichere Gestaltung unserer Umwelt zu sorgen? Der erste Abend unserer Reihe ist dem Klima gewidmet. Welche Rolle spielen Emissionen aus unserer gebauten Umwelt für den Klimawandel? Welche Ansätze gibt es für eine positive Veränderung - und wo steht dringender Handlungsbedarf? Was kann der Einzelne tun - und wo muss die Gesellschaft intervenieren? Was sind die Randbedingungen künftigen Handelns? Diesen und anderen Fragen wollen wir bei unserer Veranstaltung nachgehen.",
  },
  {
    slug: "ende-des-dornroeschen-schlafs-die-zukunft-der-villa-berg",
    titel: "Ende des Dornröschen-Schlafs? Die Zukunft der Villa Berg",
    datum: "2023-09-28",
    uhrzeit: "18:00–20:00",
    ort: "Villa Berg Park, Sickstraße 48 (Treffpunkt: Ecke Ostendstraße), 70190 Stuttgart",
    format: "Vortrag",
    teaser:
      "Die wunderschöne Villa Berg im Stuttgarter Osten ist vielen unbekannt - das wollen wir ändern!",
    text: "Die wunderschöne Villa Berg im Stuttgarter Osten ist vielen unbekannt - das wollen wir ändern! Der wunderschöne Park hinter dem SWR-Gebäude im Stuttgarter Osten ist vielen Stuttgarter:innen ein Begriff – die namensgebende Villa Berg, die im Herzen dieses Parks steht, ist jedoch viel weniger bekannt. Die Mitte des 19. Jahrhunderts errichtete Sommerresidenz von König Karl und Königin Olga steht seit vielen Jahren leer – ist nun das Ende des Dornröschen-Schlafs gekommen? Bei unserem Rundgang durch den Park und um die Villa herum (ein Besuch des Inneren ist momentan leider – noch – nicht möglich) erfahren wir mehr über die wechselvolle Geschichte dieses bedeutenden Baudenkmals und über die Bemühungen interessierter Bürgerinnen und Bürger, für eine Neubelebung zu sorgen. Neben dem Blick zurück soll aber natürlich auch die Zukunft nicht zu kurz kommen. Was sind die Überlegungen für die künftige Nutzung und was wird sich voraussichtlich in den kommenden Jahren ändern? Vertreter des Ateliers Brückner geben uns einen ersten Einblick in die aktuellen Überlegungen. Wir sind gespannt auf diesen Blick hinter die Kulissen. Bitte beachten Sie, dass unsere Veranstaltung im Außenbereich stattfindet und dass deshalb auf der Witterung angepasste Kleidung geachtet werden sollte.",
  },
  {
    slug: "neue-lernorte-die-waldorf-schule-uhlandshoehe",
    titel: "Neue Lernorte: die Waldorf-Schule Uhlandshöhe",
    datum: "2023-09-21",
    uhrzeit: "18:00–20:00",
    ort: "Haußmannstr. 44, 70188 Stuttgart",
    format: "Führung",
    teaser:
      "Die Waldorfschule an der Uhlandshöhe in Stuttgart wurde durch einen spektakulären Neubau ergänzt - wir schauen hinter die Kulissen!",
    text: "Die Waldorfschule an der Uhlandshöhe in Stuttgart wurde durch einen spektakulären Neubau ergänzt - wir schauen hinter die Kulissen! Die Freie Waldorfschule Uhlandshöhe wurde im September 1919 von Emil Molt und Rudolf Steiner als weltweit erste Waldorfschule gegründet und liegt in exponierter Halbhöhenlage unterhalb der Uhlandshöhe im Stuttgarter Osten. Die Gebäude auf dem durch ein starkes Gefälle geprägten Schulgelände wurden vorwiegend in der Nachkriegszeit errichtet. Machbarkeitsstudien ergaben 2014 einen dringlichen Raumbedarf für einen Oberstufenneubau, der den Schülerinnen und Schülern u.a. neue, dem aktuellen Stand der Technik entsprechende Fachräume für Naturwissenschaften und Kunst, einen Eurythmie- und einen neuen Speisesaal anbietet. Dieser im Juni 2023 eröffnete Neubau steht im Mittelpunkt der speziell für den aed konzipierten Architekturführung. Der Entwurfsarchitekt Stefan Behnisch führt uns zusammen mit einem Vertreter des für das innovative Klimakonzept zuständigen Büros Transsolar. Wir freuen uns auf diesen besonderen, im Dialog erfolgenden Blick hinter die Kulissen eines architektonisch, funktional und technisch bemerkenswerten Gebäudes. Der Neubau des Oberstufengebäudes wurde in einem integralen Planungs-prozess bearbeitet. Dabei arbeiteten Architekten, Bauphysiker, Energie- und HLSE-Planer gemeinsam mit Planern der anderen Gewerke sowie in enger Abstimmung m",
  },
  {
    slug: "modulare-plusenergie-das-neue-stadtquartier-p18",
    titel: "Modulare Plusenergie: das neue Stadtquartier P18",
    datum: "2023-09-14",
    uhrzeit: "18:00–20:00",
    ort: "Prießnitzweg 18-22 (Treffpunkt: Baumannweg 14), 70374 Stuttgart",
    format: "Vortrag",
    teaser:
      "Das neue Stadtquartier P18 in Stuttgart-Bad Cannstatt ist ein Leuchtturmprojekt für ressourcenschonendes und energieeffizientes Bauen.",
    text: "Das neue Stadtquartier P18 in Stuttgart-Bad Cannstatt ist ein Leuchtturmprojekt für ressourcenschonendes und energieeffizientes Bauen. Das neue Stadtquartier P18 in Stuttgart-Bad Cannstatt ist ein Leuchtturmprojekt für ressourcenschonendes und energieeffizientes Bauen. In kürzester Zeit wurde hier ein vorbildliches Projekt realisiert, das wegweisend für den dringend notwendigen Paradigmenwechsel im Bauwesen sein kann. Es handelt sich um ein kleinteilig strukturiertes, hocheffizientes Gebäudeensemble mit hoher Wohnqualität und hervorragendem energetischen Standard. Die innerhalb weniger Monate errichteten Gebäude sind in Holz-Modul-Fertigbauweise gefertigt. Doch nicht nur die Bauweise und das verwendete Material sind zukunftsweisend. Auch das Energiesystem des Stadtquartiers ist beispielhaft. Alle Gebäude verfügen über PVT-Kollektoren, die sowohl Strom als auch Wärme erzeugen. Abluft-Wärmepumpen sorgen für zusätzliche Wärmerückgewinnung. Das Wohnheim für Personal des Klinikums Bad Cannstatt gewinnt so in der Jahresbilanz mehr Energie aus nachhaltigen Quellen gewinnen, als es benötigt. Bei unserer speziell für den aed konzipierten Architekturführung erfahren wir nicht nur, wie genau das neue Stadtquartier energetisch autark werden konnte und welche Entwurfsideen hinter der Umsetzung stehen. Ein besonderes Augenmerk wird auch auf der Frage liegen, wie künftig in kurzer Zeit hochwe",
  },
  {
    slug: "zukunft-stadt-die-iba-27-festivalzentrale",
    titel: "Zukunft Stadt: Die IBA'27 Festivalzentrale",
    datum: "2023-09-12",
    uhrzeit: "18:00–20:00",
    ort: "Stuttgart",
    format: "Fest",
    teaser:
      "Mitten in Stuttgarts Fußgängerzone lädt die IBA’27-Festivalzentrale ein, die Internationale Bauausstellung 2027 kennenzulernen.",
    text: "Mitten in Stuttgarts Fußgängerzone lädt die IBA’27-Festivalzentrale ein, die Internationale Bauausstellung 2027 kennenzulernen. Mitten in Stuttgarts Fußgängerzone lädt die IBA’27-Festivalzentrale ein, die Internationale Bauausstellung 2027 StadtRegion Stuttgart (IBA’27) kennen-zulernen: Ein offener Ort zum Informieren, Austauschen und Einmischen – oder auch nur zum Hinsetzen und Plaudern. Auf rund 1.300 Quadratmetern einer ehemaligen Ladenfläche erprobt die IBA noch bis Ende September 2023 die Zukunft der Zentren, schafft einen Ort der Begegnung und kreiert einen Hybrid aus Ausstellungsraum und urbanem Wohnzimmer. Die Räume der Zukunft müssen viele Nutzungen ermöglichen und so steckt auch die Festivalzentrale voller Möglichkeiten: Die Hauptausstellung zur IBA’27 macht Lust, in die Themen und Projekte der IBA einzutauchen. Bei-spiele aus aller Welt ermöglichen einen Blick über den Kesselrand. Daneben gibt es einen Arbeitsbereich, eine Lounge, eine Foodsharing-Station, eine Werkbank, Kunstexponate, eine Materialausstellung, und, und, und. Der geführte Rundgang mit Fokus auf die Ausstellung verschafft – exklusiv für den aed – einen Überblick über die IBA und die Zentrale.",
  },
  {
    slug: "experimentierfeld-der-moderne-der-uni-campus-in-stuttgart-va",
    titel: "Experimentierfeld der Moderne: der Uni-Campus in Stuttgart-Vaihingen",
    datum: "2023-07-19",
    uhrzeit: "18:00–20:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser: "Architekturspaziergang",
    text: "Architekturspaziergang Der Hochschulbau der Nachkriegszeit spiegelt zeitgenössische Architekturströmungen wider und ist in vielen Bereichen Vorreiter moderner Entwurfsideen. In ihm waren Architekten aus den Bauämtern, den Hochschulen und aus der freien Wirtschaft tätig. Bei zahlreichen Bauten beschritten sie völlig neue Wege und entwickelten prototypenhafte Bauteile und Baukonstruktionen. Dabei experimentierte man mutig mit völlig neuen Baustoffen und Bauverfahren. Am Hochschulbau lassen sich so sämtliche Strömungen der Moderne und eine große Experimentierfreude in äußerst qualitätvollen Bauwerken verfolgen. Diese Entwicklung galt auch und insbesondere in Stuttgart, wo v.a. auf dem neuen Universitätscampus in Stuttgart-Vaihingen viele wichtige Bauten entstanden, die wegweisend für ihre Zeit waren. Bei unserem speziell für den aed arrangierten Rundgang erfahren wir von einem absoluten Kenner der Materie, was den Stuttgarter Campus so besonders macht und welche Gebäude ein besonderes Augenmerk verdienen. Der Bogen spannt dabei vom Brutalismus über experimentellen Fertigbau bis hin zu Ikonen der organischen Architektur. Eine echte Zeitreise in die Nachkriegszeit ebenso wie zu ganz jungen Experimentalbauten – lassen Sie sich von der Vielfalt der Architekturikonen überraschen!",
  },
  {
    slug: "preisverleihung-aed-neuland-2023",
    titel: "Preisverleihung aed neuland 2023",
    datum: "2023-07-04",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Fest",
    teaser: "Mit Unterstützung der",
    text: 'Mit Unterstützung der Karl Schlecht Stiftung und weiterer Förder:innen lobt der aed 2023 zum neunten Mal den interdisziplinären Nachwuchswettbewerb „neuland“ aus. Zur Teilnahme berechtigt waren Studierende und Absolvent:innen von Universitäten, Akademien und Hochschulen, die zum Zeitpunkt des Einsendeschlusses am 31. März 2023 nicht älter als 28 Jahre waren. Je einen 1. Preis werden in jeder der fünf ausgelobten Kategorien prämiert, dieser ist mit einem Preisgeld in Höhe von 2.000 Euro dotiert. Die Preisgelder wurden gespendet von Atelier Brückner, PHOENIX , Rat für Formgebung, studiokurbos und Werner Sobek . Außerdem gibt es bis zu vier Anerkennungen pro Kategorie. Wir freuen ins sehr, Sie zu unserer Preisverleihung "aed neuland 2023" im Haus der Architekten in Stuttgart einladen zu dürfen. Ein großes Dankeschön gilt auch der hochprofessionellen Jury, sie hat aus 240 Einreichungen insgesamt 23 Preisträger:innen in den fünf Kategorien ausgewählt. Die Preisträger:innen werden bei der Preisverleihung das erste Mal der Öffentlichkeit präsentiert. Wir ehren an diesem Abend, mit Übergabe der Gewinner-Urkunden und Preisgelder, nicht nur die Preisträger:innen – die fünf 1. Preise stellen ihre Projekte auch persönlich in kurzen Vorträgen vor. Die ausgezeichneten Arbeiten werden ab diesem Zeitpunkt auf www.aed-neuland.de freigeschaltet. Im Anschluss laden wir Sie ein in den Garten der A',
  },
  {
    slug: "young-professionals-other-ways-of-working-as-an-architect",
    titel: "Young Professionals: Other ways of ... working as an architect!",
    datum: "2023-06-28",
    uhrzeit: "18:30–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser: "Vortrags- und Diskussionsveranstaltung",
    text: 'Vortrags- und Diskussionsveranstaltung Willkommen zur ersten Ausgabe unserer neuen Veranstaltungsreihe „Young Professionals: Other ways of ...“. Wir wollen zeigen, wie verschieden die Arbeitsbereiche junger Gestalter heute sein können. Unsere Reihe soll Impulse geben für andere (Lebens- und Arbeits-)Wege sowie einen Ort für den Austausch zwischen Disziplinen und Generationen schaffen. In Architektur, Engineering und Design ändern sich – wie auch in anderen Teilen der Gesellschaft – das Selbstverständnis der eigenen Profession ebenso wie die Sicht von außen. Agenturen und Planungsbüros werden interdisziplinärer und diverser. Wir wollen erfahren, wie sich Young Professionals aufstellen und was ihnen heute wichtig ist für den Beruf. Wie verändert sich ihr Arbeiten - und was bleibt gleich? In der ersten Ausgabe von "Young Professionals" sprechen wir mit Architekt:innen und Planer:innen, die ganz unterschiedliche Wege gehen – die aber alle das Gestalten nicht sein lassen wollen... Wir wollen erfahren, welche Möglichkeiten die neue Generation sieht (und nutzt), um eigene Interessen, Lebensentwürfe oder Engagements mit dem Berufsleben zu verbinden. Übrigens: Der Ort unserer Veranstaltung passt zum Thema - die Bar "Studio Amore", eine kreative Zwischennutzung des ehemaligen Foyers des Hotels am Schlossgarten. Auch wer nicht zur Veranstaltung kommen kann - es lohnt sich sicher, hier ein',
  },
  {
    slug: "aed-on-tour-venedig-architekturbiennale-und-mehr",
    titel: "aed on Tour: Venedig – Architekturbiennale und mehr",
    datum: "2023-06-23",
    ort: "Stuttgart",
    format: "Führung",
    teaser: "Fachexkursion mit Fortbildungspunkten",
    text: "Fachexkursion mit Fortbildungspunkten In Kooperation mit ReiseArchitekTour*Claudia Epple, laden wir Sie ein, zu einer 3-tägigen Entdeckungsreise durch die Geschichte und die Gegenwart Venedigs. Ob auf Spaziergang durch enge Gasse oder auf dem Wasserweg. Wir nehmen Sie mit auf diese Fachexkursion zur Fortbildung für Architekt:innen sowie Interessierte und Neugierige der Architektur, Kunst und Stadt am Wasser. Und ebenso, kehren wir ein in typische, venezianische Restaurants, genießen Momente am Wasser und lassen mit anderen Teilnehmer:innen das Erlebte Revue passieren. 1. Tag: Start im Stadtteil Dorsoduro und gleich gehen wir exklusiv mit einer Expertin durch das Guggenheim Museum. Freuen Sie sich zu den ersten Besucher:innen der Procuratie Vecchi mit ihren neu gestalteten Ausstellungsräumen von David Chipperfield Architects zu gehören. Nach einer Kaffeepause geht es weiter in die Welt von Fortuny: Samt und Seide im Handdruckverfahren – eine Traumwelt – Sie werden es genießen. Beeindruckende Handwerksarbeiten finden wir in einem Palazzo – umgebaut zu einem Museum. Die Architekten des Umbaus treffen wir u.a. auch in ihrem Büro. Die Tour endet an diesem Tag in einem Palazzo mit Biennale-Beitrag im Herzen von Venedig. 2. Tag: Das Highlight dieser Architekturreise – der Besuch der Architekturbiennale in den Giardini und im Arsenale. Wir starten mit einem Vortrag zur Biennale und im ",
  },
  {
    slug: "lernort-vector-academy",
    titel: "Lernort: Vector Academy",
    datum: "2023-06-20",
    uhrzeit: "18:00–20:00",
    ort: "Stuttgart",
    format: "Führung",
    teaser: "Führung und Vortrag",
    text: "Führung und Vortrag Das neue Schulungszentrum des IT-Spezialisten Vector in Stuttgart-Weilimdorf ist der erste Bestandsanbau, der von der Gesellschaft für Nachhaltiges Bauen (DGNB) mit den Kategorien Platin und Diamant ausgezeichnet wurde. Größtmögliche Nachhaltigkeit war im Planungsprozess von Anfang an das Ziel. Den Kunden aus der Automobilindustrie soll hier optimales Ambiente für Schulungen zu den eigenen Softwarelösungen geboten werden. Welche Werte bei der Gestaltung des L-förmigen Anbaus im Vordergrund standen, wie genau dieser Begegnungsort bis hin zur Landschaftsgestaltung konzipiert und umgesetzt wurde, sind die Themen des Abends. Bauherr, Innenarchitekten und DGNB geben uns Einblick in die planerischen Herausforderungen und komplexen Zertifizierungen. Eine Führung durch die Räumlichkeiten – exklusiv für den aed – schließt sich an.",
  },
  {
    slug: "werner-sobek-die-randbedingungen-des-zukuenftigen",
    titel: "Werner Sobek: Die Randbedingungen des Zukünftigen",
    datum: "2023-05-25",
    uhrzeit: "16:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser: "Vorträge",
    text: "Vorträge Mehr als drei Jahrzehnte hat Werner Sobek an diversen Hochschulen weltweit darüber geforscht und gelehrt, wie wir unsere gebaute Umwelt leichter, nachhaltiger und gleichzeitig atemberaubend schön gestalten können. In seiner Abschiedsvorlesung an der Universität Stuttgart zieht er nun eine Zwischenbilanz. Welche Erkenntnisse konnte er bislang gewinnen und welche Fragestellungen sind noch offen? Was sind in den Augen von Werner Sobek die Randbedingungen, die unsere gebaute Umwelt zukünftig prägen werden? Welche Möglichkeiten haben Architekten, Ingenieure und Designer schon heute, um die vor uns liegenden Herausforderungen wie Klimawandel, Ressourcenschwund und demographischen Wandel bewältigen zu können und was muss sich noch ändern? Die Abschiedsvorlesung von Prof. Sobek wird ergänzt durch eine Rede seines langjährigen Freundes und Weggefährten Christoph Ingenhoven. Der Ministerpräsident des Landes Baden-Württemberg, Herr Winfried Kretschmann, und der Rektor der Universität Stuttgart, Herr Prof. Wolfram Ressel, sprechen Grußworte. Im Anschluss an die Veranstaltung gibt es die Möglichkeit, bei einem Glas Sekt im Foyer das Gehörte im Gespräch zu vertiefen. Referenten: Prof. Dr. Werner Sobek (Universität Stuttgart), Christoph Ingenhoven (ingenhoven architects), Winfried Kretschmann (Ministerpräsident des Landes Baden-Württemberg), Prof. Dr. Wolfram Ressel (Universität Stut",
  },
  {
    slug: "lebenswege-hans-sommer",
    titel: "Lebenswege: Hans Sommer",
    datum: "2023-05-17",
    uhrzeit: "19:00–21:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser: "Podiumsgespräch",
    text: "Podiumsgespräch In der Reihe „Lebenswege“ bittet der aed Persönlichkeiten, über ihren beruflichen und persönlichen Werdegang zu berichten und zu zeigen, wie sie ihr ganz persönliches Neuland betreten, erforscht und entwickelt haben. Wir freuen uns sehr, bei unserer Lebenswege-Veranstaltung diesmal den Gründer eines der größten deutschen Planungsbüros als unseren Gast begrüßen zu dürfen Prof. Hans Sommer. Was 1970 in Stuttgart als kleines Ingenieurbüro mit drei Mitarbeitern begann, hat sich mittlerweile zu einem weltweit tätigen Unternehmen mit mehr als 4.000 Mitarbeitenden entwickelt. Der Einstieg erfolgte über die Anwendung der Netzplantechnik auf Bauprojekte. Wesentliche Grundlage für den Erfolg aber war eine Neuentwicklung für die aktive Steuerung der Bau- und Betriebskosten eine wichtige Innovation für die Planung. Seitdem kamen viele weitere Neuerungen und Dienstleistungen hinzu. Mit dem (Co-)Gründer und Namensgeber dieses Unternehmens wollen wir nicht nur darüber sprechen, wie er seine Firma aufgebaut hat und welche Rolle der Standort Stuttgart hierbei spielte. Wir wollen auch einen Blick zurück auf die Veränderung des Bauwesens in den letzten fünf Jahrzehnten werfen und einen Blick in die Zukunft wagen. Wie können wir in den kommenden Jahren bauen, wie werden wir bauen, wie müssen wir bauen?",
  },
  {
    slug: "hospitality-design-wie-wohlfuehlorte-entstehen-das-emilu",
    titel: "Hospitality Design: Wie Wohlfühlorte entstehen – das EmiLu",
    datum: "2023-05-16",
    uhrzeit: "18:00–20:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser: "Architekturführung",
    text: "Architekturführung Wo einst ein Verwaltungsgebäude aus den 1960er-Jahren stand, präsentiert sich nun im Herzen Stuttgarts das Designhotel EmiLu. Mit behutsamen Eingriffen haben die Architekten von blocher partners der Fassade Charakterzüge verliehen, welche die neue Funktion als Hotel sichtbar machen. Stand das Gebäude mit seiner funktional ausgerichteten Architektur und seinen horizontalen Fensterbändern bislang in Kontrast zur Umgebung und bildete einen stilistischen Bruch zur angrenzenden, kleinteiligen Altstadt, avanciert es nun zum eleganten Auftritt mit höchsten Aufenthaltsqualitäten. Gleichzeitig fungiert die Transformation als Paradebeispiel für innerstädtische Verdichtung und nachhaltiges Bauen. Neben der Fassadengestaltung zeichnet das Stuttgarter Planungsbüro für das Interior Design verantwortlich, das in enger Abstimmung mit der Bauherrin Petra Bräutigam entwickelt wurde und bis ins kleinste Detail durchdacht ist. Sorgfältig kuratierte Midcentury-Möbel und Designklassiker treffen hier auf ein kraftvolles Farbkonzept, das sich durch alle Räumlichkeiten zieht und dem Boutique-Hotel ein ganz besonderes Ambiente verleiht. Bei der Veranstaltung gewährt die verantwortliche Innenarchitektin Anja Pangerl, Partnerin bei blocher partners, exklusive Einblicke in die Welt des Hospitality Designs und verrät, wie richtige Wohlfühlorte entstehen. Ebenso begleitet der Gründer und G",
  },
  {
    slug: "shift-kunst-und-kuenstliche-intelligenz",
    titel: "SHIFT: Kunst und Künstliche Intelligenz",
    datum: "2023-04-28",
    uhrzeit: "18:00–20:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser: "Kuratorenführung",
    text: "Kuratorenführung Künstliche Intelligenz ist nicht nur in aller Munde, sondern nimmt schon heute Einfluss auf politische, wirtschaftliche und soziale Entwicklungen und Entscheidungen zum Teil sichtbar und bewusst, zum Teil ohne öffentliches Bewusstsein hierfür. Als Schlüsseltechnologie des 21. Jahrhunderts ist KI längst in der Mitte der Gesellschaft angekommen. Mit ihr verbinden sich sowohl Hoffnungen als auch Bedenken. Die vom Kunstmuseum Stuttgart zusammen mit dem Museum Marta Herford entwickelte Ausstellung SHIFT untersucht, wie digitale Technologien das Zusammenwirken von Mensch, Natur und Technik verändern. Die in der Ausstellung gezeigten Werke basieren auf Untersuchungen zu realer und künstlicher Körperlichkeit, digitaler Überwachung, biologischer Intelligenz und hybriden Lebensformen. Die Künstler:innen stellen dabei auch die Frage nach der ethischen Verantwortung im Umgang mit KI. Bei unserer Führung mit der verantwortlichen Kuratorin befassen wir uns nicht nur mit ausgewählten Kunstwerken, die in der Ausstellung zu sehen sind. Wir erfahren auch, welche Trends und Veränderungen digitale Technologien in der Kunstszene auslösen und welche analogen Schwierigkeiten es bei der Vorbereitung der Ausstellung zu bewältigen gab... Referentin: Dr. Eva Froitzheim (Kuratorin, Kunstmuseum Stuttgart)",
  },
  {
    slug: "stuttgarts-gruene-mitte-die-neue-calwer-passage",
    titel: "Stuttgarts grüne Mitte: die neue Calwer Passage",
    datum: "2023-04-21",
    uhrzeit: "18:00–20:00",
    ort: "Stuttgart",
    format: "Vortrag",
    teaser: "Architekturführung",
    text: "Architekturführung Am geographischen Mittelpunkt der Landeshauptstadt steht die denkmalgeschützte Calwer Passage - seit kurzem erstrahlt sie nun in neuem Glanz. Das die Passage umgebende Gebäude wurde abgerissen und durch einen eindrucksvollen Neubau ersetzt. Dieser ist sowohl an der Fassade als auch auf dem Dach komplett begrünt. Das von Christoph Ingenhoven entworfene Gebäude ist ein wichtiger Schritt auf dem Weg hin zu mehr Natur in unseren Städten. Der Neubau am Rotebühlplatz wird durch rund 2.000 großformatige Pflanzgefäße intensiv begrünt. Die Begrünung ist in horizontalen Bändern geschossweise übereinander angeordnet und teilweise durch vertikale Rankhilfen untereinander verbunden. Auf dem Dach finden sich verschiedenste Gehölze und Baumarten. So entsteht ein atmender Stadtraum, der dazu beiträgt, lokale Feinstaubkonzentrationen zu reduzieren und der sommerlichen Überhitzung von bebautem Gebiet entgegenzuwirken. Bei unserer Architekturführung legen wir den Schwerpunkt auf das, was die neue Calwer Passage einzigartig macht: die Begrünung. Wir erfahren, welche Besonderheiten eine solche Fassade mit sich bringt, was sie für Planung, Bau und Betrieb bedeutet, warum auch eine grüne Fassade im Winter braun sein darf und wie sich das Bild unserer Innstädte (nicht nur) aufgrund der bei der Calwer Passage gemachten Erfahrungen künftig verändert wird.",
  },
];

export type Person = {
  name: string;
  rolle: string;
  statement?: string;
  link?: string;
  links?: { url: string; typ: "website" | "linkedin" | "instagram" }[];
  slug?: string;
  email?: string;
};

// Statements: Originalzitate von den Statement-Seiten der Bestands-Website
export const vorstand: Person[] = [
  {
    name: "Dr. Frank Heinlein",
    slug: "frank-heinlein",
    email: "frank.heinlein@aed-stuttgart.de",
    rolle: "Erster Vorsitzender",
    statement:
      "„Die Arbeit im aed ermöglicht das Kennenlernen von und den Umgang mit zahllosen interessanten Themen und Personen. Das ehrenamtliche Engagement, das für Konzeption und Vorbereitung von 20 Veranstaltungen im Jahr erforderlich ist, ist beachtlich – es eröffnet aber einen unerschöpflichen Vorrat an Erfahrungen mit der menschlichen Kreativität, der seinesgleichen sucht.“ – Dr. Frank Heinlein studierte Geschichte in Berlin, Straßburg, Edinburgh, Freiburg und Florenz und ist seit vielen Jahren für die Unternehmenskommunikation der Werner Sobek Gruppe verantwortlich.",
  },
  {
    name: "Johanna Neves Pimenta",
    slug: "johanna-neves-pimenta",
    email: "johanna.pimenta@aed-stuttgart.de",
    rolle: "Zweite Vorsitzende",
    statement:
      "„Kreativschaffende bauen von Berufs wegen Brücken: Der Austausch untereinander stärkt uns dabei. Mit dem aed bieten wir eine Plattform für einen offenen Dialog. Hier begegnen sich die verschiedenen Disziplinen auf Augenhöhe, unabhängig von der Karriereebene – von neuland-Newcomern bis zu Lebenswege-Legenden.“ – Johanna Neves Pimenta ist Chefredakteurin von md INTERIOR DESIGN ARCHITECTURE.",
  },
  {
    name: "Sara Dahme",
    slug: "sara-dahme",
    email: "sara.dahme@aed-stuttgart.de",
    rolle: "Vorstand Kommunikation",
    statement:
      "„Ein Leben ohne gute Gestaltung ist möglich, aber sinnlos! Ich liebe es, Menschen zusammenzubringen und einen offenen Austausch anzuregen, Ungewohntes miteinander zu verknüpfen und neue Netzwerke zu etablieren – für mich ist der aed ein echter Inkubator und der Beweis dafür, dass es im Stuttgarter Kessel nur so vor Kreativität brodelt.“ – Sara Dahme ist Kunst- und Kulturvermittlerin und freie Kuratorin.",
  },
  {
    name: "Frank Seeger",
    slug: "frank-seeger",
    email: "info@aed-stuttgart.de",
    rolle: "Vorstand Finanzen",
    statement:
      "„Selbst für mich als Steuerberater geben die Veranstaltungen des aed immer wieder neue Einblicke in die Welt von Architektur und Design. Vor allem der Nachwuchswettbewerb aed neuland, gefördert von der Karl Schlecht Stiftung – immer ein toller Einblick in die Ideen junger Gestalter.“ – Frank Seeger ist Steuerberater mit eigener Kanzlei und hat den aed-Vorstand Finanzen 2014 übernommen.",
  },
  {
    name: "Prof. Dr. Dr. E.h. Dr. h.c. Werner Sobek",
    slug: "werner-sobek",
    email: "info@aed-stuttgart.de",
    rolle: "Ehrenvorsitzender",
    statement:
      "„Wo sonst, wenn nicht in Stuttgart, hätten wir den aed gründen sollen? In dieser Stadt, in dieser Region, in der man eine anderswo in der Welt kaum erreichte technisch-wissenschaftliche Kompetenz vorfindet, in der führende Persönlichkeiten aus Graphik, Schmuck, Industrial Design, Automobildesign und anderen Bereichen des Gestaltens auf absolutem Spitzenniveau lehren und arbeiten.“",
  },
];

export const beirat: Person[] = [
  {
    name: "Stefan Behnisch",
    slug: "stefan-behnisch",
    rolle: "Architekt, Behnisch Architekten",
    link: "https://behnisch.com",
    statement:
      "„An die Gründung des aed erinnere ich mich noch gut. In Stuttgart, einer Stadt vieler Architektinnen und Architekten, Designerinnen und Designer, Ingenieurinnen und Ingenieure, erschien es verwunderlich, dass nicht schon früher etwas Vergleichbares entstanden ist – eine Institution, die informiert über das, was hier geschaffen wird, und ein Forum für Austausch bietet.“",
  },
  {
    name: "Lutz Dietzold",
    slug: "lutz-dietzold",
    rolle: "CEO, Rat für Formgebung",
    link: "https://www.gdc.de",
    statement:
      "„Der aed vernetzt auf hervorragende und einzigartige Weise die vielseitige kreative Kompetenz im Raum Stuttgart.“ – Lutz Dietzold ist seit 2002 Geschäftsführer des Rat für Formgebung und u.a. Vorsitzender der Stiftung Deutsches Design Museum.",
  },
  {
    name: "Dr. Ulrike Groos",
    slug: "ulrike-groos",
    rolle: "Direktorin, Kunstmuseum Stuttgart",
    link: "https://www.kunstmuseum-stuttgart.de",
    statement:
      "„Gerne führe ich seit 2010 die Kooperationen mit dem aed fort, denn spätestens seit meinem Studium gilt mein Interesse grenzüberschreitenden Projekten und interdisziplinärem Denken – und genau dafür steht der aed.“",
  },
  {
    name: "Dr. Petra Kiedaisch",
    slug: "petra-kiedaisch",
    rolle: "Geschäftsführerin, av edition",
    link: "https://www.avedition.de",
    statement:
      "„Ob Berlin, Köln oder München – in keiner anderen Metropole gibt es eine ähnliche Plattform wie den aed, der Kreative aus verschiedenen Disziplinen zusammenbringt. Genau darin liegt seine Stärke: Menschen und Kompetenzen vernetzen.“",
  },
  {
    name: "Andreas Kurbos",
    slug: "andreas-kurbos",
    rolle: "Gründer und CEO, studiokurbos",
    link: "https://www.kurbos.com",
    statement:
      "„Der aed ist für mich eine bedeutsame Plattform und wichtiger Anlaufpunkt für Gestalter. Mit der Förderung junger Designer, Architekten und Ingenieure stellen wir die Weichen für eine nachhaltige Zukunft.“",
  },
  {
    name: "Johannes Milla",
    slug: "johannes-milla",
    rolle: "Creative Director, Milla & Partner",
    link: "https://www.milla.de",
    statement:
      "„Szenografische Konzepte und Design sind der zweite Schritt. Der geht nicht ohne den ersten: Respekt vor dem Thema und Empathie für das Publikum.“",
  },
  {
    name: "Markus Müller",
    slug: "markus-mueller",
    rolle: "Architekt, Präsident AKBW",
    link: "https://www.akbw.de",
    statement:
      "„Baden-Württemberg – Stuttgart als Gravitationszentrum – versammelt eine einzigartige Bandbreite innovationstreibender Kreativität. Der aed ist eine der wichtigen Austauschplattformen zwischen den Disziplinen und hilft, Transformationsprozesse im wahrsten Sinne des Wortes gut zu gestalten.“",
  },
  {
    name: "Silvia Olp",
    slug: "silvia-olp",
    rolle: "Public Relations, Architecture & Design",
    statement:
      "„Der aed ist akzeptiert und wächst noch immer – die Veranstaltungen sind regelmäßig ausgebucht.“ – Silvia Olp begleitet den aed seit dem ersten öffentlichen Auftritt im Kunstmuseum Stuttgart 2004 und ist Initiatorin des Nachwuchswettbewerbs neuland.",
  },
  {
    name: "Prof. Dr. phil. Stephan Trüby",
    slug: "stephan-trueby",
    rolle: "Direktor IGmA, Universität Stuttgart",
    link: "https://www.igma.uni-stuttgart.de",
    statement:
      "„Architektur ist die vielleicht komplexeste Kulturtechnik, die die Menschheit hervorgebracht hat. Nirgendwo sonst fallen wirtschaftliche, technisch-wissenschaftliche, künstlerische, rechtliche, mediale, religiöse und politische Interessen so in eins wie beim Bauen.“",
  },
  {
    name: "Prof. Andreas Uebele",
    slug: "andreas-uebele",
    rolle: "Kommunikationsdesigner, büro uebele",
    link: "https://www.uebele.com",
    statement:
      "Andreas Uebele ist Gründungsmitglied des aed und entwickelte das Corporate Design des Vereins sowie das Erscheinungsbild der Wettbewerbsunterlagen von aed neuland. Er ist Professor für Visuelle Kommunikation und Mitglied im Type Directors Club und Art Directors Club New York.",
  },
];

// Die 16 Kooperationspartner aus dem Footer der Bestands-Website
export const partner = [
  "Architektenkammer Baden-Württemberg",
  "Art Directors Club für Deutschland",
  "Blickfang Designmesse",
  "BDA Wechselraum",
  "DDC Deutscher Design Club",
  "Design Center Baden-Württemberg",
  "Design Offices Stuttgart",
  "Hospitalhof",
  "IBA’27 Friends",
  "Kunstmuseum Stuttgart",
  "Landesmuseum Baden-Württemberg",
  "Rat für Formgebung",
  "Staatsgalerie Stuttgart",
  "Stadtpalais Stuttgart",
  "VDID Stuttgart",
  "Württembergischer Kunstverein",
];

// Die Dateien liegen seit dem Umzug unter public/downloads/ – früher lagen sie
// auf dem Jimdo-CDN der alten Seite und wären mit deren Abschaltung verschwunden.
export const downloads = [
  {
    titel: "aed Programm 2. Halbjahr 2026",
    beschreibung: "Alle Veranstaltungen von Juli bis Dezember 2026 im Überblick.",
    typ: "PDF, 0,7 MB",
    url: "/downloads/programmheft-2026-02.pdf",
  },
  {
    titel: "aed Programm 1. Halbjahr 2026",
    beschreibung: "Das Programm von Januar bis Juni 2026.",
    typ: "PDF, 0,9 MB",
    url: "/downloads/programmheft-2026-01.pdf",
  },
  {
    titel: "aed Beitrittserklärung",
    beschreibung: "Mitglied werden per Formular – ausfüllen und an die Geschäftsstelle senden.",
    typ: "PDF, 0,4 MB",
    url: "/downloads/aed-mitglied-werden.pdf",
  },
  {
    titel: "aed Info-Flyer (DE + EN)",
    beschreibung: "Kurzvorstellung des Vereins zum Weitergeben.",
    typ: "PDF, 5,5 MB",
    url: "/downloads/aed-flyer.pdf",
  },
  {
    titel: "aed Publikation „12 Jahre aed“",
    beschreibung: "Rückblick auf zwölf Jahre Vereinsarbeit.",
    typ: "PDF, 15,2 MB",
    url: "/downloads/aed-buch-12-jahre.pdf",
  },
  {
    titel: "aed Logo",
    beschreibung: "Das Vereinslogo für Presse und Partner.",
    typ: "JPG, 32 KB",
    url: "/bilder/presse/aed-logo-presse.jpg",
  },
];
