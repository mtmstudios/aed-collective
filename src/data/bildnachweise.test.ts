import { test } from "node:test";
import { strictEqual } from "node:assert";
import { bildnachweis } from "./bildnachweise";
import handFoto from "../assets/hand-jung-und-hungrig.jpg.asset.json";
import wernerSobekPortraet from "../assets/werner-sobek-portraet.jpg.asset.json";
import frankHeinleinPortraet from "../assets/frank-heinlein-portraet.jpeg.asset.json";
import stefanBehnischPortraet from "../assets/stefan-behnisch-portraet.jpg.asset.json";
import johannaNevesPimentaPortraet from "../assets/johanna-neves-pimenta-portraet.jpg.asset.json";
import andreasUebelePortraet from "../assets/andreas-uebele-portraet.jpeg.asset.json";
import { personenBilder } from "./bilder";

test("Andreas Uebeles gemeinsames Porträt trägt den bestätigten Bildnachweis", () => {
  strictEqual(personenBilder["prof-andreas-uebele"], andreasUebelePortraet.url);
  strictEqual(bildnachweis(andreasUebelePortraet.url), "Joachim Baldauf");
});

test("Johanna Neves Pimentas gemeinsames Porträt trägt den bestätigten Bildnachweis", () => {
  strictEqual(personenBilder["johanna-neves-pimenta"], johannaNevesPimentaPortraet.url);
  strictEqual(bildnachweis(johannaNevesPimentaPortraet.url), "Konradin Medien GmbH / Laura Androsevic");
});

test("das neue Porträt von Stefan Behnisch ist goldbird Media zugeordnet", () => {
  strictEqual(bildnachweis(stefanBehnischPortraet.url), "goldbird Media");
});

test("das neue Porträt von Frank Heinlein ist Janine Kyofsky zugeordnet", () => {
  strictEqual(bildnachweis(frankHeinleinPortraet.url), "Janine Kyofsky");
});

test("das neue Porträt von Werner Sobek ist Stylepark zugeordnet", () => {
  strictEqual(bildnachweis(wernerSobekPortraet.url), "Stylepark");
});

test("das Foto für H A N D ist H A N D als Rechteinhaber zugeordnet", () => {
  strictEqual(bildnachweis(handFoto.url), "H A N D");
});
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