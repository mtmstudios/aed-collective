import { createFileRoute, Link } from "@tanstack/react-router";
import { aedStudio, beirat, events, partner, vorstand } from "@/data/site";
import { editorialBilder } from "@/data/bilder";
import { MitgliederSlider } from "@/components/mitglieder-slider";
import { EventCard, formatDatum } from "@/components/event-card";
import { LogoGrid, SectionTitle } from "@/components/ui-bits";
import { CoverSlider } from "@/components/cover-slider";
import neulandTeaser from "@/assets/neuland-startseite-2027-v4.png.asset.json";
import { schlussFormatiert } from "@/config/neuland-einreichung";
import { Bild } from "@/components/bild";
import { BildCredit } from "@/components/bild-credit";
import { HAUPTADRESSE } from "@/lib/adresse";
import { heuteISO, kommendeTermine, zeitraumLaeuft } from "@/lib/termine";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "aed e.V. – Architecture Engineering Design Stuttgart" },
      {
        name: "description",
        content:
          "Veranstaltungen, Austausch, Förderung: der aed e.V. verbindet Architektur, Engineering und Design in Stuttgart – mit dem Nachwuchswettbewerb neuland.",
      },
      { property: "og:title", content: "aed e.V. – Architecture Engineering Design Stuttgart" },
      {
        property: "og:description",
        content: "Veranstaltungen, Austausch und Förderung für Gestaltung in Stuttgart.",
      },
      { property: "og:url", content: `${HAUPTADRESSE}` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${HAUPTADRESSE}` }],
  }),
  component: Index,
});

function Index() {
  const heute = heuteISO();
  const kommende = kommendeTermine(events, heute);
  const studioLaeuft = zeitraumLaeuft(aedStudio.bis, heute);
  // Solange die Ausstellung läuft, führt der Studio-Block den Bereich an und die
  // nächsten zwei Termine stehen daneben; danach übernimmt der nächste Termin
  // den großen Platz. Damit stehen hier höchstens drei anstehende Termine – und
  // nie ein vergangener: der wandert mit dem Tageswechsel von allein ins
  // Programm-Archiv, ohne Deploy und ohne Zutun.
  const aufmacher = studioLaeuft ? undefined : kommende[0];
  const nebenan = (studioLaeuft ? kommende : kommende.slice(1)).slice(0, 2);
  // Vorstand und Beirat als Gesichter des Vereins, ohne Doppelungen
  const koepfe = [...vorstand, ...beirat].filter(
    (p, i, alle) => alle.findIndex((a) => a.name === p.name) === i,
  );

  return (
    <>
      {/* Titelseite: randabfallender Cover-Slider mit Didone-Zeile */}
      <section className="bleed relative" aria-labelledby="cover-titel">
        <div className="relative h-[clamp(420px,62vh,760px)] w-full overflow-hidden bg-muted md:h-[clamp(520px,78vh,860px)]">
          <CoverSlider
            bilder={editorialBilder}
            alt="Impressionen von Veranstaltungen des aed e.V. in Stuttgart"
            className="h-full w-full"
            itemClassName="w-full"
            zufall={false}
            tempo={0.9}
            hoverFaktor={6}
          />

          {/* möglichst schmaler vertikaler Verlauf – nur hinter der Schrift */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-black/95 via-black/65 to-transparent" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="shell pb-10 md:pb-16">
              <p className="eyebrow text-white/85">Herzlich Willkommen beim aed Stuttgart</p>
              {/* Einzeilig erst ab 768px: darunter passt die Zeile nicht in den
                  Bildschirm und wurde bisher rechts abgeschnitten. */}
              <h1 id="cover-titel" className="display-lg mt-4 text-white md:whitespace-nowrap">
                Architecture – Engineering – Design
              </h1>
              <p className="lead mt-5 max-w-xl text-white/90">
                Seit 2004 bringt der aed zusammen, was sonst getrennt entwirft.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/programm" className="btn-solid btn-solid-on-dark">
                  Programm
                </Link>
                <Link to="/mitglied-werden" className="btn-outline btn-outline-on-dark">
                  Mitglied werden
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Aufmacher-Raster: ein großer Termin, zwei begleitende */}
      <section className="shell py-14 md:py-20" aria-labelledby="programm-titel">
        <SectionTitle
          id="programm-titel"
          titel="Im Programm"
          kicker={
            kommende.length > 0 ? `Nächster Termin: ${formatDatum(kommende[0].datum)}` : undefined
          }
          href="/programm"
          linkText="Alle Termine"
          noRule
        />
        {studioLaeuft || aufmacher ? (
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-12">
            {studioLaeuft ? (
              /* Großer Beitrag: neues Format aed STUDIO, solange die Ausstellung läuft */
              <article className="md:col-span-7">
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
                <p className="eyebrow mt-4">Neues Format</p>
                <h3 className="display-md mt-2">aed STUDIO – ein Raum für Kunst und Gestaltung</h3>
                <p className="meta mt-2">
                  {formatDatum(aedStudio.von)} bis zum {formatDatum(aedStudio.bis)} · Christophstr.
                  6, 70178 Stuttgart
                </p>
                <p className="mt-4 max-w-prose">
                  Was entsteht, wenn eine Filmemacherin mit einem Architekten arbeitet oder Sound
                  auf Design trifft? Im aed STUDIO in Stuttgart-Mitte probieren junge Kunst- und
                  Gestaltungsschaffende genau das aus.
                </p>
              </article>
            ) : (
              aufmacher && (
                <div className="md:col-span-7">
                  <EventCard event={aufmacher} gross />
                </div>
              )
            )}
            <div className="grid gap-10 md:col-span-5 md:col-start-8">
              {nebenan.length > 0 ? (
                nebenan.map((e) => <EventCard key={e.slug} event={e} />)
              ) : (
                // Lieber ein ehrlicher Hinweis als eine leere Spalte. Vergangene
                // Termine auffüllen kommt nicht in Frage: ohne Kennzeichnung
                // sehen sie für Besucher wie anstehende aus.
                <p className="body-base text-muted-foreground">
                  Weitere Termine kündigen wir über unseren Newsletter, Instagram und unsere
                  WhatsApp-Gruppe an.
                </p>
              )}
            </div>
          </div>
        ) : (
          <p className="lead mt-10 text-muted-foreground">
            Zurzeit ist kein Termin angekündigt. Neue Veranstaltungen geben wir über unseren
            Newsletter bekannt – die vergangenen stehen im Programm-Archiv.
          </p>
        )}
      </section>

      {/* Die Köpfe des Vereins als Laufband */}
      <section className="bleed topic-rule" aria-labelledby="mitglieder-titel">
        <div className="shell flex flex-wrap items-baseline justify-between gap-3 pt-14 pb-10 md:pt-20">
          <div>
            <p className="eyebrow-muted">Die Köpfe hinter dem aed</p>
            <h2 id="mitglieder-titel" className="display-md mt-2">
              Vorstand und Beirat
            </h2>
          </div>
          <Link to="/verein" className="eyebrow link-underline">
            Zum Verein
          </Link>
        </div>
        <MitgliederSlider items={koepfe} />
        <div className="shell pt-10 pb-14 md:pb-20">
          <p className="meta">
            Getragen von rund 80 Fördermitgliedern und über 400 Personenmitgliedern.{" "}
            <Link to="/mitglieder" className="link-underline">
              Alle Mitglieder
            </Link>
          </p>
        </div>
      </section>

      {/* Manifest: Zitat als Doppelseite */}
      <section className="bleed bg-brand text-brand-foreground" aria-labelledby="mission-titel">
        <div className="shell grid gap-10 py-14 md:grid-cols-12 md:py-20">
          <h2 id="mission-titel" className="eyebrow md:col-span-3">
            Der Verein
          </h2>
          <div className="md:col-span-9">
            <blockquote className="display-md max-w-4xl">
              „Eine unglaubliche Menge Kreativität stammt aus Stuttgart, aber das weiß man nicht
              unbedingt, weil niemand darüber spricht."
            </blockquote>
            <p className="prose-editorial mt-8 max-w-2xl">
              Der aed ist eine von seinen Mitgliedern getragene, gemeinnützige Initiative. Ihr Ziel:
              die große Gestaltungskompetenz der Region Stuttgart – vom Produkt- und Grafikdesign
              über Multimedia und Engineering bis zur Architektur – zu fördern und der
              Öffentlichkeit nahezubringen.
            </p>
            <Link to="/verein" className="eyebrow mt-8 inline-block link-underline">
              Über den Verein
            </Link>
          </div>
        </div>
      </section>

      {/* neuland als eigenes Ressort */}
      <section
        className="theme-neuland shell bg-background text-foreground py-14 md:py-20"
        aria-labelledby="neuland-titel"
      >
        <SectionTitle id="neuland-titel" titel="neuland" kicker="Nachwuchswettbewerb" noRule />

        <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
          <div>
            <img
              src={neulandTeaser.url}
              alt="neuland 2027 – Nachwuchswettbewerb für Gestalter:innen, gefördert von der Karl Schlecht Stiftung"
              width={1000}
              height={600}
              loading="lazy"
              className="block h-auto w-full"
            />
          </div>
          <div>
            <p className="lead max-w-3xl">
              Der interdisziplinäre Wettbewerb für Studierende und Absolvent:innen bis 28 Jahre – in
              fünf Kategorien, gefördert von der Karl Schlecht Stiftung, 2027 zum elften Mal
              ausgelobt.
            </p>
            <p className="eyebrow mt-8">
              Einreichungsschluss {schlussFormatiert().split(" um")[0]}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/neuland" className="btn-solid">
                Zum Wettbewerb
              </Link>
              <Link to="/neuland/jury" className="btn-outline">
                Die Jury
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partner */}
      <section
        className="shell topic-rule bg-background py-14 md:py-20"
        aria-labelledby="partner-titel"
      >
        <SectionTitle id="partner-titel" titel="Kooperationspartner" />
        <div className="mt-10">
          <LogoGrid items={partner} solidYellow />
        </div>
        <p className="meta mt-8">
          Dazu rund 80 Fördermitglieder und über 400 Personenmitglieder.{" "}
          <Link to="/mitglieder" className="link-underline">
            Alle Mitglieder
          </Link>
        </p>
      </section>
    </>
  );
}
