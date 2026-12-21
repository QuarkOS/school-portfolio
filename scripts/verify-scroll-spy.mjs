#!/usr/bin/env node
/**
 * Playwright check: left-rail scroll-spy walks real section tops, not
 * percentage bands. Serves dist/ and traces data-nav-current at 1280×800,
 * 1440×900, and 1920×1080.
 *
 * Requires Playwright Chromium:
 *   npm install --no-save playwright && npx playwright install chromium
 *   npm run build && node scripts/verify-scroll-spy.mjs
 */
import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const IDS = ["ueber-mich", "projekte", "ausbildung", "zertifikate", "ziele", "kontakt"];
const VIEWPORTS = [
  { name: "1280x800", width: 1280, height: 800 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1920x1080", width: 1920, height: 1080 },
];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
};

function startServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || "/").split("?")[0].split("#")[0]);
      let rel = urlPath === "/" ? "index.html" : urlPath.replace(/^\//, "");
      let file = path.join(dist, rel);
      if (!file.startsWith(dist)) {
        res.writeHead(403);
        res.end();
        return;
      }
      if (existsSync(file) && statSync(file).isDirectory()) {
        file = path.join(file, "index.html");
      } else if (!existsSync(file) && existsSync(`${file}.html`)) {
        file = `${file}.html`;
      }
      if (!existsSync(file) || !statSync(file).isFile()) {
        res.writeHead(404);
        res.end("not found");
        return;
      }
      res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
      createReadStream(file).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, origin: `http://127.0.0.1:${port}` });
    });
    server.on("error", reject);
  });
}

async function measure(page) {
  return page.evaluate((ids) => {
    const activeEl = document.querySelector("[data-nav-current='true']");
    const vh = window.innerHeight;
    const docH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    const maxScroll = Math.max(0, docH - vh);
    const sections = {};
    for (const id of ids) {
      const el = document.getElementById(id);
      if (!el) {
        sections[id] = { docTop: null, viewTop: null };
        continue;
      }
      const viewTop = el.getBoundingClientRect().top;
      sections[id] = { docTop: viewTop + window.scrollY, viewTop };
    }
    return {
      vh,
      docH,
      maxScroll,
      scrollY: window.scrollY,
      active: activeEl ? activeEl.getAttribute("data-nav-section") : null,
      sections,
    };
  }, IDS);
}

async function settle(page) {
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      }),
  );
}

async function setScroll(page, y) {
  await page.evaluate((target) => {
    const top = Math.round(target);
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, top);
    html.style.scrollBehavior = prev;
  }, y);
  await settle(page);
}

function firstActivation(trace, id) {
  const hit = trace.find((row) => row.active === id);
  return hit ? hit.scrollY : null;
}

function uniqueOrder(trace) {
  const order = [];
  for (const row of trace) {
    if (row.active && row.active !== order[order.length - 1]) order.push(row.active);
  }
  return order;
}

