# Generator-Wahl (Astro)

Kurzantworten für die Präsentation.

## Warum Astro?

Die Live-Seite ist Next.js. Für die HTL-Abgabe braucht es **statische Dateien**, nicht einen Node-Server.

Astro mit `output: 'static'` baut genau das: `dist/index.html` plus CSS, JS und Assets. Es bleibt nah an der Live-HTML-Struktur (Sections, Header, Karten), ohne React-Hydration. Theme sitzt in einem kurzen Script im `<head>`.

## Wie habe ich den Generator verwendet?

- Eine Layout-Vorlage (`src/layouts/Layout.astro`) für Head, Fonts, Theme-Script.
- Seiten: Start (`src/pages/index.astro`), Impressum (`src/pages/impressum.astro`), 404.
- Komponenten nur bei Wiederholung (Header, Icons, Section-Rail).
- **Alle Texte und Links in `src/content.ts`**.
- CSS: Design-Tokens und Utilities der Live-Seite (Farben, Abstände, Syne / IBM Plex), Fonts lokal.

Befehl: `npm run build` → `dist/`.

## Wie füge ich Inhalte hinzu?

1. `src/content.ts` öffnen.
2. Abschnitt oder Projekt ergänzen.
3. `npm run build` und im Browser prüfen.

## UX dieser Methode

- **Nur Deutsch:** `<html lang="de">`, kein EN/DE-Toggle (Vorgabe der Lehrperson).
- **Hell/Dunkel:** `html.dark` plus `color-scheme`, wie live, ohne React.
- **Avatar** nur ab `md` (Tablet/Desktop), am Handy ausgeblendet — wie live.
- Keine Tracker, keine Font-CDNs: die Seite bleibt auch offline aus `dist/` lesbar.

## Was würde ich anders machen?

- Download-Zahl von Quark's Reroll nicht per Hand, sondern gegen CurseForge — für die Schule unnötig.
- Echte Astro Content Collections, falls die Seite wächst.

## Wo hat KI geholfen?

- Live-HTML, CSS-Tokens und den Lebenslauf vom 18. Dez. 2026 aus `QuarkOS/site` holen.
- Astro-Gerüst, deutsche HTL-Abschnitte, Theme-Script und README formulieren.
- Build, Checks, Screenshots.

Was ich selbst prüfen muss: Copy (SpaceXSI, kein Telefon), Links, Hell/Dunkel, Mobile, und ob `dist/` ohne Server-Logik auskommt.
