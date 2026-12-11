import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { signaturSchluesselVorhanden } from "./lib/signatur.server";
import { umleitung } from "./lib/umleitungen";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

/**
 * Schutzangaben, die jede Antwort mitbekommt.
 *
 * Der Webserver vor der Anwendung setzt nichts davon, und ohne diese Angaben
 * fehlen drei einfache Absicherungen:
 *
 *   nosniff          Der Browser hält sich an den angegebenen Dateityp. Wichtig
 *                    wegen /api/datei: dort werden hochgeladene Dateien
 *                    ausgeliefert, deren Typ aus der Endung stammt.
 *   frame-ancestors  Niemand kann die Seite – besonders den Jurybereich – in
 *                    einen fremden Rahmen setzen und Klicks abfangen.
 *   Referrer-Policy  Beim Wechsel auf fremde Seiten wandert nur noch die
 *                    Herkunftsadresse mit, nicht der genaue Pfad.
 *
 * Bewusst nicht gesetzt: HSTS. Das erzwingt HTTPS für Monate im Voraus und
 * gehört erst gesetzt, wenn das Zertifikat steht und sich bewährt hat.
 */
const SCHUTZ_ANGABEN: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "frame-ancestors 'self'",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
};

function mitSchutzAngaben(antwort: Response): Response {
  for (const [name, wert] of Object.entries(SCHUTZ_ANGABEN)) {
    if (!antwort.headers.has(name)) antwort.headers.set(name, wert);
  }
  return antwort;
}

/**
 * Packt gerenderte Seiten, bevor sie den Server verlassen.
 *
 * Weder Nitro noch der Webserver davor komprimieren: Gemessen gingen 118 KB
 * für die Startseite und 209 KB für die Referentenseite unkomprimiert über die
 * Leitung. Das JavaScript liegt nach dem ersten Besuch ein Jahr im Browser,
 * die Seite selbst wird bei jedem Aufruf neu geholt – hier liegt also der
 * wiederkehrende Aufwand, und gzip nimmt davon rund drei Viertel weg.
 *
 * CompressionStream arbeitet den Datenstrom mit, statt ihn erst vollständig zu
 * sammeln. Das serverseitige Rendern bleibt dadurch fließend; die erste
 * Bildschirmseite steht weiterhin, bevor der Rest fertig ist.
 *
 * Nur auf ausdrückliche Ansage: SSR_GZIP=1. Selbst zu packen ist nur dort
 * richtig, wo nachweislich nichts davor komprimiert – das ist allein der
 * Hetzner-Betrieb, und dort steht die Variable gesetzt. Überall sonst sitzt
 * ein fremder Vermittler dazwischen: Lovables Vorschau reicht den Hinweis
 * "content-encoding: gzip" nicht weiter, der Browser bekommt die gepackten
 * Bytes als Text ausgezeichnet und zeigt statt der Seite Zeichensalat
 * (beginnend mit den gzip-Kennbytes 1f 8b). Dasselbe gilt für jedes künftige
 * CDN, das von sich aus komprimiert. Standardmäßig aus heißt deshalb: überall
 * heil, und schnell genau dort, wo wir die Kette kennen.
 */
const PACKBARE_TYPEN = /^(text\/|application\/(json|javascript|xml)|image\/svg)/i;

function gzipErwuenscht(): boolean {
  return process.env["SSR_GZIP"] === "1";
}

function nimmtGzipAn(request: Request): boolean {
  return /\bgzip\b/i.test(request.headers.get("accept-encoding") ?? "");
}

