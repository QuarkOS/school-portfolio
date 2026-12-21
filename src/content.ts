/**
 * All visitor-facing copy and links live here.
 * German-only HTL portfolio (no EN/DE toggle).
 */

export const site = {
  url: "https://schoolportfolio.emilioschwaiger.com",
  liveUrl: "https://emilioschwaiger.com",
  title: "Emilio Schwaiger — Portfolio",
  description:
    "Emilio Schwaiger, Softwareentwickler aus Großarl. HTL Saalfelden Informatik, Multi-Agent-KI-Workflows mit Cursor und Grok Bot.",
} as const;

export const person = {
  name: "Emilio Schwaiger",
  role: "Build & Bot Ambassador · SpaceXSI Community",
  email: "schwaiger.emilio@gmail.com",
  location: "Großarl, Österreich",
  githubUser: "QuarkOS",
  githubUrl: "https://github.com/QuarkOS",
  githubId: 111038444,
  xUrl: "https://x.com/EmilioSchwaiger",
  xHandle: "@EmilioSchwaiger",
  linkedinUrl: "https://www.linkedin.com/in/emilio-schwaiger-429948328/",
  npmUrl: "https://www.npmjs.com/~quarkos",
  amariUrl: "https://www.amari.at/",
  avatarAlt:
    "GitHub-Avatar: silberner Tigerkater mit rausgestreckter Zunge.",
} as const;

export const villagerDownloads = 3618;

export const links = {
  villagerReroller: "https://www.curseforge.com/minecraft/mc-mods/reroll-helper",
  villagerRerollerGithub: "https://github.com/QuarkOS/trade-cycling-automator",
  pixie: "https://pixelart.emilioschwaiger.com",
  pixieGithub: "https://github.com/QuarkOS/pixie",
  springAiPr: "https://github.com/spring-projects/spring-ai/pull/5190",
  lebenslauf: {
    href: "/lebenslauf.pdf",
    download: "Emilio-Schwaiger-Lebenslauf.pdf",
  },
} as const;

export const nav = {
  skipToContent: "Weiter zum Inhalt",
  primary: "Hauptnavigation",
  sections: "Abschnitte",
  mobile: "Mobile Navigation",
  menu: "Navigationsmenü öffnen",
  close: "Navigationsmenü schließen",
  backToTop: "Nach oben",
  theme: "Darstellung",
  themeLight: "Hell",
  themeDark: "Dunkel",
  downloadCv: "Lebenslauf herunterladen",
  downloadCvShort: "Lebenslauf",
  opensInNewTab: "öffnet in einem neuen Tab",
  home: "Start",
} as const;