async function runViewport(browser, origin, vp) {
  const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
  await page.goto(origin + "/", { waitUntil: "networkidle" });
  await page.waitForSelector("[data-section-rail]");
  await page.waitForFunction(() => document.readyState === "complete");
  await page.evaluate(() => (document.fonts ? document.fonts.ready : null));
  await settle(page);

  await setScroll(page, 0);
  const atTop = await measure(page);
  const { maxScroll, vh } = atTop;
  const step = Math.max(8, Math.floor(maxScroll / 80));
  const ys = [];
  for (let y = 0; y <= maxScroll; y += step) ys.push(y);
  if (ys[ys.length - 1] !== maxScroll) ys.push(maxScroll);

  const trace = [];
  for (const y of ys) {
    await setScroll(page, y);
    const m = await measure(page);
    const aus = m.sections["ausbildung"];
    trace.push({
      scrollY: m.scrollY,
      p: maxScroll ? +(m.scrollY / maxScroll).toFixed(3) : 0,
      active: m.active,
      ausbildungTop: aus.viewTop == null ? null : +aus.viewTop.toFixed(1),
    });
  }

  const errors = [];
  if (atTop.active !== "ueber-mich") {
    errors.push(`${vp.name}: at top active=${atTop.active} (expected ueber-mich)`);
  }
  const order = uniqueOrder(trace);
  const seen = new Set(order);
  for (const id of IDS) {
    if (!seen.has(id)) errors.push(`${vp.name}: section ${id} never became active`);
  }
  for (let i = 1; i < order.length; i++) {
    const prev = IDS.indexOf(order[i - 1]);
    const next = IDS.indexOf(order[i]);
    if (prev === -1 || next === -1 || next < prev) {
      errors.push(`${vp.name}: active order went backwards: ${order.join(" → ")}`);
      break;
    }
  }

  // Scroll to the first trace row where Ausbildung is in the upper half of
  // the viewport — that is "in focus", before the bottom slide reaches Kontakt.
  const upperAus = trace.find(
    (row) => row.active === "ausbildung" && row.ausbildungTop != null && row.ausbildungTop <= vh * 0.45,
  );
  if (!upperAus) {
    errors.push(`${vp.name}: ausbildung never active in the upper 45% of the viewport`);
  } else {
    await setScroll(page, upperAus.scrollY);
  }
  const focused = await measure(page);
  const ausTop = focused.sections["ausbildung"]?.viewTop ?? Infinity;
  const ausInUpper = ausTop >= 0 && ausTop <= vh * 0.45;
  if (!ausInUpper) {
    errors.push(
      `${vp.name}: could not place #ausbildung in the upper viewport (top=${Number(ausTop).toFixed(1)}, vh=${vh})`,
    );
  }
  if (focused.active !== "ausbildung") {
    errors.push(
      `${vp.name}: #ausbildung in upper viewport but active=${focused.active} (expected ausbildung)`,
    );
  }

  const kontaktWhileUpper = trace.filter(
    (row) => (row.active === "kontakt" || row.active === "ziele") && row.ausbildungTop > vh * 0.32,
  );
  for (const row of kontaktWhileUpper) {
    errors.push(
      `${vp.name}: ${row.active} while #ausbildung.top=${row.ausbildungTop}px (>32% of vh=${vh}) at scrollY=${row.scrollY}`,
    );
  }

  const kontaktFirst = firstActivation(trace, "kontakt");
  const zieleFirst = firstActivation(trace, "ziele");
  const zertFirst = firstActivation(trace, "zertifikate");
  const ausFirst = firstActivation(trace, "ausbildung");
  if (kontaktFirst != null && maxScroll > 0 && kontaktFirst / maxScroll < 0.85) {
    errors.push(
      `${vp.name}: kontakt activated too early at scrollY=${kontaktFirst} (p=${(kontaktFirst / maxScroll).toFixed(3)})`,
    );
  }
  if (ausFirst != null && kontaktFirst != null && kontaktFirst <= ausFirst) {
    errors.push(`${vp.name}: kontakt activated at or before ausbildung`);
  }
  if (ausFirst != null && zieleFirst != null && zieleFirst <= ausFirst) {
    errors.push(`${vp.name}: ziele activated at or before ausbildung`);
  }
  if (zertFirst != null && zertFirst < (ausFirst ?? 0)) {
    errors.push(`${vp.name}: zertifikate activated before ausbildung`);
  }

  const bottom = trace[trace.length - 1];
  if (bottom.active !== "kontakt") {
    errors.push(`${vp.name}: bottom snap active=${bottom.active} (expected kontakt)`);
  }

  await setScroll(page, 0);
  const readingY = await page.evaluate(() => {
    const el = document.getElementById("ausbildung");
    const top = el.getBoundingClientRect().top + window.scrollY;
    const view = window.innerHeight;
    const max = Math.max(0, document.documentElement.scrollHeight - view);
    return Math.round(Math.max(0, Math.min(max, top - view * 0.25)));
  });
  await setScroll(page, readingY);
  const atReadingLine = await measure(page);

  await page.close();
  return {
    viewport: vp.name,
    vh,
    docH: atTop.docH,
    maxScroll,
    order,
    docTops: Object.fromEntries(
      IDS.map((id) => [id, atTop.sections[id]?.docTop == null ? null : +atTop.sections[id].docTop.toFixed(1)]),
    ),
    ausbildungFocus: {
      scrollY: focused.scrollY,
      p: maxScroll ? +(focused.scrollY / maxScroll).toFixed(3) : 0,
      active: focused.active,
      ausbildungTop: +Number(ausTop).toFixed(1),
    },
    readingLine: {
      scrollY: atReadingLine.scrollY,
      p: maxScroll ? +(atReadingLine.scrollY / maxScroll).toFixed(3) : 0,
      active: atReadingLine.active,
      ausbildungTop: atReadingLine.sections["ausbildung"]?.viewTop == null
        ? null
        : +atReadingLine.sections["ausbildung"].viewTop.toFixed(1),
    },
    firstActivation: {
      "ueber-mich": firstActivation(trace, "ueber-mich"),
      projekte: firstActivation(trace, "projekte"),
      ausbildung: ausFirst,
      zertifikate: zertFirst,
      ziele: zieleFirst,
      kontakt: kontaktFirst,
    },
    trace,
    errors,
  };
}

function printTable(result) {
  console.log(`\n=== ${result.viewport}  docH=${result.docH}  vh=${result.vh}  maxScroll=${result.maxScroll} ===`);
  console.log(`order: ${result.order.join(" → ")}`);
  console.log("section document tops:", result.docTops);
  console.log(
    `ausbildung-in-focus: scrollY=${result.ausbildungFocus.scrollY} p=${result.ausbildungFocus.p} top=${result.ausbildungFocus.ausbildungTop}px active=${result.ausbildungFocus.active}`,
  );
  console.log(
    `25% reading line: scrollY=${result.readingLine.scrollY} p=${result.readingLine.p} top=${result.readingLine.ausbildungTop}px active=${result.readingLine.active}`,
  );
  console.log("first activation scrollY:", result.firstActivation);
  console.log("scrollY\tp\tactive\tausbildung.top");
  for (const row of result.trace) {
    console.log(`${row.scrollY}\t${row.p}\t${row.active}\t${row.ausbildungTop}`);
  }
}

if (!existsSync(path.join(dist, "index.html"))) {
  console.error("dist/index.html missing — run npm run build first");
  process.exit(1);
}

const { server, origin } = await startServer();
const browser = await chromium.launch({ headless: true });
const results = [];
try {
  for (const vp of VIEWPORTS) {
    results.push(await runViewport(browser, origin, vp));
  }
} finally {
  await browser.close();
  server.close();
}

for (const result of results) printTable(result);

const errors = results.flatMap((r) => r.errors);
if (errors.length) {
  console.error("\nscroll-spy verification failed:");
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}
console.log("\nscroll-spy verification ok at", VIEWPORTS.map((v) => v.name).join(", "));
