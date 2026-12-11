import { test } from "node:test";
import { strictEqual } from "node:assert";
import { bildnachweis } from "./bildnachweise";
import katrinSchlechtPortraet from "../assets/dr-katrin-schlecht-annette-koroll.png.asset.json";
import milenaRomeroFoto from "../assets/milena-romero-jung-und-hungrig.jpg.asset.json";

test("das Foto von Milena Romero ist Martin Sigmund zugeordnet", () => {
  strictEqual(bildnachweis(milenaRomeroFoto.url), "Martin Sigmund");
});

test("das aktuelle Blandini-Porträt ist Janine Kyofsky zugeordnet, auch ohne Bildverzeichnis", () => {
  strictEqual(bildnachweis("/bilder/person/prof-lucio-blandini.webp"), "Janine Kyofsky");
});

test("das neue Porträt von Dr. Katrin Schlecht ist Annette Koroll zugeordnet", () => {
  strictEqual(bildnachweis(katrinSchlechtPortraet.url), "Annette Koroll");
});