export const sections = [
  { id: "ueber-mich", href: "/#ueber-mich", label: "Über mich" },
  { id: "ausbildung", href: "/#ausbildung", label: "Ausbildung" },
  { id: "projekte", href: "/#projekte", label: "Projekte" },
  { id: "zertifikate", href: "/#zertifikate", label: "Zertifikate" },
  { id: "ziele", href: "/#ziele", label: "Ziele" },
  { id: "kontakt", href: "/#kontakt", label: "Kontakt" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const copy = {
  identity: {
    role: person.role,
    roleBefore: "Zuvor Praktikum bei",
    amari: "Amari Austria",
  },
  hero: {
    line1: "Ich shippe Projekte aus Österreich, gebaut mit",
    cursor: "Cursor",
    and: "und",
    grok: "Grok Bot",
    thing:
      "Softwareentwickler aus Großarl, Informatik an der HTL Saalfelden. Mein Ding ist das Setup um ein Modell: Agents, Skills und Checks, damit dieselbe KI Arbeit abliefert, die ich mergen kann.",
  },
  about: {
    kicker: "Über mich",
  },
  education: {
    kicker: "Ausbildung",
    items: [
      {
        name: "HTL Saalfelden",
        dates: "2022–2027",
        body: "5AHIF Informatik, Matura Mai/Juni 2027. Schwerpunkte: Programmierung, Data Science & AI, Datenbanken, Netzwerksysteme. Diplomprojekt: Kindersachenbörse Goldegg.",
      },
      {
        name: "Amari Austria GmbH",
        dates: "2025–2026",
        body: "Zwei Sommerpraktika: Lagersystem und IT-Support (2025), Python/Excel/Finanz-Automatisierung (2026).",
      },
      {
        name: "SpaceXSI Community",
        dates: "10/26 – heute",
        body: "Build & Bot Ambassador, Salzburg — Tech-Events und lokale Community. Kein Arbeitgeber.",
      },
    ],
  },
  projects: {
    kicker: "Projekte",
    privateSource: "Quellcode privat",
    items: [
      {
        slug: "quarks-reroll",
        name: "Quark's Reroll",
        dates: "2026",
        metric: "3.618 Downloads",
        image: {
          src: "/images/projects/reroll.jpg",
          alt: "Icon der Minecraft-Mod Quark's Reroll.",
        },
        body: "Villager-Trades von Hand neu zu würfeln dauert. Die Java-Mod listet Trades und rollt den Arbeitsplatz, bis der Preis passt — Fabric, Forge, NeoForge. Dabei: eine Client-Mod über Loader und Versionen schiffen.",
        tags: ["Java", "Fabric", "Forge"],
        links: [
          { label: "CurseForge", href: links.villagerReroller },
          { label: "GitHub", href: links.villagerRerollerGithub },
        ],
      },
      {
        slug: "pixie",
        name: "Pixie",
        dates: "2026",
        image: {
          src: "/images/projects/pixie.png",
          alt: "Pixie Sprite-Chat, 16×16-Sprites.",
        },
        body: "Pixel-Art von Hand ist langsam, große Bildmodelle malen Fotos. Pixie ist ein selbst trainiertes 16×16-Modell plus Chat. Gelernt: kleine Modelle und dass Rohsamples ohne Ranker unbrauchbar sind.",
        tags: ["Python", "PyTorch"],
        links: [
          { label: "Demo", href: links.pixie },
          { label: "GitHub", href: links.pixieGithub },
        ],
      },
      {
        slug: "spring-ai",
        name: "Spring AI",
        dates: "2026",
        metric: "OSS-Beitrag",
        body: "Jeder Anbieter nennt Finish-Reasons anders. PR #5190 fügt FinishReasonCategory hinzu, gemerged in Spring AI 2.1.0. Gelernt: wie ein großer OSS-Patch ins Release kommt.",
        tags: ["Java", "Spring AI"],
        links: [{ label: "PR #5190", href: links.springAiPr }],
      },
      {
        slug: "amari",
        name: "Amari Lagersystem",
        dates: "2025–2026",
        body: "Lager und Excel liefen von Hand. 2025 Lagersystem und IT-Support, 2026 Python/Excel/Finanz-Automatisierung.",
        tags: ["Python", "Excel", "SQL Server"],
        links: [{ label: "Amari", href: person.amariUrl }],
        privateSource: true,
      },
    ],
  },
  certificates: {
    kicker: "Zertifikate & Badges",
    cert: "Introduction To Java — Hyperskill / JetBrains Academy.",
    stack:
      "TypeScript, JavaScript, Python, Java · Node.js, Next.js, React, Astro, SQLite, SQL Server · Git, Docker, Playwright, MCP, Cursor · Linux, Proxmox, Cloudflare Tunnel · Deutsch, Englisch fließend.",
  },
  goals: {
    kicker: "Ziele & Visionen",
    body: "Ich will praktische KI-Agenten-Tools und ML-Systeme bauen. Nach der Matura (Mai/Juni 2027) ein Sommerpraktikum in der Softwareentwicklung, parallel die Tech-Community in Salzburg über SpaceXSI ausbauen.",
  },
  contact: {
    kicker: "Kontakt",
    heading: "Schreib mir.",
  },
  impressum: {
    kicker: "Impressum",
    heading: "Impressum",
    law: "Angaben gemäß § 25 Abs. 5 Mediengesetz",
    nameLabel: "Name",
    name: person.name,
    placeLabel: "Wohnort",
    place: person.location,
    emailLabel: "E-Mail",
    email: person.email,
    note: "Diese Website ist ein rein persönliches, nicht-kommerzielles Portfolio für die HTL-Abgabe. Es gibt kein Unternehmen, keinen Webshop und keine Werbung.",
    privacyHeading: "Datenschutz",
    privacy:
      "Keine Tracker, keine Cookies, keine Analyse-Skripte. Schriftarten sind lokal unter /fonts gehostet — es gibt keine Anfrage an Google Fonts oder andere Font-CDNs.",
  },
  footer: {
    line: "Emilio Schwaiger · Großarl, Österreich · Impressum · Keine Tracker",
    impressum: "Impressum",
  },
  notFound: {
    title: "Diese Seite gibt es nicht.",
    back: "Zurück zu Emilio Schwaiger.",
    home: "Start",
  },
} as const;

export type ProjectItem = (typeof copy.projects.items)[number];
