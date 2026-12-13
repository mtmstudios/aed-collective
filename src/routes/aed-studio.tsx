import { createFileRoute } from "@tanstack/react-router";
import { aedStudio } from "@/data/site";
import { formatDatum } from "@/components/event-card";
import { PageHeader } from "@/components/ui-bits";
import { Bild } from "@/components/bild";
import { BildCredit } from "@/components/bild-credit";
import { HAUPTADRESSE } from "@/lib/adresse";

export const Route = createFileRoute("/aed-studio")({
  head: () => ({
    meta: [
      { title: "aed STUDIO – ein Raum für Kunst und Gestaltung" },
      { name: "description", content: "Kunst und Gestaltung in Stuttgart-Mitte: aed STUDIO mit FORM OF PLAY, Informationen zur Ausstellung, Adresse und Öffnungszeiten." },
      { property: "og:title", content: "aed STUDIO – ein Raum für Kunst und Gestaltung" },
      { property: "og:description", content: "Entdecke aed STUDIO und die Ausstellung FORM OF PLAY in Stuttgart-Mitte." },
      { property: "og:url", content: `${HAUPTADRESSE}/aed-studio` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${HAUPTADRESSE}/aed-studio` }],
  }),
  component: StudioPage,
});

function StudioPage() {
  return (
    <>
      <PageHeader eyebrow="Kunst und Gestaltung" titel="aed STUDIO" />
        <section className="shell topic-rule py-12 md:py-16" aria-labelledby="studio-beitrag-titel">
          <article className="grid gap-x-8 gap-y-8 md:grid-cols-12">
            <div className="md:col-span-12">
              <p className="eyebrow">Neues Format</p>
              <h2 id="studio-beitrag-titel" className="display-md mt-2">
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
                  fetchPriority="high"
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
    </>
  );
}
