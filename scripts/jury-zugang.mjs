/**
 * Legt Zugänge zum Jurybereich an, setzt Passwörter zurück und listet den Bestand.
 *
 * Dasselbe lässt sich im Jurybereich unter „Zugänge“ erledigen; dieses Skript
 * gibt es für den Fall, dass noch niemand hineinkommt, und für mehrere
 * Zugänge auf einmal.
 *
 *   node scripts/jury-zugang.mjs liste
 *   node scripts/jury-zugang.mjs anlegen "Dr. Frank Heinlein" frank@example.de jury
 *   node scripts/jury-zugang.mjs passwort frank@example.de
 *
 * Passwörter werden nie angezeigt, sondern an jury-zugaenge.local angehängt.
 * Diese Datei ist über *.local von Git ausgeschlossen; nach dem Weitergeben
 * der Passwörter gehört sie gelöscht.
 *
 * Zugangsdaten kommen aus der Umgebung (PGHOST, PGUSER, PGPASSWORD,
 * PGDATABASE, PGPORT) oder aus .env.hetzner.
 */
import { readFileSync, existsSync, appendFileSync } from "node:fs";
import { randomBytes, randomInt, scryptSync } from "node:crypto";
import pg from "pg";

if (existsSync(".env.hetzner")) {
  for (const zeile of readFileSync(".env.hetzner", "utf8").split("\n")) {
    const treffer = zeile.match(/^(PG[A-Z]+)=(.*)$/);
    if (treffer && !process.env[treffer[1]]) process.env[treffer[1]] = treffer[2];
  }
}

const ROLLEN = ["jury", "geschaeftsstelle"];
const AUSGABE = "jury-zugaenge.local";

/** Muss Zeichen für Zeichen zu hashPasswort in src/lib/jury.functions.ts passen. */
function hashPasswort(passwort) {
  const salt = randomBytes(16);
  const hash = scryptSync(passwort, salt, 64);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

/** Ohne 0/O und 1/l/I – das Passwort wird vorgelesen und abgetippt. */
function neuesPasswort() {
  const zeichen = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const gruppe = () => Array.from({ length: 4 }, () => zeichen[randomInt(zeichen.length)]).join("");
  return `${gruppe()}-${gruppe()}-${gruppe()}`;
}

function merke(zeile) {
  appendFileSync(AUSGABE, zeile + "\n", { mode: 0o600 });
}

const [befehl, ...rest] = process.argv.slice(2);
if (!befehl) {
  console.log("Befehl fehlt: liste | anlegen | passwort");
  process.exit(1);
}

const client = new pg.Client({ connectionTimeoutMillis: 15000 });
await client.connect();

try {
  if (befehl === "liste") {
    const { rows } = await client.query(
      `SELECT name, email, rolle, aktiv, passwort_hash <> '' AS hat_passwort, letzter_login
       FROM jury_zugaenge ORDER BY rolle, name`,
    );
    if (rows.length === 0) {
      console.log("Noch kein Zugang angelegt.");
    } else {
      for (const r of rows) {
        const zuletzt = r.letzter_login
          ? new Date(r.letzter_login).toLocaleString("de-DE")
          : "noch nie angemeldet";
        console.log(
          `${r.aktiv ? "aktiv " : "ruht  "} ${r.rolle.padEnd(16)} ${r.name} <${r.email}>` +
            `  ${r.hat_passwort ? "Passwort gesetzt" : "OHNE PASSWORT"}, ${zuletzt}`,
        );
      }
    }
    const { rows: gs } = await client.query(
      `SELECT count(*)::int AS n FROM jury_zugaenge
       WHERE rolle = 'geschaeftsstelle' AND aktiv = true`,
    );
    console.log(
      gs[0].n > 0
        ? `\nEs gibt ${gs[0].n} aktiven Geschäftsstellen-Zugang – das Seitenpasswort öffnet den Jurybereich nicht mehr.`
        : "\nKein Geschäftsstellen-Zugang aktiv – der Einstieg über das Seitenpasswort ist noch offen.",
    );
  } else if (befehl === "anlegen") {
    const [name, email, rolle = "jury"] = rest;
    if (!name || !email) throw new Error('Aufruf: anlegen "Name" email [rolle]');
    if (!ROLLEN.includes(rolle)) throw new Error(`Rolle muss ${ROLLEN.join(" oder ")} sein`);

    const vorhanden = await client.query(
      `SELECT name FROM jury_zugaenge WHERE lower(email) = lower($1)`,
      [email],
    );
    if (vorhanden.rowCount > 0) {
      console.log(`übersprungen  ${email} – gibt es schon (${vorhanden.rows[0].name})`);
    } else {
      const passwort = neuesPasswort();
      await client.query(
        `INSERT INTO jury_zugaenge (name, email, rolle, passwort_hash, aktiv)
         VALUES ($1, $2, $3, $4, true)`,
        [name, email, rolle, hashPasswort(passwort)],
      );
      merke(`${name} <${email}>  Rolle ${rolle}  Passwort: ${passwort}`);
      console.log(`angelegt      ${name} <${email}> als ${rolle} → Passwort in ${AUSGABE}`);
    }
  } else if (befehl === "passwort") {
    const [email] = rest;
    if (!email) throw new Error("Aufruf: passwort email");
    const passwort = neuesPasswort();
    const { rowCount, rows } = await client.query(
      `UPDATE jury_zugaenge SET passwort_hash = $2 WHERE lower(email) = lower($1)
       RETURNING name`,
      [email, hashPasswort(passwort)],
    );
    if (rowCount === 0) throw new Error(`Kein Zugang mit ${email}`);
    merke(`${rows[0].name} <${email}>  neues Passwort: ${passwort}`);
    console.log(`neu gesetzt   ${rows[0].name} <${email}> → Passwort in ${AUSGABE}`);
  } else {
    throw new Error(`Unbekannter Befehl: ${befehl}`);
  }
} finally {
  await client.end();
}
