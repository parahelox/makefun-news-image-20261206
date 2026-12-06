import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { renderLightAtlasSvg } from "./atlas.mjs";
import { renderLeadScene } from "./scenes.mjs";
import { ALSO_LEFT, ALSO_RIGHT, CARDS, EDITION, LEADS } from "./stories.mjs";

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

function renderLead(s) {
  return `
    <article class="lead" style="border-top-color:${s.accent};">
      <div class="lead-art">
        ${renderLeadScene(s.sceneKey)}
        <span class="pin" style="background:${s.accent};">${s.id}</span>
      </div>
      <div class="lead-body">
        <div class="meta">
          <span class="region" style="color:${s.accent};">${s.region}</span>
          <span class="pill" style="background:${s.accent};">${s.status}</span>
        </div>
        <h2 class="lead-h">${s.headline}</h2>
        <p class="lead-p">${s.summary}</p>
        <p class="lead-why"><strong>WHY:</strong> ${s.why}</p>
      </div>
    </article>
  `;
}

function renderCard(c) {
  return `
    <article class="card" style="border-top-color:${c.accent};">
      <div class="meta">
        <span class="card-left">
          <span class="pin sm" style="background:${c.accent};">${c.id}</span>
          <span class="region sm" style="color:${c.accent};">${c.region}</span>
        </span>
        <span class="pill sm" style="background:${c.accent};">${c.status}</span>
      </div>
      <h3 class="card-h">${c.headline}</h3>
      <p class="card-p">${c.summary}</p>
      <div class="card-src">${c.source}</div>
    </article>
  `;
}

function renderAlso(item) {
  return `<li><span class="also-num">${item.id}</span><strong>${item.place}</strong> — ${item.text}</li>`;
}

