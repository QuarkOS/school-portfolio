#!/usr/bin/env python3
"""Rebuild EN/DE CVs to match QuarkOS/site public PDFs (18 Dec 2026), without a phone number."""

from pathlib import Path

from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    ListFlowable,
    ListItem,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

OUT = Path(__file__).resolve().parents[1] / "public"

LINKS = {
    "linkedin": "https://www.linkedin.com/in/emilio-schwaiger-429948328/",
    "github": "https://github.com/QuarkOS",
    "portfolio": "https://emilioschwaiger.com",
    "pixie": "https://pixelart.emilioschwaiger.com",
}


def styles():
    base = getSampleStyleSheet()
    return {
        "name": ParagraphStyle(
            "Name", parent=base["Title"], fontName="Times-Bold",
            fontSize=22, leading=26, alignment=TA_CENTER, spaceAfter=4,
        ),
        "contact": ParagraphStyle(
            "Contact", parent=base["Normal"], fontName="Times-Roman",
            fontSize=9.5, leading=12, alignment=TA_CENTER, spaceAfter=8,
        ),
        "role": ParagraphStyle(
            "Role", parent=base["Normal"], fontName="Times-Bold",
            fontSize=12, leading=15, alignment=TA_CENTER, spaceAfter=6,
        ),
        "summary": ParagraphStyle(
            "Summary", parent=base["Normal"], fontName="Times-Roman",
            fontSize=10, leading=13, alignment=TA_JUSTIFY, spaceAfter=10,
        ),
        "h2": ParagraphStyle(
            "H2", parent=base["Normal"], fontName="Times-Bold",
            fontSize=12, leading=15, spaceBefore=8, spaceAfter=2,
        ),
        "jobTitle": ParagraphStyle(
            "JobTitle", parent=base["Normal"], fontName="Times-Bold",
            fontSize=10.5, leading=13,
        ),
        "jobMeta": ParagraphStyle(
            "JobMeta", parent=base["Normal"], fontName="Times-Italic",
            fontSize=10, leading=13,
        ),
        "date": ParagraphStyle(
            "Date", parent=base["Normal"], fontName="Times-Roman",
            fontSize=10, leading=13, alignment=TA_RIGHT,
        ),
        "body": ParagraphStyle(
            "Body", parent=base["Normal"], fontName="Times-Roman",
            fontSize=10, leading=13,
        ),
        "bullet": ParagraphStyle(
            "Bullet", parent=base["Normal"], fontName="Times-Roman",
            fontSize=10, leading=13,
        ),
        "projTitle": ParagraphStyle(
            "ProjTitle", parent=base["Normal"], fontName="Times-Bold",
            fontSize=10.5, leading=13, spaceBefore=4,
        ),
        "skillLabel": ParagraphStyle(
            "SkillLabel", parent=base["Normal"], fontName="Times-Bold",
            fontSize=10, leading=13,
        ),
        "skillBody": ParagraphStyle(
            "SkillBody", parent=base["Normal"], fontName="Times-Roman",
            fontSize=10, leading=13,
        ),
    }


def rule():
    t = Table([[""]], colWidths=[170 * mm], rowHeights=[0.6])
    t.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, -1), 1, "black")]))
    return t


def skill_row(s, label, body):
    t = Table(
        [[Paragraph(label, s["skillLabel"]), Paragraph(body, s["skillBody"])]],
        colWidths=[32 * mm, 138 * mm],
    )
    t.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 2),
                ("TOPPADDING", (0, 0), (-1, -1), 1),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
            ]
        )
    )
    return t


def contact_line(place, email):
    return (
        f"{place} | {email} | "
        f'<link href="{LINKS["linkedin"]}"><u>LinkedIn</u></link> | '
        f'<link href="{LINKS["github"]}"><u>GitHub</u></link> | '
        f'<link href="{LINKS["portfolio"]}"><u>Portfolio</u></link>'
    )


def bullets(s, items):
    return ListFlowable(
        [ListItem(Paragraph(b, s["bullet"]), leftIndent=8, bulletColor="black") for b in items],
        bulletType="bullet",
        start="circle",
        leftIndent=14,
        bulletFontSize=8,
    )


