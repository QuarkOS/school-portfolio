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

/** CurseForge snapshot from the 18 Dec 2026 Lebenslauf. */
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
      "Mein Ding ist KI, genauer das Setup rund um ein Modell: die Agents, Skills und Checks, die dasselbe Modell bessere Arbeit abliefern lassen.",
  },
  about: {
    kicker: "Über mich",
    heading: "Softwareentwickler aus Großarl",
    paragraphs: [
      "Ich komme aus Großarl und lerne Informatik an der HTL Saalfelden (5AHIF). Die meiste Zeit baue ich Software mit Cursor und Grok Bot — nicht das Modell selbst, sondern das Setup drumherum: Agents, Skills, Checks, damit dieselbe KI Arbeit abliefert, die ich mergen kann.",
      "Mich interessiert, was sich auf einem echten Rechner prüfen lässt. Deshalb habe ich Pixie, ein kleines Pixel-Art-Modell, selbst trainiert, eine Minecraft-Mod auf CurseForge veröffentlicht und in Spring AI einen Patch gelandet, der Finish-Reasons über Anbieter hinweg gleich macht. Parallel läuft das Diplomprojekt für die Kindersachenbörse Goldegg.",
    ],
  },
  education: {
    kicker: "Ausbildung",
    school: {
      name: "HTL Saalfelden",
      place: "Salzburg",
      track: "5AHIF Informatik",
      dates: "2022–2027",
      matura: "Matura voraussichtlich Mai/Juni 2027",
      focusLabel: "Schwerpunkte",
      focus:
        "Programmierung, Data Science & Artificial Intelligence, Datenbanken und Netzwerksysteme.",
      diplomaLabel: "Diplomprojekt",
      diploma: "Kindersachenbörse Goldegg (laufend).",
    },
    internships: {
      heading: "Sommerpraktika — Amari Austria GmbH",
      company: "Aluminiumhersteller",
      intro: "Zwei jeweils vierwöchige Sommerpraktika.",
      items: [
        {
          when: "Sommer 2025",
          body: "Lagersystem für automatische Lagerzuweisung und Verwaltung; allgemeine IT-Support-Aufgaben, Mitarbeiterlisten- und Lizenzverwaltung.",
        },
        {
          when: "Sommer 2026",
          body: "Excel-Automatisierung und Finanzprozesse sowie Automatisierung weiterer interner Abläufe mit Python und Datenbankabfragen.",
        },
      ],
    },
    community: {
      heading: "Community",
      role: "Build & Bot Ambassador · SpaceXSI Community, Salzburg",
      dates: "10/26 – heute",
      body: "Organisation von Tech-Events und Aufbau der lokalen Community in Salzburg. SpaceXSI ist Community-Arbeit, kein Arbeitgeber.",
    },
  },
  projects: {
    kicker: "Projekte",
    privateSource: "Quellcode nicht öffentlich (Firmen-/Privatprojekt)",
    labels: {
      problem: "Problem",
      role: "Mein Anteil",
      tech: "Technologien",
      learned: "Was ich gelernt habe",
      link: "Repository / Link",
    },
    items: [
      {
        slug: "quarks-reroll",
        name: "Quark's Reroll",
        dates: "2026",
        metric: "3.618 Downloads",
        image: {
          src: "/images/projects/reroll.jpg",
          alt: "Icon der Minecraft-Mod Quark's Reroll von CurseForge.",
        },
        problem:
          "Villager-Trades von Hand neu zu würfeln dauert. Man will einen bestimmten Trade unter einem Preis — und klickt sonst den Arbeitsplatz immer wieder weg.",
        role: "Die Mod von der Trade-Liste über den Reroll bis zum CurseForge-Release. Client-seitig für Fabric, Forge und NeoForge, inkl. Trade-Browser und Preisdeckel.",
        learned:
          "Eine Client-Mod über mehrere Loader und Minecraft-Versionen zu schiffen. Jede Release-Datei gilt nur für eine Version; UI muss in den Vanilla-Trade-Screen, nicht daneben.",
        tags: ["Java", "Fabric", "Forge", "NeoForge"],
        links: [
          { label: "CurseForge", href: links.villagerReroller },
          { label: "GitHub", href: links.villagerRerollerGithub },
        ],
      },
      {
        slug: "pixie",
        name: "Pixie",
        dates: "2026",
        metric: "Live-Demo",
        image: {
          src: "/images/projects/pixie.png",
          alt: "Pixie Sprite-Chat: Prompt eingeben, vier 16×16-Sprites zur Auswahl.",
        },
        problem:
          "Pixel-Art-Sprites für Spiele von Hand zu zeichnen ist langsam. Fertige Bildmodelle malen Fotos, keine sauberen 16×16-Palette-Sprites.",
        role: "Architektur, Training und Datenpipeline für zwei 66-Millionen-Parameter-Modelle (16×16 und 32×32) von Grund auf, plus die Chat-App mit Voting unter pixelart.emilioschwaiger.com.",
        learned:
          "Kleine autoregressive Modelle auf Palette-Indizes, Holdouts ernst zu nehmen, und dass Rohsamples ohne Ranker unbrauchbar sind — die Chat-App zieht deshalb mehrere Kandidaten und lässt wählen.",
        tags: ["Python", "PyTorch", "CLIP", "Hugging Face"],
        links: [
          { label: "Live-Demo", href: links.pixie },
          { label: "GitHub", href: links.pixieGithub },
        ],
      },
      {
        slug: "spring-ai",
        name: "Spring AI",
        dates: "2026",
        metric: "Open-Source-Beitrag",
        image: {
          src: "/images/projects/spring-ai.png",
          alt: "GitHub-Pull-Request #5190 in spring-projects/spring-ai, gemerged.",
        },
        problem:
          "Jeder Anbieter nennt den Grund, warum ein Modell stoppt, anders: stop, end_turn, STOP, content_filter, refusal. Anwendungen mussten das selbst mappen.",
        role: "FinishReasonCategory — eine einheitliche Klassifizierung über Anbieter. Pull Request #5190, übernommen und in Spring AI 2.1.0 veröffentlicht.",
        learned:
          "Wie ein großes Open-Source-Projekt reviewed, rebased und in ein Release kommt. Maintainer haben den Patch noch in die Chat-Models selbst gezogen; mein categorize(String) bleibt der Fallback.",
        tags: ["Java", "Spring AI"],
        links: [{ label: "Pull Request #5190", href: links.springAiPr }],
      },
      {
        slug: "amari",
        name: "Amari Lagersystem / Automatisierung",
        dates: "2025–2026",
        metric: "Firmenprojekt",
        image: {
          src: "/images/projects/amari.jpg",
          alt: "Produktionshalle von Amari Austria, Aluminiumhersteller.",
        },
        problem:
          "Lagerplätze wurden von Hand zugewiesen. Im zweiten Sommer hingen Finanz- und Excel-Abläufe an wiederkehrender Handarbeit.",
        role: "Sommer 2025: Lagersystem für automatische Zuweisung und Verwaltung, plus IT-Support, Mitarbeiterlisten und Lizenzen. Sommer 2026: Excel- und Finanzautomatisierung und weitere interne Abläufe mit Python und Datenbankabfragen.",
        learned:
          "Zuerst den Ablauf verstehen, dann automatisieren. Mitarbeiterlisten und Lizenzen sind kein Nebenschauplatz — wenn die Tabelle falsch ist, bleibt der Rest stehen.",
        tags: ["Python", "Excel", "Microsoft SQL Server"],
        links: [{ label: "Amari Austria", href: person.amariUrl }],
        privateSource: true,
      },
    ],
  },
  certificates: {
    kicker: "Zertifikate & Badges",
    items: [
      {
        name: "Introduction To Java",
        issuer: "Hyperskill / JetBrains Academy",
      },
    ],
    skillsHeading: "Tech-Stack",
    skills: [
      { label: "Programmieren", body: "TypeScript, JavaScript, Python, Java" },
      {
        label: "Web & Daten",
        body: "Node.js, Next.js, React, Astro, SQLite, Microsoft SQL Server",
      },
      {
        label: "Tools",
        body: "Git, GitHub, Docker, Vitest, Playwright, MCP, Cursor",
      },
      {
        label: "Infrastruktur",
        body: "Linux, Proxmox VE / LXC, Cloudflare Tunnel",
      },
      {
        label: "Sprachen",
        body: "Deutsch Muttersprache, Englisch Fließend",
      },
    ],
  },
  goals: {
    kicker: "Ziele & Visionen",
    heading: "Was als Nächstes kommt",
    paragraphs: [
      "Mich treibt an, Dinge zu bauen, die man anfassen kann: Agents, die auf einem Homelab geprüft werden, Modelle, die Sprites malen, Mods, die andere spielen. Nicht Folien, sondern Repos, Downloads, gemergte Patches.",
      "Nach der Matura im Mai/Juni 2027 suche ich ein Sommerpraktikum 2027 in der Softwareentwicklung. Danach kommt der Zivildienst, und dann eine Stelle, in der ich praktische KI-Agenten-Tools und ML-Systeme baue.",
      "Parallel will ich die Tech-Community in Salzburg über die SpaceXSI Community weiter aufbauen — Events, zu denen Leute wirklich kommen, nicht nur eine Gruppenchat-Leiche.",
    ],
  },
  contact: {
    kicker: "Kontakt",
    heading: "Schreib mir.",
    body: "E-Mail ist der kürzeste Weg. Lebenslauf liegt als PDF bereit.",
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
    impressum: "Impressum",
    privacy: "Keine Tracker, keine Cookies.",
  },
  notFound: {
    title: "Diese Seite gibt es nicht.",
    back: "Zurück zu Emilio Schwaiger.",
    home: "Start",
  },
} as const;

export type ProjectItem = (typeof copy.projects.items)[number];
