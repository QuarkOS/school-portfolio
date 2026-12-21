# school-portfolio

Statisches Portfolio für **schoolportfolio.emilioschwaiger.com** (HTL-Abgabe).

Visuelles System von [emilioschwaiger.com](https://emilioschwaiger.com) — Farben, Syne / IBM Plex, Cat-Avatar, Work-Rows — auf [Astro](https://astro.build) (`output: 'static'`). Inhalt auf **Deutsch**, ohne Sprachumschalter, ohne Tracker.

Hosted später von Portato aus `dist/`. Dieses Repo setzt kein DNS und deployed nicht live.

## Pflicht (HTL)

- Eine Sprache: Deutsch (`<html lang="de">`).
- Keine Tracker, keine Cookies, Schriftarten nur lokal unter `/fonts/*.woff2`.
- Keine Telefonnummer, keine Straße — nur `Großarl, Österreich` und `schwaiger.emilio@gmail.com`.
- Abschnitte: Über mich, Ausbildung, Projekte, Zertifikate & Badges, Ziele & Visionen, Kontakt & Impressum (`/#impressum` und `/impressum`).
- Rolle: **Build & Bot Ambassador · SpaceXSI Community** (nicht als Arbeitgeber). Schreibweise **SpaceXSI**.

## Lokal

Node 22+.

```bash
npm install
npm run dev
```

```bash
npm run build     # schreibt dist/
npm run preview   # serviert dist/
npm run check     # Build-Checks auf dist/
npm run pack      # build + artifacts/school-portfolio-dist.tar.gz
```

## Inhalte bearbeiten

Alles Sichtbare: **`src/content.ts`**.

| Was | Wo |
| --- | --- |
| Name, E-Mail, GitHub / X / LinkedIn | `person` |
| Abschnitte, Projekte, Impressum | `copy` |
| Lebenslauf | `public/lebenslauf.pdf` (Kopie vom Live-Repo, Stand 18. Dez. 2026, ohne Telefon) |
| Avatar | `public/images/avatar.png` (GitHub-Katze, lokal) |
| Projektbilder | `public/images/projects/` |

Dann `npm run build`. Keine Telefonnummer. Immer **SpaceXSI** (nicht SpaceXAI).

## Policy

- Kein Umami, Clarity oder andere Tracker.
- Fonts selbst gehostet (Syne + IBM Plex, OFL). Kein Google-Fonts-CDN.
- Öffentlich: [QuarkOS/school-portfolio](https://github.com/QuarkOS/school-portfolio).
