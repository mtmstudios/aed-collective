import { test } from "node:test";
import { strictEqual } from "node:assert";
import { events } from "./site";
import { kommendeTermine } from "../lib/termine";

const hand = () => events.find((event) => event.slug === "jung-und-hungrig-hand");

test("H A N D findet am 16. Dezember 2026 statt", () => {
  strictEqual(hand()?.datum, "2026-12-16");
});

test("H A N D findet von 19:00 bis 21:00 Uhr statt", () => {
  strictEqual(hand()?.uhrzeit, "19:00–21:00");
});

test("die Anmeldung führt zum angegebenen Eventfrog-Termin", () => {
  strictEqual(hand()?.anmeldung, "https://eventfrog.de/de/p/kurse-seminare/kunst-kultur/jung-hungrig-zu-gast-bei-hand-international-stuttgart-7530693118632416419.html");
});

test("H A N D ist am 11. Dezember der nächste aktuelle Termin", () => {
  strictEqual(kommendeTermine(events, "2026-12-11")[0]?.slug, "jung-und-hungrig-hand");
});