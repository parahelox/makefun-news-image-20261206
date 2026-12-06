import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { renderTopAtlasSvg } from "./atlas.mjs";
import { renderScene } from "./scenes.mjs";
import { EDITION, LEADS, WIRE_COLUMNS, WIRE_SPOTS } from "./stories.mjs";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "/home/kasim/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome",
  "/home/kasim/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome",
  "/usr/bin/chromium",
  "/usr/bin/google-chrome",
].filter(Boolean);

function findChrome() {
  for (const candidate of CHROME_CANDIDATES) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error("Could not locate headless Chromium binary");
}

function renderLeadCard(story) {
  return `
    <article class="lead-card">
      <div class="scene-box">${renderScene(story)}</div>
      <div class="card-copy">
        <h2 class="card-headline">${story.headline}</h2>
        <p class="card-summary">${story.summary}</p>
        <div class="card-src">${story.source}</div>
      </div>
    </article>
  `;
}

function renderWireCol(col) {
  const items = col.items
    .map(
      (item) => `
      <li class="wire-item">
        <div class="wire-head">
          <span class="wire-left">
            <span class="wire-num" style="background:${col.color};">${item.id}</span>
            <span class="wire-place" style="color:${col.color};">${item.place}</span>
            <span class="wire-sep">·</span>
            <span class="wire-title">${item.title}</span>
          </span>
          <span class="wire-date">${item.date}</span>
        </div>
        <div class="wire-desc">${item.desc}</div>
      </li>`,
    )
    .join("\n");

  return `
    <div class="wire-col">
      <div class="wire-col-title" style="color:${col.color}; border-bottom-color:${col.color};">${col.title}</div>
      <ul class="wire-list">${items}</ul>
    </div>
  `;
}