function gepackt(request: Request, antwort: Response): Response {
  if (!gzipErwuenscht()) return antwort;
  if (!antwort.body) return antwort;
  if (antwort.headers.has("content-encoding")) return antwort;
  if (!nimmtGzipAn(request)) return antwort;
  if (!PACKBARE_TYPEN.test(antwort.headers.get("content-type") ?? "")) return antwort;

  const kopf = new Headers(antwort.headers);
  kopf.set("content-encoding", "gzip");
  // Die Länge gilt für den ungepackten Inhalt und wäre jetzt falsch.
  kopf.delete("content-length");
  // Zwischenspeicher müssen gepackte und ungepackte Fassung auseinanderhalten.
  kopf.append("vary", "accept-encoding");

  return new Response(antwort.body.pipeThrough(new CompressionStream("gzip")), {
    status: antwort.status,
    statusText: antwort.statusText,
    headers: kopf,
  });
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

/**
 * Einmalige Prüfung der Umgebung beim ersten Aufruf.
 *
 * Fehlende oder zu kurze Werte fallen sonst erst im Betrieb auf – und zwar als
 * Fehler 500 auf jeder Seite, ohne erkennbaren Grund.
 */
let umgebungGeprueft = false;
function pruefeUmgebung(): void {
  if (umgebungGeprueft) return;
  umgebungGeprueft = true;

  const geheimnis = process.env["SESSION_SECRET"] ?? "";
  if (geheimnis.length < 32) {
    console.error(
      geheimnis
        ? `[Start] SESSION_SECRET ist nur ${geheimnis.length} Zeichen lang. Verlangt sind mindestens 32 – sonst schlägt jede Seite mit Fehler 500 fehl.`
        : "[Start] SESSION_SECRET fehlt. Ohne diesen Wert lässt sich keine Sitzung lesen und jede Seite schlägt mit Fehler 500 fehl.",
    );
  }
  if (!process.env["SITE_PASSWORD"]) {
    console.error(
      "[Start] SITE_PASSWORD fehlt. Die Anmeldung am Bildverzeichnis und am Jurybereich funktioniert damit nicht.",
    );
  }
  // Ob die Seite hinter der Passwortsperre liegt, ist beim Start das
  // Wichtigste – siehe lib/gate.functions.ts.
  const oeffentlich = ["1", "true", "ja"].includes(
    (process.env["SITE_OEFFENTLICH"] ?? "").trim().toLowerCase(),
  );
  console.log(
    oeffentlich
      ? "[Start] Die Seite ist öffentlich. Keine Passwortsperre."
      : "[Start] Die Seite liegt hinter der Passwortsperre. Zum Freischalten SITE_OEFFENTLICH=1 setzen.",
  );
  // Ob selbst gepackt wird, gehört ins Log: fehlt die Variable im Betrieb,
  // bleibt die Seite heil, geht aber rund viermal so groß über die Leitung.
  console.log(
    gzipErwuenscht()
      ? "[Start] Seiten werden mit gzip gepackt ausgeliefert."
      : "[Start] Seiten gehen ungepackt raus. Für den Hetzner-Betrieb SSR_GZIP=1 setzen.",
  );
  // Die Zugangsdaten stehen entweder in DATABASE_URL oder einzeln in den
  // PG*-Variablen – siehe lib/db.server.ts.
  if (!process.env["DATABASE_URL"] && !(process.env["PGHOST"] && process.env["PGUSER"])) {
    console.error(
      "[Start] Zugangsdaten zur Datenbank fehlen. Die Seite läuft, zeigt aber keine Daten aus der Datenbank.",
    );
  }

  // Ohne eigenen Signaturschlüssel lassen sich Jurybereich und Dateilinks
  // nicht betreiben – beides wird damit unterschrieben. Siehe
  // lib/signatur.server.ts.
  if (!signaturSchluesselVorhanden()) {
    console.error(
      "[Start] SIGNATUR_SCHLUESSEL fehlt oder ist zu kurz (32 Zeichen). Anmeldung am Jurybereich und Links auf hochgeladene Dateien funktionieren nicht.",
    );
  }

  // Welcher Mailweg greift, steht im Log – sonst sucht man im Zweifel lange,
  // warum eine Bestätigung nicht ankommt. Siehe lib/mail.server.ts.
  const perApp = Boolean(
    process.env["MS_TENANT_ID"] && process.env["MS_CLIENT_ID"] && process.env["MS_CLIENT_SECRET"],
  );
  const perSmtp = Boolean(process.env["SMTP_HOST"] && process.env["SMTP_USER"]);
  if (!process.env["MAIL_VON"] || (!perApp && !perSmtp)) {
    console.error(
      "[Start] Kein Mailversand eingerichtet. Bewerbungen werden gespeichert, aber weder bestätigt noch gemeldet.",
    );
  } else {
    console.log(
      `[Start] Mailversand über ${perApp ? "Microsoft 365 (App-Identität)" : "SMTP mit Benutzername und Passwort"}.`,
    );
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    pruefeUmgebung();

    try {
      // Alte Adressen der beiden Vorgängerseiten dauerhaft weiterleiten,
      // bevor die Anwendung überhaupt rendert.
      const weiter = umleitung(request);
      if (weiter) return mitSchutzAngaben(weiter);

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return gepackt(request, mitSchutzAngaben(await normalizeCatastrophicSsrResponse(response)));
    } catch (error) {
      console.error(error);
      return mitSchutzAngaben(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
      );
    }
  },
};
