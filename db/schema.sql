-- Schema der aed-Website für eine eigene PostgreSQL-Datenbank (Hetzner).
--
-- Entstanden aus den Supabase-Migrationen unter supabase/migrations, ohne die
-- Supabase-eigenen Teile: keine RLS, keine GRANTs an service_role, keine
-- storage.objects-Policy. Der Zugriff läuft ausschließlich über den
-- Anwendungsbenutzer aus DATABASE_URL, also über Servercode – deshalb braucht
-- es keine Richtlinien auf Zeilenebene.
--
-- Einspielen:
--   psql "$DATABASE_URL" -f db/schema.sql

BEGIN;

-- Hält updated_at ohne Zutun der Anwendung aktuell.
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- ---------------------------------------------------------------------------
-- neuland: Einreichungen
-- ---------------------------------------------------------------------------

CREATE SEQUENCE IF NOT EXISTS public.neuland_einreichung_nr_seq START 1;

-- Die Nummer einer Einreichung, z. B. NL27-001-A3F9C.
--
-- Die laufende Zählung zeigt der Geschäftsstelle, die wievielte Bewerbung
-- vorliegt. Die fünf Zufallszeichen sind der eigentliche Schutz: Nummer und
-- E-Mail-Adresse genügen, um eine Bewerbung aufzurufen und zu ändern – eine
-- rein fortlaufende Nummer wäre damit geschenkt gewesen.
--
-- lpad kürzt von rechts, sobald die Zahl länger ist als die Zielbreite; ab
-- der 1000. Einreichung wäre aus 1000 die 100 geworden. Deshalb die Fallunter-
-- scheidung statt eines blanken lpad.
CREATE OR REPLACE FUNCTION public.neuland_einreichungs_kennung()
RETURNS text AS $$
DECLARE
  nummer bigint := nextval('public.neuland_einreichung_nr_seq');
  gezaehlt text;
  zufall text;
BEGIN
  gezaehlt := CASE WHEN nummer < 1000 THEN lpad(nummer::text, 3, '0') ELSE nummer::text END;
  zufall := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 5));
  RETURN 'NL27-' || gezaehlt || '-' || zufall;
END;
$$ LANGUAGE plpgsql VOLATILE SET search_path = public;

