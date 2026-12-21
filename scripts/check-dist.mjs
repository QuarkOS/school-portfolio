#!/usr/bin/env node
/**
 * Post-build checks for the HTL static site.
 * Fail on trackers, remote fonts, SpaceXAI typo, phone/street, missing assets.
 */
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

const PHONE = /(?:\+|00)\s*43[\s./-]?\d|(?:^|[^\d.])0\s*6\d{2}[\s./-]?\d{3,}|tel:|Telefon/i;
const STREET = /\b(?:straße|strasse|gasse)\s+\d/i;
const BAD = [
  [/umami/i, "Umami / analytics"],
  [/clarity\.ms/i, "Microsoft Clarity"],
  [/google-analytics|gtag\(|googletagmanager/i, "Google Analytics"],
  [/fonts\.googleapis\.com|fonts\.gstatic\.com/i, "Google Fonts CDN"],
  [/SpaceXAI/, "SpaceXAI typo (must be SpaceXSI)"],
];

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

const files = await walk(dist);
const htmlCssJs = files.filter((f) => /\.(html|css|js|mjs|svg)$/i.test(f));
const texts = await Promise.all(htmlCssJs.map((f) => readFile(f, "utf8")));
const blob = texts.join("\n");
const errors = [];

for (const [re, label] of BAD) {
  if (re.test(blob)) errors.push(`found ${label}`);
}
const visible = blob.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ");
if (PHONE.test(visible)) errors.push("possible phone number in dist");
if (STREET.test(visible)) errors.push("possible street address in dist");

const index = texts[htmlCssJs.findIndex((f) => f.endsWith(`${path.sep}index.html`))];
if (!index) errors.push("dist/index.html missing");
else {
  if (!/<html[^>]*lang="de"/.test(index)) errors.push('html lang is not "de"');
  if (/data-set-locale|Language toggle|data-lang="en"/.test(index)) {
    errors.push("English language toggle still present");
  }
  if (/p\s*>=\s*0\.75/.test(index)) {
    errors.push("scroll-spy still uses p>=0.75 percentage shortcut");
  }
}

for (const html of texts.filter((_, i) => htmlCssJs[i].endsWith(".html"))) {
  const footer = html.match(/<footer[\s\S]*?<\/footer>/i)?.[0] ?? "";
  if (/Keine Tracker/i.test(footer)) {
    errors.push("footer still mentions Keine Tracker");
    break;
  }
}

const required = [
  "index.html",
  "impressum.html",
  "impressum/index.html",
  "404.html",
  "lebenslauf.pdf",
  "images/avatar.png",
  "images/grokbot.png",
  "fonts/syne-latin.woff2",
  "fonts/plex-sans-latin.woff2",
];
for (const rel of required) {
  try {
    await stat(path.join(dist, rel));
  } catch {
    errors.push(`missing ${rel}`);
  }
}

const hrefs = new Set();
for (const html of texts.filter((_, i) => htmlCssJs[i].endsWith(".html"))) {
  for (const m of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) hrefs.add(m[1].split("#")[0].split("?")[0]);
}
for (const href of hrefs) {
  if (!href || href === "/") continue;
  const rel = href.replace(/^\//, "");
  const candidates = [rel, `${rel}.html`, path.join(rel, "index.html")];
  let ok = false;
  for (const c of candidates) {
    try {
      await stat(path.join(dist, c));
      ok = true;
      break;
    } catch {}
  }
  if (!ok) errors.push(`broken internal path ${href}`);
}

if (errors.length) {
  console.error("check-dist failed:");
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}
console.log(`check-dist ok (${files.length} files, ${hrefs.size} local hrefs)`);
