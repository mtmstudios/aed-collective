import { test } from "node:test";
import { strictEqual } from "node:assert";
import { bildnachweis } from "./bildnachweise";

test("das aktuelle Blandini-Porträt ist Janine Kyofsky zugeordnet, auch ohne Bildverzeichnis", () => {
  strictEqual(bildnachweis("/bilder/person/prof-lucio-blandini.webp"), "Janine Kyofsky");
});