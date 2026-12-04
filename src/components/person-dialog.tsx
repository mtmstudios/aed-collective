import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Person } from "@/data/site";
import { personenBilder } from "@/data/bilder";
import { Bild } from "@/components/bild";
import { BildCredit } from "@/components/bild-credit";
import { MailLink } from "@/components/mail-link";

/** Porträt aus dem gesicherten Bildbestand der alten Website. */
export function personenBild(name: string) {
  const slug = name
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return personenBilder[slug];
}

export function initialen(name: string) {
  return name
    .replace(
      /^(Prof\. Dr\. phil\.|Prof\. Dr\. Dr\. E\.h\. Dr\. h\.c\.|Prof\. Dr\.|Dr\. Dr\.|Prof\.|Dr\.)\s+/i,
      "",
    )
    .split(" ")
    .filter(Boolean)
    .map((t) => t[0])
    .slice(0, 2)
    .join("");
}

const linkReihenfolge = { website: 0, linkedin: 1, instagram: 2 } as const;

/** Kontakt-Links: Website zuerst, dann LinkedIn/Instagram; altes `link` als Website. */
export function personLinks(person: Person) {
  const links = person.links?.length
    ? person.links
    : person.link
      ? [{ url: person.link, typ: "website" as const }]
      : [];
  const sortiert = [...links].sort((a, b) => linkReihenfolge[a.typ] - linkReihenfolge[b.typ]);
  const websites = sortiert.filter((l) => l.typ === "website").length;
  return sortiert.map((l) => {
    let label: string =
      l.typ === "linkedin" ? "LinkedIn" : l.typ === "instagram" ? "Instagram" : "Website";
    if (l.typ === "website" && websites > 1) {
      try {
        label = new URL(l.url).hostname.replace(/^www\./, "");
      } catch {
        /* Label bleibt „Website“ */
      }
    }
    return { url: l.url, label };
  });
}

export function PersonDialog({
  person,
  children,
  initials,
}: {
  person: Person;
  children: ReactNode;
  initials?: string;
}) {
  const bild = personenBild(person.name);

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto p-0 max-w-[375px] sm:max-w-[450px]">
        <DialogHeader className="sr-only">
          <DialogTitle>{person.name}</DialogTitle>
          <DialogDescription>{person.rolle}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col">
          <div className="relative w-full">
            {bild ? (
              <Bild
                src={bild}
                alt={`Porträt ${person.name}`}
                className="aspect-4/5 w-full bg-muted object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex aspect-4/5 w-full items-center justify-center bg-muted display-md text-foreground"
              >
                {initials ?? initialen(person.name)}
              </div>
            )}
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 sm:p-6">
              <h2 className="display-sm text-white">{person.name}</h2>
              <p className="meta mt-1 text-white/90">{person.rolle}</p>
              <BildCredit src={bild} variant="hell" className="mt-2" />
            </div>
          </div>
          <div className="w-full p-6 sm:p-8">
            {person.statement && (
              <div className="space-y-4 leading-relaxed">
                {person.statement
                  .split("\n")
                  .filter(Boolean)
                  .map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
              </div>
            )}
            {person.email && (
              <MailLink adresse={person.email} className="meta mt-6 inline-flex link-underline" />
            )}
            {personLinks(person).length > 0 && (
              <ul className="mt-4 space-y-1">
                {personLinks(person).map((l) => (
                  <li key={l.url}>
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="meta link-underline"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
