import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { renderCompactAtlasSvg } from "./atlas.mjs";
import { renderScene } from "./scenes.mjs";
import { ALSO_LEFT, ALSO_RIGHT, EDITION, LEADS, SECONDARY } from "./stories.mjs";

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
      <div class="lead-art">
        ${renderScene(story.sceneKey)}
        <span class="pin-badge" style="background:${story.accent};">${story.id}</span>
      </div>
      <div class="lead-body">
        <div class="meta-row">
          <span class="region-tag" style="color:${story.statusColor};">${story.region}</span>
          <span class="status-pill" style="background:${story.statusColor};">${story.status}</span>
        </div>
        <h2 class="lead-headline">${story.headline}</h2>
        <p class="lead-summary">${story.summary}</p>
        <p class="lead-why"><strong>WHY IT MATTERS:</strong> ${story.why}</p>
        <div class="card-source">6 DEC · ${story.source}</div>
      </div>
    </article>
  `;
}

function renderSecondaryCard(story) {
  return `
    <article class="sec-card">
      <div class="sec-art">
        ${renderScene(story.sceneKey)}
        <span class="pin-badge sm" style="background:${story.accent};">${story.id}</span>
      </div>
      <div class="sec-body">
        <div class="meta-row">
          <span class="region-tag sm" style="color:${story.statusColor};">${story.region}</span>
          <span class="status-pill sm" style="background:${story.statusColor};">${story.status}</span>
        </div>
        <h3 class="sec-headline">${story.headline}</h3>
        <p class="sec-summary">${story.summary}</p>
        <div class="card-source sm">6 DEC · ${story.source}</div>
      </div>
    </article>
  `;
}

function renderBrief(item) {
  return `<li><span class="brief-num">${item.num}</span><strong>${item.place}</strong> — ${item.text} <span class="brief-src">(${item.src})</span></li>`;
}

export function buildHtml() {
  const kpiHtml = EDITION.kpis
    .map(
      (k) => `
      <div class="kpi">
        <div class="kpi-val">${k.value}<sup>${k.sup}</sup></div>
        <div class="kpi-label">${k.label}</div>
      </div>`,
    )
    .join("\n");

  const timelineHtml = EDITION.timeline
    .map((t) => `<span class="tl-item"><strong>${t.time}</strong> ${t.text}</span>`)
    .join('<span class="tl-dot">·</span>');

  const allPinned = [...LEADS, ...SECONDARY];

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1024, initial-scale=1" />
<title>World Dispatch — Sunday 6 December 2026</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Inter:wght@500;600;700;800&family=Playfair+Display:wght@800;900&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F6F1E6;
    color: #111F2E;
    font-family: 'Inter', 'DejaVu Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    display: flex;
    flex-direction: column;
    background: #F6F1E6;
  }

  /* Band 1: Broadsheet Hero Masthead */
  .masthead {
    background: linear-gradient(180deg, #0E223A 0%, #0A182B 100%);
    color: #FFFDF8;
    padding: 5px 16px 5px 16px;
    border-bottom: 2.5px solid #C69236;
  }
  .mast-eyebrow {
    display: flex;
    justify-content: space-between;
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 11px;
    letter-spacing: 1.1px;
    color: #F4C95D;
    margin-bottom: 1px;
  }
  .mast-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .mast-date {
    font-family: 'Playfair Display', 'DejaVu Serif', Georgia, serif;
    font-weight: 900;
    font-size: 42px;
    line-height: 0.94;
    letter-spacing: 0.2px;
    color: #FFFFFF;
  }
  .mast-seal {
    background: #B81F26;
    border: 1.4px solid #F4C95D;
    border-radius: 4px;
    padding: 3px 9px;
    text-align: right;
    flex-shrink: 0;
  }
  .mast-seal-top {
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 12px;
    letter-spacing: 0.9px;
    color: #F4C95D;
  }
  .mast-seal-sub {
    font-size: 9.4px;
    font-weight: 600;
    color: #FFFDF8;
  }
  .mast-deck {
    margin-top: 2px;
    font-family: 'Inter', 'DejaVu Sans', sans-serif;
    font-size: 10.8px;
    font-weight: 600;
    color: #DDE8F2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Main interior wrapper */
  .inner {
    flex: 1;
    padding: 5px 14px 6px 14px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 4px;
  }

  /* Band 2: KPI Numbers Strip */
  .kpi-strip {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    background: #FFFDF8;
    border: 1.2px solid #1C3149;
    border-radius: 3px;
    overflow: hidden;
  }
  .kpi {
    padding: 3px 6px;
    border-right: 1px solid #D8CEB8;
  }
  .kpi:last-child { border-right: none; }
  .kpi-val {
    font-family: 'Playfair Display', 'DejaVu Serif', serif;
    font-weight: 900;
    font-size: 17.5px;
    line-height: 1.02;
    color: #A41E24;
  }
  .kpi-val sup {
    font-family: 'Inter', sans-serif;
    font-size: 8px;
    font-weight: 800;
    color: #1C3149;
    margin-left: 2px;
  }
  .kpi-label {
    font-size: 8.8px;
    line-height: 1.12;
    font-weight: 600;
    color: #2A3C50;
    margin-top: 1px;
  }

  /* Band 3: UTC Timeline Ribbon */
  .timeline {
    background: #132A42;
    color: #F4EFE3;
    border-radius: 3px;
    padding: 3px 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 9.2px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
  }
  .tl-tag {
    background: #C69236;
    color: #0A1828;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 10.2px;
    letter-spacing: 0.7px;
    padding: 1px 5px;
    border-radius: 2px;
    margin-right: 5px;
  }
  .tl-item strong { color: #F4C95D; font-weight: 800; }
  .tl-dot { color: #6E91B0; margin: 0 2px; }

  /* Band 4: 3 Hero Lead Cards */
  .leads-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
  .lead-card {
    background: #FFFDF8;
    border: 1.3px solid #1C3149;
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .lead-art {
    position: relative;
    height: 74px;
    background: #0D1E30;
    border-bottom: 1.3px solid #1C3149;
    overflow: hidden;
  }
  .lead-art svg { width: 100%; height: 100%; display: block; }
  .pin-badge {
    position: absolute;
    top: 4px;
    left: 5px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 11px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1.4px solid #FFFDF8;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  }
  .pin-badge.sm {
    top: 3px;
    left: 4px;
    width: 17px;
    height: 17px;
    font-size: 9.5px;
    border-width: 1.1px;
  }
  .lead-body {
    flex: 1;
    padding: 4px 7px 4px 7px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .meta-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }
  .region-tag {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 10.4px;
    letter-spacing: 0.7px;
    text-transform: uppercase;
  }
  .region-tag.sm { font-size: 9.5px; letter-spacing: 0.5px; }
  .status-pill {
    color: #FFFFFF;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 9.4px;
    letter-spacing: 0.6px;
    padding: 0.5px 5px;
    border-radius: 2px;
  }
  .status-pill.sm { font-size: 8.5px; padding: 0.5px 4px; }
  .lead-headline {
    font-family: 'Playfair Display', 'DejaVu Serif', serif;
    font-weight: 800;
    font-size: 15px;
    line-height: 1.08;
    color: #0A1624;
  }
  .lead-summary {
    font-size: 9.9px;
    line-height: 1.2;
    font-weight: 500;
    color: #213245;
  }
  .lead-why {
    font-size: 9.2px;
    line-height: 1.16;
    color: #283A4E;
  }
  .lead-why strong {
    color: #A41E24;
    font-weight: 800;
  }
  .card-source {
    margin-top: auto;
    padding-top: 2px;
    border-top: 0.8px solid #E5DCC9;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700;
    font-size: 9.4px;
    letter-spacing: 0.4px;
    color: #556677;
  }
  .card-source.sm { font-size: 8.8px; }

  /* Band 5: 8 Secondary Cards (2 rows x 4 cols) */
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 7px;
  }
  .sec-card {
    background: #FFFDF8;
    border: 1.2px solid #223852;
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .sec-art {
    position: relative;
    height: 46px;
    background: #0D1E30;
    border-bottom: 1.1px solid #223852;
    overflow: hidden;
  }
  .sec-art svg { width: 100%; height: 100%; display: block; }
  .sec-body {
    flex: 1;
    padding: 3px 6px 3px 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .sec-headline {
    font-family: 'Playfair Display', 'DejaVu Serif', serif;
    font-weight: 800;
    font-size: 12px;
    line-height: 1.1;
    color: #0A1624;
  }
  .sec-summary {
    font-size: 9.2px;
    line-height: 1.18;
    font-weight: 500;
    color: #223346;
  }

  /* Band 6: Map + Also on Sunday Wire Split */
  .bottom-split {
    display: grid;
    grid-template-columns: 318px 1fr;
    gap: 9px;
    align-items: stretch;
  }
  .map-panel {
    background: #FFFDF8;
    border: 1.2px solid #1C3149;
    border-radius: 4px;
    padding: 4px 5px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .panel-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 10.6px;
    letter-spacing: 0.8px;
    color: #132A42;
    text-transform: uppercase;
    display: flex;
    justify-content: space-between;
  }
  .map-box {
    height: 146px;
    border: 1px solid #1C3149;
    border-radius: 2px;
    overflow: hidden;
    background: #0B1C2E;
  }
  .map-box svg { width: 100%; height: 100%; display: block; }
  .map-foot {
    font-size: 8.3px;
    font-weight: 600;
    color: #4A5C6E;
  }

  .also-panel {
    background: #FFFDF8;
    border: 1.2px solid #1C3149;
    border-radius: 4px;
    padding: 4px 7px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .also-cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 9px;
    flex: 1;
  }
  .brief-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 2.5px;
  }
  .brief-list li {
    font-size: 8.85px;
    line-height: 1.16;
    color: #1B2C3E;
  }
  .brief-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 13px;
    height: 12px;
    background: #132A42;
    color: #F4C95D;
    font-size: 7.6px;
    font-weight: 800;
    border-radius: 2px;
    margin-right: 3px;
    vertical-align: 0.5px;
  }
  .brief-list strong { color: #0A1624; font-weight: 800; }
  .brief-src { color: #56687A; font-weight: 600; }

  /* Band 7: Date Check & Provenance Footer */
  .date-check {
    background: #FDF4F0;
    border: 1.4px solid #B81F26;
    border-radius: 3px;
    padding: 3.5px 8px;
    display: flex;
    flex-direction: column;
    gap: 1.5px;
  }
  .dc-line {
    font-size: 8.8px;
    line-height: 1.18;
    color: #2A1B1D;
  }
  .dc-line strong {
    color: #A41E24;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 10px;
    letter-spacing: 0.5px;
  }
  .prov-line {
    font-size: 8.3px;
    line-height: 1.15;
    color: #465768;
    font-weight: 600;
  }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="mast-eyebrow">
        <span>${EDITION.eyebrowLeft}</span>
        <span>${EDITION.eyebrowRight}</span>
      </div>
      <div class="mast-main">
        <h1 class="mast-date">${EDITION.mastheadDate}</h1>
        <div class="mast-seal">
          <div class="mast-seal-top">DATE CHECKED · SUN 6 DEC</div>
          <div class="mast-seal-sub">Every story happened or broke 6 Dec 2026</div>
        </div>
      </div>
      <div class="mast-deck">${EDITION.deck}</div>
    </header>

    <div class="inner">
      <section class="kpi-strip">
        ${kpiHtml}
      </section>

      <section class="timeline">
        <span class="tl-tag">SUNDAY TIMELINE</span>
        ${timelineHtml}
      </section>

      <section class="leads-grid">
        ${LEADS.map(renderLeadCard).join("\n")}
      </section>

      <section class="sec-grid">
        ${SECONDARY.map(renderSecondaryCard).join("\n")}
      </section>

      <section class="bottom-split">
        <div class="map-panel">
          <div class="panel-title">
            <span>WHERE SUNDAY HAPPENED</span>
            <span>PINS 1–11 + 12 · 22 · 24</span>
          </div>
          <div class="map-box">
            ${renderCompactAtlasSvg(allPinned)}
          </div>
          <div class="map-foot">Red pins 1–3 = hero leads; colored pins 4–11 = dispatches; gold = wire spots.</div>
        </div>

        <div class="also-panel">
          <div class="panel-title">
            <span>ALSO ON SUNDAY 6 DECEMBER — 14 MORE VERIFIED STORIES</span>
            <span>ALL 6 CONTINENTS COVERED</span>
          </div>
          <div class="also-cols">
            <ul class="brief-list">${ALSO_LEFT.map(renderBrief).join("\n")}</ul>
            <ul class="brief-list">${ALSO_RIGHT.map(renderBrief).join("\n")}</ul>
          </div>
        </div>
      </section>

      <footer class="date-check">
        <div class="dc-line"><strong>DATE CHECK — LEFT OUT (OTHER DAYS' NEWS):</strong> ${EDITION.dateCheckLeftOut}</div>
        <div class="prov-line">${EDITION.provenanceNote}</div>
      </footer>
    </div>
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
