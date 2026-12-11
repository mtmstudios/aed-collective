import { test } from "node:test";
import { strictEqual } from "node:assert";
import { events } from "./site";
import { vergangeneTermine } from "../lib/termine";

test("Milena Romeros Besuch findet am 7. Dezember 2026 statt", () => {
  strictEqual(events.find((event) => event.slug === "jung-und-hungrig-milena-romero")?.datum, "2026-12-07");
});

test("Milena Romero gehört unter jung & hungrig zu den jüngsten Archivterminen", () => {
  const archiv = vergangeneTermine(events.filter((event) => event.format === "jung & hungrig"), "2026-12-11");
  strictEqual(archiv.slice(0, 6).some((event) => event.slug === "jung-und-hungrig-milena-romero"), true);
});