import { test } from "node:test";
import { strictEqual } from "node:assert";
import { bildnachweis } from "./bildnachweise";
import katrinSchlechtPortraet from "../assets/dr-katrin-schlecht-annette-koroll.png.asset.json";

test("das aktuelle Blandini-Porträt ist Janine Kyofsky zugeordnet, auch ohne Bildverzeichnis", () => {
  strictEqual(bildnachweis("/bilder/person/prof-lucio-blandini.webp"), "Janine Kyofsky");
});

test("das neue Porträt von Dr. Katrin Schlecht ist Annette Koroll zugeordnet", () => {
  strictEqual(bildnachweis(katrinSchlechtPortraet.url), "Annette Koroll");
});