export function buildHtml() {
  const kpis = EDITION.kpis
    .map(
      (k) => `<div class="kpi"><div class="kpi-v">${k.val}<sup>${k.sup}</sup></div><div class="kpi-l">${k.label}</div></div>`,
    )
    .join("\n");

  const timeline = EDITION.timeline
    .map((x) => `<span><strong>${x.t}</strong> ${x.txt}</span>`)
    .join('<span class="tl-sep">·</span>');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1024, initial-scale=1" />
<title>The Sunday Dispatch — 6 December 2026</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Inter:wght@500;600;700;800&family=Playfair+Display:wght@800;900&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #FAF7F0;
    color: #0D1B2A;
    font-family: 'Inter', 'DejaVu Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    display: flex;
    flex-direction: column;
    background: #FAF7F0;
  }

  /* Masthead */
  .mast {
    background: #0D223A;
    color: #FFFFFF;
    padding: 8px 16px 7px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 3px solid #C69236;
  }
  .mast-left { display: flex; flex-direction: column; gap: 2px; }
  .mast-title {
    font-family: 'Playfair Display', 'DejaVu Serif', Georgia, serif;
    font-weight: 900;
    font-size: 42px;
    line-height: 0.94;
    letter-spacing: 0.5px;
    color: #FFFFFF;
  }
  .mast-sub {
    font-size: 11.4px;
    font-weight: 600;
    color: #D2E1EE;
  }
  .date-box {
    background: #B81F26;
    border: 1.5px solid #F4C95D;
    border-radius: 5px;
    padding: 5px 16px;
    text-align: center;
    flex-shrink: 0;
  }
  .date-top {
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 15px;
    letter-spacing: 1.8px;
    color: #F4C95D;
    line-height: 1;
  }
  .date-bot {
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 26px;
    letter-spacing: 1px;
    color: #FFFFFF;
    line-height: 1.05;
  }

  .teaser {
    background: #EFE7D3;
    border-bottom: 1.2px solid #D1C4A8;
    padding: 4px 16px;
    font-size: 11.4px;
    font-weight: 800;
    color: #132538;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Interior canvas */
  .body {
    flex: 1;
    padding: 6px 16px 7px 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 5px;
  }

  /* KPI Strip */
  .kpis {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    background: #FFFFFF;
    border: 1.2px solid #D4C9B3;
    border-radius: 4px;
    overflow: hidden;
  }
  .kpi {
    padding: 4px 8px;
    border-right: 1px solid #E3DAC6;
  }
  .kpi:last-child { border-right: none; }
  .kpi-v {
    font-family: 'Playfair Display', 'DejaVu Serif', serif;
    font-weight: 900;
    font-size: 21px;
    line-height: 1.02;
    color: #A81E24;
  }
  .kpi-v sup {
    font-family: 'Inter', sans-serif;
    font-size: 8.5px;
    font-weight: 800;
    color: #132A42;
    margin-left: 2px;
  }
  .kpi-l {
    font-size: 9.4px;
    line-height: 1.16;
    font-weight: 600;
    color: #2A3B4D;
    margin-top: 2px;
  }

  /* UTC Timeline Bar */
  .tl {
    background: #10253D;
    color: #F4EFE3;
    border-radius: 3px;
    padding: 3.5px 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 10px;
    font-weight: 600;
    white-space: nowrap;
  }
  .tl-lbl {
    background: #C69236;
    color: #0B1929;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 11px;
    letter-spacing: 0.7px;
    padding: 1px 6px;
    border-radius: 2px;
  }
  .tl strong { color: #F4C95D; font-weight: 800; }
  .tl-sep { color: #6E91B0; }

  /* 3 Hero Lead Cards */
  .leads {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  .lead {
    background: #FFFFFF;
    border: 1.2px solid #D4C9B3;
    border-top: 3.5px solid;
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .lead-art {
    position: relative;
    height: 76px;
    overflow: hidden;
    border-bottom: 1px solid #D8CEB8;
  }
  .lead-art svg { width: 100%; height: 100%; display: block; }
  .pin {
    position: absolute;
    top: 5px;
    left: 6px;
    width: 21px;
    height: 21px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 11.5px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1.5px solid #FFFFFF;
  }
  .pin.sm {
    position: static;
    width: 17px;
    height: 17px;
    font-size: 9.6px;
    border: none;
    flex-shrink: 0;
  }
  .lead-body {
    padding: 5px 9px 6px 9px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    flex: 1;
  }
  .meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }
  .card-left { display: flex; align-items: center; gap: 4px; }
  .region {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 11px;
    letter-spacing: 0.7px;
  }
  .region.sm { font-size: 10px; letter-spacing: 0.5px; }
  .pill {
    color: #FFFFFF;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 9.8px;
    letter-spacing: 0.6px;
    padding: 1px 6px;
    border-radius: 2px;
  }
  .pill.sm { font-size: 8.8px; padding: 0.5px 4.5px; }
  .lead-h {
    font-family: 'Playfair Display', 'DejaVu Serif', serif;
    font-weight: 900;
    font-size: 16.5px;
    line-height: 1.1;
    color: #091524;
  }
  .lead-p {
    font-size: 10.6px;
    line-height: 1.24;
    font-weight: 500;
    color: #1E3043;
  }
  .lead-why {
    margin-top: auto;
    font-size: 9.8px;
    line-height: 1.18;
    color: #2B3D50;
  }
  .lead-why strong { color: #A81E24; font-weight: 800; }

  /* 8 Pure-Typography High-Contrast White Cards (2 rows x 4 cols) */
  .cards {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  .card {
    background: #FFFFFF;
    border: 1.2px solid #D4C9B3;
    border-top: 3.5px solid;
    border-radius: 4px;
    padding: 5px 8px 5px 8px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .card-h {
    font-family: 'Playfair Display', 'DejaVu Serif', serif;
    font-weight: 800;
    font-size: 14.2px;
    line-height: 1.1;
    color: #091524;
  }
  .card-p {
    font-size: 10.2px;
    line-height: 1.22;
    font-weight: 500;
    color: #1E3043;
  }
  .card-src {
    margin-top: auto;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700;
    font-size: 9.2px;
    color: #596A7B;
    letter-spacing: 0.3px;
  }

  /* Daylight Map Strip */
  .map-strip {
    height: 78px;
    border: 1.2px solid #BAC8D6;
    border-radius: 4px;
    overflow: hidden;
    background: #E6EFF6;
  }
  .map-strip svg { width: 100%; height: 100%; display: block; }

  /* Also on Sunday Section */
  .also-wrap {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .also-head {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .also-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 13px;
    letter-spacing: 0.9px;
    color: #0D223A;
    flex-shrink: 0;
  }
  .also-rule {
    flex: 1;
    height: 1.8px;
    background: #B81F26;
  }
  .also-cols {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
  .also-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 2.5px;
  }
  .also-list li {
    font-size: 9.7px;
    line-height: 1.2;
    color: #1B2C3E;
  }
  .also-num {
    display: inline-block;
    min-width: 15px;
    font-weight: 800;
    color: #0D223A;
  }
  .also-list strong { color: #091524; font-weight: 800; }

  /* Date Check & Provenance Footer */
  .dc {
    background: #FDF3EF;
    border: 1.3px solid #B81F26;
    border-radius: 3px;
    padding: 3.5px 8px;
    display: flex;
    flex-direction: column;
    gap: 1.5px;
  }
  .dc-top {
    font-size: 9.1px;
    line-height: 1.18;
    color: #2A1B1D;
  }
  .dc-top strong {
    color: #A81E24;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 10.5px;
    letter-spacing: 0.5px;
    margin-right: 4px;
  }
  .dc-bot {
    font-size: 8.6px;
    line-height: 1.15;
    color: #495A6B;
    font-weight: 600;
  }
</style>
</head>
<body>
  <main class="page">
    <header class="mast">
      <div class="mast-left">
        <h1 class="mast-title">${EDITION.mastheadTitle}</h1>
        <div class="mast-sub">${EDITION.mastheadSub}</div>
      </div>
      <div class="date-box">
        <div class="date-top">${EDITION.dateTop}</div>
        <div class="date-bot">${EDITION.dateBottom}</div>
      </div>
    </header>
    <div class="teaser">${EDITION.bannerTeaser}</div>

    <div class="body">
      <section class="kpis">${kpis}</section>

      <section class="tl">
        <span class="tl-lbl">SUNDAY IN UTC</span>
        ${timeline}
      </section>

      <section class="leads">
        ${LEADS.map(renderLead).join("\n")}
      </section>

      <section class="cards">
        ${CARDS.map(renderCard).join("\n")}
      </section>

      <section class="map-strip">
        ${renderLightAtlasSvg([...LEADS, ...CARDS])}
      </section>

      <section class="also-wrap">
        <div class="also-head">
          <span class="also-title">ALSO ON SUNDAY, 6 DECEMBER — 14 MORE VERIFIED STORIES</span>
          <span class="also-rule"></span>
        </div>
        <div class="also-cols">
          <ul class="also-list">${ALSO_LEFT.map(renderAlso).join("\n")}</ul>
          <ul class="also-list">${ALSO_RIGHT.map(renderAlso).join("\n")}</ul>
        </div>
      </section>

      <footer class="dc">
        <div class="dc-top"><strong>DATE CHECK — LEFT OUT (OTHER DAYS' NEWS):</strong>${EDITION.dateCheck}</div>
        <div class="dc-bot">${EDITION.provenance}</div>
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