CREATE TABLE IF NOT EXISTS public.neuland_einreichungen (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  einreichungs_id text NOT NULL UNIQUE
    DEFAULT public.neuland_einreichungs_kennung(),
  status text NOT NULL DEFAULT 'entwurf',
  vorname text,
  nachname text,
  email text NOT NULL,
  -- Teilnahmeberechtigt ist, wer zum Einsendeschluss höchstens 28 Jahre alt
  -- ist. Ohne NOT NULL, damit ältere Einreichungen gültig bleiben; erzwungen
  -- wird die Angabe beim Absenden.
  geburtsdatum date,
  telefon text,
  institution text,
  kategorie text,
  projekttitel text,
  kurzbeschreibung text,
  idee text,
  umsetzung text,
  nutzen text,
  nachhaltigkeit text,
  titelbild jsonb,
  detailfotos jsonb NOT NULL DEFAULT '[]'::jsonb,
  video_link text,
  rechte_bestaetigt boolean NOT NULL DEFAULT false,
  eingereicht_am timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS neuland_einreichungen_email_idx
  ON public.neuland_einreichungen (lower(email));

DROP TRIGGER IF EXISTS neuland_einreichungen_updated_at ON public.neuland_einreichungen;
CREATE TRIGGER neuland_einreichungen_updated_at
BEFORE UPDATE ON public.neuland_einreichungen
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ---------------------------------------------------------------------------
-- Mitgliedsanträge
-- ---------------------------------------------------------------------------
--
-- Der Antrag geht als Mail an die Geschäftsstelle, steht aber zuerst hier.
-- Ohne diese Tabelle gäbe es den Antrag nur als Mail: Scheitert der Versand,
-- wäre er ersatzlos weg, während die absendende Person eine Bestätigung sieht.
-- gemeldet_am hält fest, ob die Benachrichtigung tatsächlich hinausging.

CREATE TABLE IF NOT EXISTS public.mitgliedsantraege (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vorname text NOT NULL,
  nachname text NOT NULL,
  email text NOT NULL,
  organisation text NOT NULL DEFAULT '',
  typ text NOT NULL DEFAULT 'Personenmitgliedschaft',
  nachricht text NOT NULL DEFAULT '',
  datenschutz_bestaetigt boolean NOT NULL DEFAULT false,
  gemeldet_am timestamptz,
  versandfehler text,
  -- Grund, falls der Formularschutz die Einsendung abgewiesen hat
  -- (honigtopf, token-signatur, zu-schnell …). NULL = regulärer Antrag.
  abgewiesen_als text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Für bestehende Datenbanken, in denen die Tabelle schon steht.
ALTER TABLE public.mitgliedsantraege
  ADD COLUMN IF NOT EXISTS abgewiesen_als text;

-- Offene Anträge zuerst: danach sucht die Geschäftsstelle, wenn der Versand
-- einmal gehakt hat. Abgewiesene Einsendungen bleiben draußen, sonst füllt
-- Spam die Liste. Der Index wird neu angelegt, weil die alte Fassung den
-- Filter noch nicht hatte.
DROP INDEX IF EXISTS public.mitgliedsantraege_offen_idx;
CREATE INDEX IF NOT EXISTS mitgliedsantraege_offen_idx
  ON public.mitgliedsantraege (created_at DESC)
  WHERE gemeldet_am IS NULL AND abgewiesen_als IS NULL;

DROP TRIGGER IF EXISTS mitgliedsantraege_updated_at ON public.mitgliedsantraege;
CREATE TRIGGER mitgliedsantraege_updated_at
BEFORE UPDATE ON public.mitgliedsantraege
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ---------------------------------------------------------------------------
-- Jurybereich
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.jury_zugaenge (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  rolle text NOT NULL DEFAULT 'jury' CHECK (rolle IN ('jury', 'geschaeftsstelle')),
  passwort_hash text NOT NULL DEFAULT '',
  aktiv boolean NOT NULL DEFAULT true,
  letzter_login timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS jury_zugaenge_email_idx
  ON public.jury_zugaenge (lower(email));

DROP TRIGGER IF EXISTS jury_zugaenge_updated_at ON public.jury_zugaenge;
CREATE TRIGGER jury_zugaenge_updated_at
BEFORE UPDATE ON public.jury_zugaenge
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Eine Wertung je Jurymitglied und Einreichung.
CREATE TABLE IF NOT EXISTS public.jury_wertungen (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  einreichung_id uuid NOT NULL
    REFERENCES public.neuland_einreichungen(id) ON DELETE CASCADE,
  juror_id uuid NOT NULL
    REFERENCES public.jury_zugaenge(id) ON DELETE CASCADE,
  punkte smallint CHECK (punkte BETWEEN 1 AND 10),
  kommentar text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (einreichung_id, juror_id)
);

CREATE INDEX IF NOT EXISTS jury_wertungen_einreichung_idx
  ON public.jury_wertungen (einreichung_id);

DROP TRIGGER IF EXISTS jury_wertungen_updated_at ON public.jury_wertungen;
CREATE TRIGGER jury_wertungen_updated_at
BEFORE UPDATE ON public.jury_wertungen
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ---------------------------------------------------------------------------
-- Bildverzeichnis
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.bildrechte (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pfad text NOT NULL UNIQUE,
  dateiname text NOT NULL,
  kategorie text NOT NULL,
  jahrgang text,
  status text NOT NULL DEFAULT 'ungeklaert',
  urheber text NOT NULL DEFAULT '',
  rechteart text NOT NULL DEFAULT '',
  quelle text NOT NULL DEFAULT '',
  freigabedatum date,
  notiz text NOT NULL DEFAULT '',
  verwendungen text[] NOT NULL DEFAULT '{}'::text[],
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS bildrechte_kategorie_idx ON public.bildrechte (kategorie);

DROP TRIGGER IF EXISTS bildrechte_updated_at ON public.bildrechte;
CREATE TRIGGER bildrechte_updated_at
BEFORE UPDATE ON public.bildrechte
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ---------------------------------------------------------------------------
-- Artikelgerüst (Rohtexte und Bildzuordnung)
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id uuid NOT NULL REFERENCES public.articles(id) ON DELETE CASCADE,
  heading text NOT NULL,
  "order" integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id uuid NOT NULL REFERENCES public.articles(id) ON DELETE CASCADE,
  source_url text NOT NULL DEFAULT '',
  image_url text NOT NULL,
  section_id uuid REFERENCES public.sections(id) ON DELETE SET NULL,
  order_in_section integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS images_article_idx ON public.images (article_id);
CREATE INDEX IF NOT EXISTS images_section_idx ON public.images (section_id);
CREATE INDEX IF NOT EXISTS sections_article_idx ON public.sections (article_id);

DROP TRIGGER IF EXISTS articles_updated_at ON public.articles;
CREATE TRIGGER articles_updated_at BEFORE UPDATE ON public.articles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS sections_updated_at ON public.sections;
CREATE TRIGGER sections_updated_at BEFORE UPDATE ON public.sections
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS images_updated_at ON public.images;
CREATE TRIGGER images_updated_at BEFORE UPDATE ON public.images
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

COMMIT;