def build_en(path: Path, s):
    doc = SimpleDocTemplate(
        str(path), pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm,
        topMargin=16 * mm, bottomMargin=16 * mm,
        title="CV Emilio Schwaiger", author="Emilio Schwaiger",
    )
    story = [
        Paragraph("Emilio Schwaiger", s["name"]),
        Paragraph(contact_line("Großarl, Austria", "schwaiger.emilio@gmail.com"), s["contact"]),
        Paragraph("Software Engineer", s["role"]),
        Paragraph(
            "Software engineer building with multi-agent AI (Cursor + Grok Bots). HTL Saalfelden Informatik; Matura expected 2027.",
            s["summary"],
        ),
        Paragraph("COMMUNITY", s["h2"]),
        rule(),
        Spacer(1, 6),
        Table(
            [[
                Paragraph("Build &amp; Bot Ambassador · SpaceXSI Community, Salzburg", s["jobTitle"]),
                Paragraph("10/26 – present", s["date"]),
            ]],
            colWidths=[130 * mm, 40 * mm],
        ),
        Paragraph("Organizing tech events and the local community in Salzburg.", s["body"]),
        Paragraph("INTERNSHIPS", s["h2"]),
        rule(),
        Spacer(1, 6),
        Table(
            [[
                Paragraph("Amari Austria GmbH", s["jobTitle"]),
                Paragraph("2025–2026", s["date"]),
            ]],
            colWidths=[130 * mm, 40 * mm],
        ),
        Paragraph("Aluminum manufacturer", s["jobMeta"]),
        bullets(s, [
            "Two 4-week summer internships",
            "Summer 2025: Built a warehouse system for automatic allocation and management. General IT support, employee lists, and license management.",
            "Summer 2026: Excel and finance automation, plus other internal process automation, with Python and database queries.",
        ]),
        Paragraph("PROJECTS", s["h2"]),
        rule(),
        Paragraph("Quark's Reroll", s["projTitle"]),
        Paragraph(
            "Java Minecraft mod on CurseForge. Lists every villager trade and rerolls until a chosen offer is cheap enough. 3,618 CurseForge downloads (as of 18 Dec 2026).",
            s["body"],
        ),
        Paragraph("Pixie", s["projTitle"]),
        Paragraph(
            f'Pixel-art model trained from scratch. Live demo at <link href="{LINKS["pixie"]}"><u>pixelart.emilioschwaiger.com</u></link>.',
            s["body"],
        ),
        Paragraph("Spring AI (Open Source contribution)", s["projTitle"]),
        Paragraph(
            "Contributed a unified finish-reason classification that works the same across model providers. Merged and released in Spring AI 2.1.0.",
            s["body"],
        ),
        Paragraph("EDUCATION", s["h2"]),
        rule(),
        Spacer(1, 4),
        Table(
            [
                [Paragraph("HTL SAALFELDEN", s["jobTitle"]), Paragraph("Salzburg, AT", s["date"])],
                [Paragraph("Informatik (Matura expected 2027)", s["jobMeta"]), Paragraph("2022–2027", s["date"])],
            ],
            colWidths=[130 * mm, 40 * mm],
        ),
        Paragraph("Five-year Informatik track at HTL Saalfelden", s["body"]),
        Paragraph(
            "Focus areas: programming, data science &amp; artificial intelligence, databases, and networking",
            s["body"],
        ),
        Paragraph("Currently working on the Diplomprojekt for Kindersachenbörse Goldegg.", s["body"]),
        Paragraph("CERTIFICATES &amp; SKILLS", s["h2"]),
        rule(),
        Spacer(1, 6),
        skill_row(s, "Certificates:", "Introduction To Java – Hyperskill / JetBrains Academy"),
        skill_row(s, "Programming:", "TypeScript, JavaScript, Python, Java"),
        skill_row(s, "Web &amp; data:", "Node.js, Next.js, React, SQLite, Microsoft SQL Server"),
        skill_row(s, "Testing &amp; tools:", "Git, GitHub, Docker, Vitest, Playwright, MCP, AI coding agents (Cursor)"),
        skill_row(s, "Infrastructure:", "Linux, Proxmox VE / LXC, Cloudflare Tunnel"),
        skill_row(s, "Languages:", "German (native), English (fluent)"),
    ]
    doc.build(story)


