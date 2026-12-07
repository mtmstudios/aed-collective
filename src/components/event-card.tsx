import { Link } from "@tanstack/react-router";
import type { EventItem } from "@/data/site";
import { eventBilder } from "@/data/bilder";
import { BildCredit } from "@/components/bild-credit";
import { Bild } from "@/components/bild";

export function formatDatum(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

/** Datumszeile eines Termins – bei mehrtägigen Formaten als Zeitraum. */
export function formatZeitraum(event: EventItem) {
  return event.datumEnde
    ? `${formatDatum(event.datum)} – ${formatDatum(event.datumEnde)}`
    : formatDatum(event.datum);
}

export function EventCard({ event, gross = false }: { event: EventItem; gross?: boolean }) {
  const bild = eventBilder[event.slug];

  return (
    <article className="group">
      <Link to="/programm/$slug" params={{ slug: event.slug }} className="block">
        <div className={`img-zoom relative bg-muted ${gross ? "aspect-4/3" : "aspect-3/2"}`}>
          <BildCredit src={bild} />
          {bild ? (
            <Bild
              src={bild}
              alt={`${event.titel} – ${event.ort}`}
              loading="lazy"
              decoding="async"
              className="grayscale-hover h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-muted" aria-hidden="true" />
          )}
        </div>

        <p className="eyebrow mt-4">{event.format}</p>
        <h3 className={`mt-2 ${gross ? "display-md" : "display-sm min-h-[2lh]"}`}>{event.titel}</h3>
        <p className="meta mt-2">
          <time dateTime={event.datum}>{formatZeitraum(event)}</time>
          {" · "}
          {event.ort}
        </p>
        <p className={"mt-3 " + (gross ? "body-lg" : "body-base")}>{event.teaser}</p>
      </Link>
    </article>
  );
}