export function buildHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1024, initial-scale=1" />
<title>The World in One Day — Sunday, 6 December 2026</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Inter:wght@500;600;700;800&family=Playfair+Display:wght@800;900&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F5F0E3;
    color: #0E1C2D;
    font-family: 'Inter', 'DejaVu Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 8px 16px 8px 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: linear-gradient(180deg, #F7F2E7 0%, #EFE8D8 100%);
  }

  /* Band 1: Broadsheet Masthead */
  .masthead {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .mast-top {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: end;
    border-top: 3px solid #0C1B2E;
    padding-top: 4px;
  }
  .mast-side {
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 11.2px;
    letter-spacing: 0.9px;
    color: #2C4056;
    padding-bottom: 4px;
  }
  .mast-side.right { text-align: right; }
  .mast-title {
    font-family: 'Playfair Display', 'DejaVu Serif', Georgia, serif;
    font-weight: 900;
    font-size: 38px;
    line-height: 0.94;
    letter-spacing: 0.6px;
    color: #0A1829;
    text-align: center;
  }
  .date-ribbon {
    background: #0C1E33;
    color: #FFFDF8;
    height: 25px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    border-top: 1.5px solid #C69236;
    border-bottom: 1.5px solid #C69236;
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 18px;
    letter-spacing: 2px;
  }
  .diamond { color: #D93038; font-size: 13px; }

  /* Band 1b: KPI Numbers Strip */
  .kpi-strip {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    background: #FFFDF8;
    border: 1.3px solid #0C1E33;
    border-radius: 3px;
    overflow: hidden;
  }
  .kpi {
    padding: 3px 7px;
    border-right: 1px solid #D8CEB8;
  }
  .kpi:last-child { border-right: none; }
  .kpi-val {
    font-family: 'Playfair Display', 'DejaVu Serif', serif;
    font-weight: 900;
    font-size: 18px;
    line-height: 1.02;
    color: #B41F26;
  }
  .kpi-val sup {
    font-family: 'Inter', sans-serif;
    font-size: 8.5px;
    font-weight: 800;
    color: #0C1E33;
    margin-left: 2px;
  }
  .kpi-label {
    font-size: 9.1px;
    line-height: 1.15;
    font-weight: 700;
    color: #203347;
    margin-top: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Band 2: Top Panoramic Cartographic Atlas */
  .atlas-box {
    width: 992px;
    height: 166px;
    border: 1.5px solid #0C1E33;
    border-radius: 3px;
    overflow: hidden;
    background: #081726;
  }
  .atlas-box svg { width: 100%; height: 100%; display: block; }

  /* Band 3: 6 Wide Illustrated Lead Cards (2 rows x 3 cols) */
  .leads-grid {
    display: grid;
    grid-template-columns: repeat(3, 324px);
    gap: 8px 10px;
  }
  .lead-card {
    background: #FFFDF8;
    border: 1.2px solid #C9BEA6;
    border-bottom: 2px solid #0E2238;
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .scene-box {
    width: 322px;
    height: 98px;
    overflow: hidden;
    background: #0B1B2D;
    flex-shrink: 0;
  }
  .scene-box svg { width: 100%; height: 100%; display: block; }
  .card-copy {
    padding: 4px 8px 4px 8px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    height: 77px;
  }
  .card-headline {
    font-family: 'Playfair Display', 'DejaVu Serif', serif;
    font-weight: 800;
    font-size: 16.8px;
    line-height: 1.12;
    color: #091524;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    flex-shrink: 0;
  }
  .card-summary {
    font-size: 10.9px;
    line-height: 1.21;
    font-weight: 500;
    color: #1A2B3D;
    flex-shrink: 0;
  }
  .card-src {
    margin-top: auto;
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 700;
    font-size: 9.4px;
    letter-spacing: 0.4px;
    color: #56687A;
  }

  /* Band 4: Dated World Wire (#7-#21) */
  .wire-section {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .wire-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 2px solid #0C1E33;
    border-bottom: 1px solid #C8BDA5;
    padding: 3px 0;
  }
  .wire-banner-left {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .wire-pill {
    background: #0C1E33;
    color: #FFFDF8;
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 11.8px;
    letter-spacing: 0.8px;
    padding: 2px 8px;
    border-radius: 2px;
  }
  .wire-sub {
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 11.8px;
    letter-spacing: 0.7px;
    color: #1A2E44;
  }
  .wire-beats {
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 10.2px;
    letter-spacing: 0.8px;
    color: #546678;
  }
  .wire-cols {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 11px;
  }
  .wire-col-title {
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 11.5px;
    letter-spacing: 0.9px;
    border-bottom: 1.8px solid;
    padding-bottom: 2px;
    margin-bottom: 4px;
  }
  .wire-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 4.5px;
  }
  .wire-item {
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .wire-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }
  .wire-left {
    display: flex;
    align-items: center;
    gap: 3px;
    min-width: 0;
  }
  .wire-num {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 8.5px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .wire-place {
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 10.6px;
    letter-spacing: 0.4px;
    flex-shrink: 0;
  }
  .wire-sep { color: #8A96A3; font-weight: 800; font-size: 10px; }
  .wire-title {
    font-size: 10.4px;
    font-weight: 800;
    color: #0D1B2A;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .wire-date {
    background: #E9E2D1;
    color: #2C3E50;
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 8.8px;
    padding: 0.5px 4px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .wire-desc {
    padding-left: 18px;
    font-size: 9.7px;
    line-height: 1.18;
    color: #2A3B4D;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Band 5: Date Check + Provenance Footer */
  .footer-wrap {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .date-check-bar {
    background: #FDF3EF;
    border: 1.2px solid #B8252A;
    border-radius: 2px;
    padding: 3px 7px;
    font-size: 9px;
    line-height: 1.18;
    color: #2A1C1E;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .date-check-bar strong {
    color: #A41E24;
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-size: 10.2px;
    letter-spacing: 0.5px;
    margin-right: 4px;
  }
  .foot-line {
    border-top: 2px solid #0C1E33;
    padding-top: 3px;
    display: flex;
    justify-content: space-between;
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 10px;
    letter-spacing: 0.6px;
    color: #1F3247;
  }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="mast-top">
        <div class="mast-side">${EDITION.topLeft}</div>
        <h1 class="mast-title">${EDITION.mastheadTitle}</h1>
        <div class="mast-side right">${EDITION.topRight}</div>
      </div>
      <div class="date-ribbon">
        <span class="diamond">◆</span>
        <span>${EDITION.dateBanner}</span>
        <span class="diamond">◆</span>
      </div>
    </header>

    <section class="kpi-strip">
      ${EDITION.kpis
        .map(
          (k) => `<div class="kpi"><div class="kpi-val">${k.val}<sup>${k.sup}</sup></div><div class="kpi-label">${k.label}</div></div>`,
        )
        .join("\n")}
    </section>

    <section class="atlas-box">
      ${renderTopAtlasSvg(LEADS, WIRE_SPOTS, EDITION.atlasSummary)}
    </section>

    <section class="leads-grid">
      ${LEADS.map(renderLeadCard).join("\n")}
    </section>

    <section class="wire-section">
      <div class="wire-banner">
        <div class="wire-banner-left">
          <span class="wire-pill">${EDITION.wireHeader}</span>
          <span class="wire-sub">${EDITION.wireSub}</span>
        </div>
        <span class="wire-beats">${EDITION.wireBeats}</span>
      </div>
      <div class="wire-cols">
        ${WIRE_COLUMNS.map(renderWireCol).join("\n")}
      </div>
    </section>

    <footer class="footer-wrap">
      <div class="date-check-bar"><strong>DATE CHECK — EXCLUDED OTHER DAYS:</strong>${EDITION.dateCheck}</div>
      <div class="foot-line">
        <span>${EDITION.footerLeft}</span>
        <span>${EDITION.footerRight}</span>
      </div>
    </footer>
  </main>
</body>
</html>`;
}

function main() {
  const previewDir = join(REPO_ROOT, "preview");
  mkdirSync(previewDir, { recursive: true });
  const htmlPath = join(previewDir, "poster.html");
  const outPng = join(REPO_ROOT, "entry.png");

  writeFileSync(htmlPath, buildHtml(), "utf8");
  const chrome = findChrome();

  execFileSync(
    chrome,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1024,1024",
      "--virtual-time-budget=6000",
      `--screenshot=${outPng}`,
      `file://${htmlPath}`,
    ],
    { stdio: "inherit" },
  );

  const size = statSync(outPng).size;
  process.stdout.write(`Rendered ${outPng} (${size} bytes)\n`);
}

main();