def build_de(path: Path, s):
    doc = SimpleDocTemplate(
        str(path), pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm,
        topMargin=16 * mm, bottomMargin=16 * mm,
        title="Lebenslauf Emilio Schwaiger", author="Emilio Schwaiger",
    )
    story = [
        Paragraph("Emilio Schwaiger", s["name"]),
        Paragraph(contact_line("Großarl, Österreich", "schwaiger.emilio@gmail.com"), s["contact"]),
        Paragraph("Softwareentwickler", s["role"]),
        Paragraph(
            "Softwareentwickler mit Multi-Agent-KI (Cursor + Grok Bots). Informatik an der HTL Saalfelden; Matura voraussichtlich 2027.",
            s["summary"],
        ),
        Paragraph("COMMUNITY", s["h2"]),
        rule(),
        Spacer(1, 6),
        Table(
            [[
                Paragraph("Build &amp; Bot Ambassador · SpaceXSI Community, Salzburg", s["jobTitle"]),
                Paragraph("10/26 – heute", s["date"]),
            ]],
            colWidths=[130 * mm, 40 * mm],
        ),
        Paragraph("Organisation von Tech-Events und der lokalen Community in Salzburg.", s["body"]),
        Paragraph("PRAKTIKA", s["h2"]),
        rule(),
        Spacer(1, 6),
        Table(
            [[
                Paragraph("Amari Austria GmbH", s["jobTitle"]),
                Paragraph("2025–2026", s["date"]),
            ]],
            colWidths=[130 * mm, 40 * mm],
        ),
        Paragraph("Aluminiumhersteller", s["jobMeta"]),
        bullets(s, [
            "Zwei jeweils vierwöchige Sommerpraktika",
            "Sommer 2025: Lagersystem für automatische Lagerzuweisung und Verwaltung. Allgemeine IT-Support-Aufgaben, Mitarbeiterlisten- und Lizenzverwaltung.",
            "Sommer 2026: Excel-Automatisierung und Finanzprozesse sowie Automatisierung weiterer interner Abläufe, mit Python und Datenbankabfragen.",
        ]),
        Paragraph("PROJEKTE", s["h2"]),
        rule(),
        Paragraph("Quark's Reroll", s["projTitle"]),
        Paragraph(
            "Java-Minecraft-Mod auf CurseForge. Listet jeden Villager-Trade und rollt neu, bis ein gewähltes Angebot günstig genug ist. 3.618 CurseForge-Downloads (Stand 18. Dez. 2026).",
            s["body"],
        ),
        Paragraph("Pixie", s["projTitle"]),
        Paragraph(
            f'Pixel-Art-Modell, von Grund auf selbst trainiert. Live-Demo unter <link href="{LINKS["pixie"]}"><u>pixelart.emilioschwaiger.com</u></link>.',
            s["body"],
        ),
        Paragraph("Spring AI (Open-Source-Beitrag)", s["projTitle"]),
        Paragraph(
            "Beitrag zu einer Unified Finish-Reason-Klassifizierung, die modell- und anbieterübergreifend gleich funktioniert. Übernommen und in Spring AI 2.1.0 veröffentlicht.",
            s["body"],
        ),
        Paragraph("BILDUNG", s["h2"]),
        rule(),
        Spacer(1, 4),
        Table(
            [
                [Paragraph("HTL SAALFELDEN", s["jobTitle"]), Paragraph("Salzburg, AT", s["date"])],
                [Paragraph("Informatik (Matura voraussichtlich 2027)", s["jobMeta"]), Paragraph("2022–2027", s["date"])],
            ],
            colWidths=[130 * mm, 40 * mm],
        ),
        Paragraph("Fünfjährige Informatik-Ausbildung an der HTL Saalfelden", s["body"]),
        Paragraph(
            "Schwerpunkte: Programmierung, Data Science &amp; Artificial Intelligence, Datenbanken und Netzwerksysteme",
            s["body"],
        ),
        Paragraph("Derzeit Diplomprojekt für die Kindersachenbörse Goldegg.", s["body"]),
        Paragraph("ZERTIFIKATE &amp; SKILLS", s["h2"]),
        rule(),
        Spacer(1, 6),
        skill_row(s, "Zertifikate:", "Introduction To Java – Hyperskill / JetBrains Academy"),
        skill_row(s, "Programmieren:", "TypeScript, JavaScript, Python, Java"),
        skill_row(s, "Web &amp; Daten:", "Node.js, Next.js, React, SQLite, Microsoft SQL Server"),
        skill_row(s, "Testen &amp; Tools:", "Git, GitHub, Docker, Vitest, Playwright, MCP, KI-Coding-Agenten (Cursor)"),
        skill_row(s, "Infrastruktur:", "Linux, Proxmox VE / LXC, Cloudflare Tunnel"),
        skill_row(s, "Sprachen:", "Deutsch (Muttersprache), Englisch (Fließend)"),
    ]
    doc.build(story)


def main():
    s = styles()
    en = OUT / "cv.pdf"
    de = OUT / "lebenslauf.pdf"
    build_en(en, s)
    build_de(de, s)
    print("wrote", en, en.stat().st_size)
    print("wrote", de, de.stat().st_size)


if __name__ == "__main__":
    main()
