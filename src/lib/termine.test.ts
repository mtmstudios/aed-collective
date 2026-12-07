import { test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert";
import { kommendeTermine, stehtAn, vergangeneTermine, zeitraumLaeuft } from "./termine";
import type { EventItem } from "../data/site";

const termin = (slug: string, datum: string, datumEnde?: string) =>
  ({
    slug,
    titel: slug,
    datum,
    ...(datumEnde ? { datumEnde } : {}),
    ort: "Stuttgart",
    format: "Vortrag",
    teaser: "",
    text: "",
  }) as EventItem;

const HEUTE = "2026-12-07";

test("ein Termin am heutigen Tag steht noch an", () => {
  strictEqual(stehtAn(termin("heute", HEUTE), HEUTE), true);
});

test("ein Termin von gestern ist vorbei", () => {
  strictEqual(stehtAn(termin("gestern", "2026-12-06"), HEUTE), false);
});

test("eine laufende Ausstellung steht an, obwohl sie längst begonnen hat", () => {
  strictEqual(stehtAn(termin("studio", "2026-12-05", "2027-02-28"), HEUTE), true);
});

test("am Tag nach dem Schlusstag ist die Ausstellung vorbei", () => {
  strictEqual(stehtAn(termin("studio", "2026-12-05", "2026-12-06"), HEUTE), false);
});

test("kommende Termine stehen aufsteigend, vergangene absteigend", () => {
  const alle = [
    termin("spaet", "2027-01-20"),
    termin("alt", "2026-10-01"),
    termin("bald", "2026-12-09"),
    termin("aelter", "2026-09-01"),
  ];
  deepStrictEqual(
    kommendeTermine(alle, HEUTE).map((e) => e.slug),
    ["bald", "spaet"],
  );
  deepStrictEqual(
    vergangeneTermine(alle, HEUTE).map((e) => e.slug),
    ["alt", "aelter"],
  );
});

test("jeder Termin ist genau einmal einsortiert", () => {
  const alle = [
    termin("a", "2026-12-07"),
    termin("b", "2026-12-06"),
    termin("c", "2026-12-05", "2026-12-07"),
    termin("d", "2026-12-05", "2026-12-06"),
  ];
  strictEqual(kommendeTermine(alle, HEUTE).length + vergangeneTermine(alle, HEUTE).length, 4);
});

test("ein Zeitraum läuft bis einschließlich zum Schlusstag", () => {
  strictEqual(zeitraumLaeuft(HEUTE, HEUTE), true);
  strictEqual(zeitraumLaeuft("2026-12-06", HEUTE), false);
});
