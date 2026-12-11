import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { aedStudio, events, eventFormate } from "@/data/site";
import { referenten } from "@/data/referenten";
import { EventCard, formatDatum } from "@/components/event-card";
import { SectionTitle } from "@/components/ui-bits";
import { CoverSlider } from "@/components/cover-slider";

import { coverBilder } from "@/data/cover";
import { eventBilder } from "@/data/bilder";
import { Bild } from "@/components/bild";
import { BildCredit } from "@/components/bild-credit";
import { Button } from "@/components/ui/button";
import aktuellerFlyer from "@/assets/aed-2026-02.pdf.asset.json";
import { HAUPTADRESSE } from "@/lib/adresse";
import { heuteISO, kommendeTermine, vergangeneTermine, zeitraumLaeuft } from "@/lib/termine";

export const Route = createFileRoute("/programm/")({
  head: () => ({
    meta: [
      { title: "Programm – Veranstaltungen des aed e.V." },
      {
        name: "description",
        content:
          "Vorträge, Exkursionen, Werkstattgespräche und Feste des aed e.V. in Stuttgart – kommende Termine und Archiv.",
      },
      { property: "og:title", content: "Programm – Veranstaltungen des aed e.V." },
      { property: "og:description", content: "Alle Veranstaltungen des aed e.V. in Stuttgart." },
      { property: "og:url", content: `${HAUPTADRESSE}/programm` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${HAUPTADRESSE}/programm` }],
  }),
  component: ProgrammPage,
});

const coverfotos = coverBilder;

function ProgrammPage() {
  const [filter, setFilter] = useState<string>("Alle");
  const [archivOffen, setArchivOffen] = useState(false);
  const [referentenOffen, setReferentenOffen] = useState(false);

  const referentenSortiert = useMemo(
    () =>
      [...referenten].sort((a, b) => {
        const nn = (n: string) => n.split(" ").slice(-1)[0];
        return nn(a.name).localeCompare(nn(b.name), "de");
      }),
    [],
  );

  const heute = heuteISO();
  // Der Studio-Block – Filter wie Abschnitt – verschwindet mit dem Ende der
  // Ausstellung von allein. Das Enddatum steht in `aedStudio`.
  const studioLaeuft = zeitraumLaeuft(aedStudio.bis, heute);
  const nurStudio = studioLaeuft && filter === "aed STUDIO";

  const { kommend, letzte, archiv } = useMemo(() => {
    const grenzeDatum = new Date();
    grenzeDatum.setMonth(grenzeDatum.getMonth() - 2);
    const grenze = grenzeDatum.toISOString().slice(0, 10);
    const gefiltert = events.filter((e) => filter === "Alle" || e.format === filter);
    // Mehrtägige Termine laufen bis zu ihrem Schlusstag mit – sonst stünde eine
    // laufende Ausstellung ab dem zweiten Tag im Archiv.
    const vergangen = vergangeneTermine(gefiltert, heute);
    // Letzte Monate: alle Termine der letzten zwei Monate, mindestens aber die sechs jüngsten.
    const anzahl = Math.max(6, vergangen.filter((e) => e.datum >= grenze).length);
    return {
      kommend: kommendeTermine(gefiltert, heute),
      letzte: vergangen.slice(0, anzahl),
      archiv: vergangen.slice(anzahl),
    };
  }, [filter, heute]);

  return (
    <>
      <section className="bleed relative" aria-labelledby="programm-titel-head">
        <div className="relative h-[clamp(380px,52vh,620px)] w-full overflow-hidden bg-muted">
          <CoverSlider
            bilder={coverfotos}
            alt="Coverfotos vergangener Veranstaltungen des aed e.V."
            className="h-full w-full"
            itemClassName="h-full w-auto aspect-[1/1.414]"
            hoverFaktor={14}
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-black/95 via-black/65 to-transparent" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="shell pb-10 md:pb-14">
              <p className="eyebrow text-white/85">Programm</p>
              <h1 id="programm-titel-head" className="display-lg mt-4 text-white">
                Wann sehen wir uns?
              </h1>
              <p className="lead mt-5 max-w-2xl text-white/90">
                Rund 20 Mal im Jahr laden wir zu Vorträgen, Führungen, Studiobesuchen, Filmabenden
                und Festen ein. Weitere Termine kündigen wir über Newsletter, Instagram und unsere
                WhatsApp-Gruppe an.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="shell" aria-label="Filter nach Format">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 py-5">
          {["Alle", ...(studioLaeuft ? ["aed STUDIO"] : []), ...eventFormate].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => {
                setFilter(f);
                // Ohne kommende Termine zeigt nur das Archiv die passenden Artikel.
                if (f !== "Alle" && f !== "aed STUDIO") setArchivOffen(true);
              }}
              aria-pressed={filter === f}
              className={`font-sans text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                filter === f
                  ? "underline decoration-1 underline-offset-[6px]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Neues Format: aed STUDIO an erster Stelle, solange die Ausstellung läuft */}
      {studioLaeuft && (filter === "Alle" || filter === "aed STUDIO") && (
        <section className="shell topic-rule py-12 md:py-16" aria-labelledby="studio-titel">
          <article className="grid gap-x-8 gap-y-8 md:grid-cols-12">
            <div className="md:col-span-12">
              <p className="eyebrow">Neues Format</p>
              <h2 id="studio-titel" className="display-md mt-2">
                aed STUDIO – ein Raum für Kunst und Gestaltung
              </h2>
              <div className="mt-4 space-y-4">
                <p>
                  Was entsteht, wenn eine Filmemacherin mit einem Architekten arbeitet oder Sound
                  auf Design trifft?
                  <br />
                  Im aed STUDIO in Stuttgart-Mitte probieren junge Kunst- und Gestaltungsschaffende
                  genau das aus.
                </p>
                <div className="space-y-4">
                  <p>
                    aed STUDIO
                    <br />
                    Christophstr. 6
                    <br />
                    70178 Stuttgart
                  </p>
                  <p>Öffnungszeiten: Di – Fr 11:00 – 18:00 Uhr</p>
                </div>
              </div>
            </div>
            <div className="md:col-span-6">
              <div className="relative aspect-4/3 bg-muted">
                <BildCredit src="/bilder/event/aed-studio-form-of-play.webp" />
                <Bild
                  src="/bilder/event/aed-studio-form-of-play.webp"
                  alt="aed STUDIO – ein Raum für Kunst und Gestaltung"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_77%]"
                />
              </div>
            </div>
            <div className="md:col-span-6">
              <p className="eyebrow">Erste Ausstellung im aed STUDIO</p>
              <h3 className="display-md mt-2">FORM OF PLAY</h3>
              <div className="mt-6 max-w-prose space-y-4">
                <p>
                  Den Beginn unserer Ausstellungsreihe machen der Maler Marco Stanke und der
                  Stuttgarter Produktdesigner Alex Klein (studio creative underdogs).
                </p>
                <p>
                  FORM OF PLAY eröffnet am {formatDatum(aedStudio.von)} und ist bis zum{" "}
                  {formatDatum(aedStudio.bis)} zu sehen.
                </p>
                <p>
                  Mit FORM OF PLAY treffen zwei gestalterische Positionen aufeinander, die mehr
                  verbindet, als es zunächst scheint: die Lust am Experiment, das Spiel mit Material
                  und Form und die Freude daran, Konventionen zu hinterfragen.
                </p>
                <p>
                  Während Marco Stanke Leinwand, Farbe und Keilrahmen zu überraschenden Bildobjekten
                  und raumgreifenden Installationen transformiert, entwickelt Alex Klein expressive
                  Designobjekte zwischen Funktion, Skulptur und Experiment.
                </p>
                <p>
                  Ein spielerischer Dialog zwischen Kunst und Design, zwischen Zweck und
                  Zweckfreiheit, zwischen vertrauten Formen und neuen Perspektiven. Mutig,
                  unkonventionell und mit einer guten Portion Humor.
                </p>
                <p>
                  Zu jeder Ausstellung gibt es ein offenes Programm mit Talks, Konzerten,
                  Performances und Workshops. Komm vorbei, entdecke neue Arbeiten und misch dich ins
                  Gespräch ein.
                </p>
              </div>
            </div>
          </article>
        </section>
      )}

      {!nurStudio && (
        <section className="shell topic-rule py-12 md:py-16" aria-labelledby="kommend-titel">
          <SectionTitle id="kommend-titel" titel="Kommende Termine" />
          {kommend.length === 0 ? (
            // Ohne Filter stimmt "für dieses Format" nicht – dann ist schlicht
            // nichts angekündigt, und ein Hinweis auf den Newsletter ist
            // nützlicher als eine Fehlmeldung.
            <p className="lead mt-8 text-muted-foreground">
              {filter === "Alle"
                ? "Zurzeit ist kein Termin angekündigt. Neue Veranstaltungen geben wir über unseren Newsletter bekannt – im Archiv unten stehen die vergangenen."
                : "Für dieses Format ist derzeit kein Termin geplant."}
            </p>
          ) : (
            <>
              <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                <article className="group">
                  <div className="img-zoom relative aspect-3/2 bg-muted">
                    <Bild
                      src={coverfotos[coverfotos.length - 1]}
                      alt="Aktuelles Programmheft des aed e.V."
                      loading="lazy"
                      decoding="async"
                      className="grayscale-hover h-full w-full object-cover"
                    />
                    <BildCredit src={coverfotos[coverfotos.length - 1]} />
                  </div>
                  <p className="eyebrow mt-4">Download</p>
                  <h3 className="display-sm mt-2">Aktueller Flyer</h3>
                  <p className="meta mt-2">Programmheft · aed e.V.</p>
                  <p className="mt-3 body-base">
                    Das aktuelle Programmheft mit allen Terminen des Halbjahres.
                  </p>
                  <Button asChild variant="area" className="mt-4">
                    <a href={aktuellerFlyer.url} target="_blank" rel="noopener noreferrer">
                      PDF herunterladen
                    </a>
                  </Button>
                </article>
                {kommend.map((e) => (
                  <EventCard key={e.slug} event={e} />
                ))}
                <article className="group">
                  <Link to="/mitglied-werden" className="block">
                    <div className="img-zoom relative aspect-3/2 bg-muted">
                      <Bild
                        src={eventBilder["jung-und-hungrig-haus-otto"]}
                        alt="jung & hungrig – Studio-Besuch"
                        loading="lazy"
                        decoding="async"
                        className="grayscale-hover h-full w-full object-cover"
                      />
                      <BildCredit src={eventBilder["jung-und-hungrig-haus-otto"]} />
                    </div>
                    <p className="eyebrow mt-4">jung & hungrig</p>
                    <h3 className="display-sm mt-2">Reihe für die nächste Generation</h3>
                    <p className="mt-3 body-base">
                      Mit der Reihe „jung & hungrig" besuchen wir regelmäßig aufstrebende junge
                      Studios – Vorträge, Führungen und Studiobesuche, bei denen du genau die Leute
                      triffst, die deine Arbeit interessieren.
                    </p>
                  </Link>
                </article>
              </div>
              <Link to="/mitglied-werden" className="btn-solid mt-10">
                Mitglied werden
              </Link>
            </>
          )}
        </section>
      )}

      {!nurStudio && (
        <section className="bleed programm-archiv bg-brand" aria-labelledby="archiv-titel">
          <div className="shell py-14 md:py-20">
            <p id="archiv-titel" className="eyebrow-muted">
              Archiv
            </p>
            <h2 className="display-sm mt-4">Letzte Monate</h2>
            {letzte.length > 0 ? (
              <div className="mt-6 mb-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {letzte.map((e) => (
                  <EventCard key={e.slug} event={e} />
                ))}
              </div>
            ) : (
              <p className="mt-6 mb-10 text-muted-foreground">Noch keine vergangenen Termine.</p>
            )}
            <button
              type="button"
              onClick={() => setArchivOffen((v) => !v)}
              aria-expanded={archivOffen}
              className="mt-4 flex w-full items-baseline justify-between gap-4 rounded-full px-6 py-4 text-left transition-colors hover:bg-white"
            >
              <h2 className="display-sm">Termine davor</h2>
              <span className="eyebrow shrink-0">
                {archivOffen ? "Schließen" : `${archiv.length} Termine`}
              </span>
            </button>
            {archivOffen && (
              <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {archiv.map((e) => (
                  <EventCard key={e.slug} event={e} />
                ))}
              </div>
            )}

            <div className="mt-10 pt-6">
              <button
                type="button"
                onClick={() => setReferentenOffen((v) => !v)}
                aria-expanded={referentenOffen}
                className="flex w-full items-baseline justify-between gap-4 rounded-full px-6 py-4 text-left transition-colors hover:bg-white"
              >
                <h3 id="referenten-titel" className="display-sm">
                  Referent:innen
                </h3>
                <span className="eyebrow shrink-0">
                  {referentenOffen ? "Schließen" : `${referenten.length} Personen`}
                </span>
              </button>
              {referentenOffen && (
                <>
                  <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                    {referentenSortiert.map((r) => (
                      <li key={`${r.name}-${r.org}`} className="pb-2">
                        <span className="block body-base">{r.name}</span>
                        <span className="meta block">
                          {r.url ? (
                            <a
                              href={r.url}
                              target="_blank"
                              rel="noreferrer"
                              className="link-underline"
                            >
                              {r.org}
                            </a>
                          ) : (
                            r.org
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/referenten" className="eyebrow link-underline mt-8 inline-block">
                    Zur vollständigen Referent:innen-Seite
                  </Link>
                </>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
