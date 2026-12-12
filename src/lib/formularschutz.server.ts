import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Schutz öffentlicher Formulare gegen automatisierte Einsendungen.
 *
 * Zwei Prüfungen, beide ohne externen Dienst und ohne Captcha:
 *
 *  1. Honigtopf — ein Feld, das im Browser unsichtbar ist. Wer es ausfüllt,
 *     hat das Formular nicht gesehen, sondern aus dem HTML abgeleitet.
 *  2. Zeitmarke — beim Aufruf der Seite stellt der Server ein signiertes
 *     Zeitstempel-Token aus. Beim Absenden muss es zurückkommen, die Signatur
 *     stimmen und die Zeit dazwischen plausibel sein. Das trifft Programme,
 *     die den Endpunkt direkt anrufen, ohne die Seite je geladen zu haben,
 *     und solche, die in Sekundenbruchteilen ausfüllen.
 *
 * Beides ist für die ausfüllende Person unsichtbar. Es gibt keine Hürde,
 * kein Rätsel und keine Weitergabe von Daten an Dritte.
 *
 * Bewusst nicht erkannt werden Programme, die die Seite laden, drei Sekunden
 * warten und dann absenden. Dagegen hilft erst eine Begrenzung pro Absender.
 */

/** Schneller als das kann niemand ein Formular ausfüllen. */
const MINDESTDAUER_MS = 3_000;

/** Danach ist das Token verfallen; ein offener Tab darf aber lange stehen. */
const HOECHSTDAUER_MS = 3 * 60 * 60 * 1000;

export type Urteil = { ok: true } | { ok: false; grund: string };

function geheimnis(): string | null {
  return process.env["SESSION_SECRET"] || null;
}

function signatur(nutzlast: string, schluessel: string): string {
  return createHmac("sha256", schluessel).update(nutzlast).digest("base64url");
}

function gleich(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/**
 * Stellt ein Token für ein frisch geöffnetes Formular aus.
 * Format: <ausgestellt-ms>.<signatur>
 *
 * Ohne SESSION_SECRET kommt ein leeres Token zurück. Die Prüfung lässt solche
 * Einsendungen dann durch – siehe pruefeEinsendung.
 */
export function stelleTokenAus(): string {
  const schluessel = geheimnis();
  if (!schluessel) {
    console.error("[Formularschutz] SESSION_SECRET fehlt – die Zeitmarke entfällt.");
    return "";
  }
  const ausgestellt = String(Date.now());
  return `${ausgestellt}.${signatur(ausgestellt, schluessel)}`;
}

/**
 * Prüft Honigtopf und Zeitmarke einer Einsendung.
 *
 * Der Grund ist für das Protokoll und die Datenbank gedacht, nicht für die
 * absendende Person: Wer erfährt, woran er gescheitert ist, baut es nach.
 */
export function pruefeEinsendung(eingabe: {
  honigtopf: string;
  token: string;
  jetzt?: number;
}): Urteil {
  if (eingabe.honigtopf.trim() !== "") {
    return { ok: false, grund: "honigtopf" };
  }

  // Ohne Schlüssel lässt sich die Zeitmarke weder ausstellen noch prüfen.
  // Dann wird durchgelassen: Ein verlorener echter Mitgliedsantrag wiegt
  // schwerer als durchgerutschter Spam, und niemand würde den Verlust
  // bemerken. Der Honigtopf oben greift auch ohne Schlüssel.
  const schluessel = geheimnis();
  if (!schluessel) {
    console.error("[Formularschutz] SESSION_SECRET fehlt – Zeitmarke nicht geprüft.");
    return { ok: true };
  }

  const teile = eingabe.token.split(".");
  if (teile.length !== 2) return { ok: false, grund: "token-fehlt" };

  const [ausgestellt, mitgeschickt] = teile as [string, string];
  if (!gleich(signatur(ausgestellt, schluessel), mitgeschickt)) {
    return { ok: false, grund: "token-signatur" };
  }

  const start = Number(ausgestellt);
  if (!Number.isFinite(start)) return { ok: false, grund: "token-unlesbar" };

  const gebraucht = (eingabe.jetzt ?? Date.now()) - start;
  if (gebraucht < MINDESTDAUER_MS) {
    return { ok: false, grund: `zu-schnell:${Math.max(gebraucht, 0)}ms` };
  }
  if (gebraucht > HOECHSTDAUER_MS) {
    return { ok: false, grund: "token-verfallen" };
  }

  return { ok: true };
}
