import { test } from "node:test";
import { deepStrictEqual } from "node:assert";
import { jury2027 } from "./neuland";

test("Gerd Richter behält seine Website und erhält seinen LinkedIn-Kontakt", () => {
  const person = jury2027.find((mitglied) => mitglied.name === "Gerd Richter");
  deepStrictEqual(person?.links, [
    { url: "https://www.nfg-gruppe.de", typ: "website" },
    { url: "https://www.linkedin.com/in/gerd-richter-758b27134/", typ: "linkedin" },
  ]);
});