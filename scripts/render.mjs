// Edition 8: Deterministic 1024x1024 lossless RGB PNG broadsheet renderer.
// 33 independently verified Sunday 6 December 2026 stories across all 6 inhabited continents & 14 fields:
// bold 40px masthead, 6-metric KPI bar, UTC timeline, 3 hero scenes, 10 illustrated feature cards,
// true-aspect cartographic world map, 3-column 20-story wire digest, and explicit Date Check.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { REGIONS, KPIS, TIMELINE, HEROES, FEATURES, WIRES, EXCLUDED } from "./stories.mjs";
import { renderCartographicMapSvg } from "./atlas.mjs";
import { renderHeroScene, renderFeatureScene } from "./scenes.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_DIR = path.resolve(__dirname, "..");
const OUTPUT_PNG = path.join(REPO_DIR, "entry.png");
const PREVIEW_300 = path.resolve(REPO_DIR, "..", "preview_300.png");
const CHROME_BIN =
  process.env.CHROME_BIN ||
  "/home/kasim/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome";

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildHtml() {
  const regionChips = REGIONS.map(
    (r) => `<span class="reg-chip" style="background:${r.bg};">${esc(r.label)}</span>`,
  ).join("");

  const kpiCells = KPIS.map(
    (k) => `
      <div class="kpi-cell">
        <div class="kpi-num">${esc(k.num)}<sup>${esc(k.ref)}</sup></div>
        <div class="kpi-txt">${esc(k.text)}</div>
      </div>`,
  ).join("");

  const timelineItems = TIMELINE.map(
    (item) =>
      `<span class="tl-item"><strong class="tl-t">${esc(item.t)}</strong> ${esc(item.d)}</span>`,
  ).join('<span class="tl-sep">·</span>');

  const heroCards = HEROES.map(
    (h) => `
      <article class="hero-card">
        <div class="hero-art">
          ${renderHeroScene(h.key)}
          <span class="num-pin hero-pin" style="background:${h.accent};">${h.id}</span>
          <div class="art-ribbon" style="background:${h.accent};">${esc(h.banner)}</div>
        </div>
        <div class="hero-body">
          <div class="meta-row">
            <span class="region-lbl" style="color:${h.accent};">${esc(h.region)}</span>
            <span class="ep-pill" style="background:${h.badgeBg};">${esc(h.badge)}</span>
          </div>
          <h2 class="hero-hl">${esc(h.headline)}</h2>
          <p class="hero-p">${esc(h.body)}</p>
          <p class="hero-why"><strong>WHY IT MATTERS:</strong> ${esc(h.why)}</p>
          <div class="card-src">${esc(h.source)}</div>
        </div>
      </article>`,
  ).join("");

  const makeFeatureRow = (items) =>
    items
      .map(
        (f) => `
      <article class="feat-card">
        <div class="feat-art">
          ${renderFeatureScene(f.key)}
          <span class="num-pin feat-pin" style="background:${f.accent};">${f.id}</span>
        </div>
        <div class="feat-body">
          <div class="meta-row">
            <span class="feat-reg" style="color:${f.accent};">${esc(f.region)}</span>
            <span class="ep-pill sm-pill" style="background:${f.badgeBg};">${esc(f.badge)}</span>
          </div>
          <h3 class="feat-hl">${esc(f.headline)}</h3>
          <p class="feat-p">${esc(f.body)}</p>
          <div class="card-src">${esc(f.source)}</div>
        </div>
      </article>`,
      )
      .join("");

  const col1 = WIRES.slice(0, 7);
  const col2 = WIRES.slice(7, 14);
  const col3 = WIRES.slice(14, 20);
  const renderWireCol = (items) =>
    items
      .map(
        (w) =>
          `<div class="wire-item"><strong class="w-num">${w.id}</strong> <strong class="w-tag">${esc(w.tag)}</strong> — ${esc(w.text)}</div>`,
      )
      .join("");

  const mapSvg = renderCartographicMapSvg(HEROES, FEATURES, WIRES);
  const excludedStr = EXCLUDED.map(esc).join(" · ");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F7F3EA;
    color: #141D28;
    font-family: 'Inter', 'Liberation Sans', 'DejaVu Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  .page {
    width: 1024px;
    height: 1024px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  /* MASTHEAD */
  .masthead {
    background: #0D1E35;
    color: #FFFFFF;
    padding: 7px 14px 6px;
    border-bottom: 3px solid #C98B2B;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-shrink: 0;
  }
  .mast-left { min-width: 0; flex: 1; }
  .mast-kicker {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 8.5px;
    font-weight: 800;
    letter-spacing: 1px;
    color: #EBC36F;
    margin-bottom: 1px;
  }
  .mast-title {
    font-family: 'Georgia', 'Liberation Serif', 'DejaVu Serif', serif;
    font-size: 40px;
    font-weight: 700;
    line-height: 1.0;
    letter-spacing: -0.5px;
    color: #FFFFFF;
  }
  .mast-subrow {
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 4px;
  }
  .mast-deck {
    font-size: 10.2px;
    font-weight: 600;
    color: #DCE8F6;
    white-space: nowrap;
    margin-right: 4px;
  }
  .reg-chip {
    font-size: 7.4px;
    font-weight: 800;
    color: #FFFFFF;
    padding: 1.5px 5px;
    border-radius: 2.5px;
    letter-spacing: 0.3px;
    white-space: nowrap;
  }
  .date-seal {
    width: 204px;
    flex-shrink: 0;
    background: #B82126;
    border: 1.5px solid #F4C95D;
    border-radius: 5px;
    padding: 6px 9px;
    color: #FFFFFF;
  }
  .seal-top {
    font-family: 'Barlow Condensed', 'Liberation Sans Narrow', sans-serif;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.8px;
    color: #FFE49E;
    margin-bottom: 2px;
  }
  .seal-txt {
    font-size: 8.6px;
    line-height: 1.24;
    color: #FFFDF8;
    font-weight: 500;
  }

  /* CONTENT */
  .content {
    flex: 1;
    padding: 5px 12px 5px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-height: 0;
  }

  /* KPI BAR */
  .kpi-strip {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    background: #FFFFFF;
    border: 1px solid #D5CBB9;
    border-radius: 4px;
    flex-shrink: 0;
  }
  .kpi-cell {
    padding: 4px 7px;
    border-right: 1px solid #E6DED1;
    min-width: 0;
  }
  .kpi-cell:last-child { border-right: none; }
  .kpi-num {
    font-family: 'Georgia', 'Liberation Serif', serif;
    font-size: 17px;
    font-weight: 700;
    color: #B82126;
    line-height: 1.04;
  }
  .kpi-num sup {
    font-family: 'Inter', sans-serif;
    font-size: 7.4px;
    font-weight: 800;
    color: #164A7A;
    margin-left: 1.5px;
  }
  .kpi-txt {
    font-size: 7.7px;
    line-height: 1.18;
    color: #364352;
    margin-top: 1.5px;
  }

  /* UTC BAR */
  .utc-bar {
    background: #13263E;
    color: #EDF3FA;
    border-radius: 3px;
    padding: 3px 9px;
    font-size: 7.9px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 3px;
    white-space: nowrap;
    overflow: hidden;
    flex-shrink: 0;
  }
  .utc-tag {
    background: #C98B2B;
    color: #0D1E35;
    font-weight: 900;
    font-size: 7.6px;
    padding: 1px 5px;
    border-radius: 2px;
    letter-spacing: 0.4px;
    flex-shrink: 0;
  }
  .tl-t { color: #F5CE73; font-weight: 800; }
  .tl-sep { color: #6E87A3; margin: 0 1px; }

  /* HERO ROW (3 cards) */
  .hero-row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    flex-shrink: 0;
  }
  .hero-card {
    background: #FFFFFF;
    border: 1px solid #CFC5B2;
    border-radius: 5px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    height: 222px;
  }
  .hero-art {
    position: relative;
    height: 82px;
    flex-shrink: 0;
    overflow: hidden;
    background: #1B2D44;
  }
  .hero-art svg { display: block; width: 100%; height: 82px; }
  .art-ribbon {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 15px;
    line-height: 15px;
    text-align: center;
    font-family: 'Barlow Condensed', 'Liberation Sans Narrow', sans-serif;
    font-size: 8.8px;
    font-weight: 800;
    letter-spacing: 0.8px;
    color: #FFFFFF;
  }
  .num-pin {
    position: absolute;
    top: 5px;
    left: 6px;
    border-radius: 50%;
    color: #FFFFFF;
    font-weight: 900;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1.5px solid #FFFFFF;
    box-shadow: 0 1px 2px rgba(0,0,0,0.35);
  }
  .hero-pin { width: 19px; height: 19px; font-size: 10px; }
  .feat-pin { width: 16px; height: 16px; font-size: 8.6px; top: 4px; left: 4px; }

  .hero-body {
    flex: 1;
    padding: 6px 8px 5px;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .meta-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    margin-bottom: 2.5px;
    flex-shrink: 0;
  }
  .region-lbl {
    font-size: 7.7px;
    font-weight: 900;
    letter-spacing: 0.45px;
    white-space: nowrap;
  }
  .ep-pill {
    color: #FFFFFF;
    font-size: 6.9px;
    font-weight: 800;
    letter-spacing: 0.4px;
    padding: 1.2px 4.5px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .sm-pill { font-size: 6.2px; padding: 1px 3.6px; }
  .hero-hl {
    font-family: 'Georgia', 'Liberation Serif', serif;
    font-size: 14.8px;
    font-weight: 700;
    line-height: 1.15;
    color: #0D1722;
    margin-bottom: 3.5px;
    flex-shrink: 0;
  }
  .hero-p {
    font-size: 8.95px;
    line-height: 1.27;
    color: #263341;
    margin-bottom: 3.5px;
  }
  .hero-why {
    font-size: 8.2px;
    line-height: 1.22;
    color: #44302A;
    background: #FBF5EC;
    border-left: 2.5px solid #B82126;
    padding: 2.5px 5px;
    margin-top: auto;
  }
  .hero-why strong { color: #9E1B20; }
  .card-src {
    font-size: 7.2px;
    font-weight: 700;
    color: #667382;
    margin-top: 3px;
    flex-shrink: 0;
  }

  /* FEATURE ROWS (2 rows x 5 cards) */
  .feat-row {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 7px;
    flex-shrink: 0;
  }
  .feat-card {
    background: #FFFFFF;
    border: 1px solid #CFC5B2;
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    height: 156px;
  }
  .feat-art {
    position: relative;
    height: 52px;
    flex-shrink: 0;
    overflow: hidden;
  }
  .feat-art svg { display: block; width: 100%; height: 52px; }
  .feat-body {
    flex: 1;
    padding: 4.5px 6px 4px;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .feat-reg {
    font-size: 6.7px;
    font-weight: 900;
    letter-spacing: 0.3px;
    white-space: nowrap;
    overflow: hidden;
  }
  .feat-hl {
    font-family: 'Georgia', 'Liberation Serif', serif;
    font-size: 12px;
    font-weight: 700;
    line-height: 1.14;
    color: #0D1722;
    margin-bottom: 3px;
    flex-shrink: 0;
  }
  .feat-p {
    font-size: 8.25px;
    line-height: 1.24;
    color: #2A3745;
    flex: 1;
  }

  /* LOWER SPLIT: TRUE-ASPECT MAP + 20 WIRE STORIES IN 3 COLUMNS */
  .lower-split {
    display: grid;
    grid-template-columns: 332px minmax(0, 1fr);
    gap: 8px;
    flex: 1;
    min-height: 0;
  }
  .map-panel, .wire-panel {
    background: #FFFFFF;
    border: 1px solid #CFC5B2;
    border-radius: 5px;
    padding: 5px 6px;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .panel-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1.5px solid #13263E;
    padding-bottom: 2.5px;
    margin-bottom: 4px;
    flex-shrink: 0;
  }
  .panel-title {
    font-family: 'Barlow Condensed', 'Liberation Sans Narrow', sans-serif;
    font-size: 10.2px;
    font-weight: 800;
    letter-spacing: 0.5px;
    color: #0D1E35;
    white-space: nowrap;
  }
  .panel-sub {
    font-size: 7.4px;
    font-weight: 700;
    color: #5A6978;
    white-space: nowrap;
  }
  .map-wrap {
    flex: 1;
    border: 1px solid #C6D5E2;
    border-radius: 3px;
    overflow: hidden;
    background: #DFEAF3;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .map-wrap svg { display: block; width: 100%; height: 100%; }
  .map-legend {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 7.2px;
    font-weight: 700;
    color: #465363;
    margin-top: 3px;
    flex-shrink: 0;
  }
  .dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; margin-right: 3px; vertical-align: -0.5px; }

  .wire-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 7px;
    flex: 1;
    min-height: 0;
  }
  .wire-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2px;
    min-width: 0;
  }
  .wire-item {
    font-size: 7.85px;
    line-height: 1.22;
    color: #1F2C3A;
  }
  .w-num { color: #B82126; font-weight: 900; }
  .w-tag { color: #0D223D; font-weight: 800; }

  /* FOOTER */
  .date-check {
    background: #FFFDF9;
    border: 1.5px solid #B82126;
    border-radius: 4px;
    padding: 4px 8px;
    font-size: 7.8px;
    line-height: 1.26;
    color: #2A2522;
    flex-shrink: 0;
  }
  .dc-lbl {
    color: #B82126;
    font-weight: 900;
    letter-spacing: 0.4px;
  }
  .foot-key {
    font-size: 7.2px;
    line-height: 1.22;
    color: #4A5665;
    display: flex;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 0 2px;
  }
  .foot-key strong { color: #152538; }
</style>
</head>
<body>
  <div class="page">
    <header class="masthead">
      <div class="mast-left">
        <div class="mast-kicker">
          <span>THE WORLD IN ONE DAY · SUNDAY EDITION</span>
          <span>33 VERIFIED STORIES · ALL 6 INHABITED CONTINENTS · 14 FIELDS</span>
        </div>
        <h1 class="mast-title">Sunday, 6 December 2026</h1>
        <div class="mast-subrow">
          <span class="mast-deck">Hormuz &amp; Riyadh · Reko Diq · Bitcoin $41k ·</span>
          ${regionChips}
        </div>
      </div>
      <div class="date-seal">
        <div class="seal-top">DATE CHECK · SUN 6 DEC</div>
        <div class="seal-txt">Every story broke, unfolded live, was confirmed, or runs on Sunday 6 December 2026 (any time zone). Earlier-day events excluded below.</div>
      </div>
    </header>

    <main class="content">
      <section class="kpi-strip">${kpiCells}</section>

      <section class="utc-bar">
        <span class="utc-tag">SUNDAY IN UTC</span>
        ${timelineItems}
      </section>

      <section class="hero-row">${heroCards}</section>

      <section class="feat-row">${makeFeatureRow(FEATURES.slice(0, 5))}</section>

      <section class="feat-row">${makeFeatureRow(FEATURES.slice(5, 10))}</section>

      <section class="lower-split">
        <div class="map-panel">
          <div class="panel-hdr">
            <span class="panel-title">WHERE SUNDAY HAPPENED (PINS 1–13)</span>
            <span class="panel-sub">6 CONTINENTS</span>
          </div>
          <div class="map-wrap">${mapSvg}</div>
          <div class="map-legend">
            <span><i class="dot" style="background:#B82126;"></i>1–3 Lead</span>
            <span><i class="dot" style="background:#132A46;"></i>4–13 Illustrated</span>
            <span><i class="dot" style="background:#5D6B7A;"></i>14–33 Wire</span>
          </div>
        </div>

        <div class="wire-panel">
          <div class="panel-hdr">
            <span class="panel-title">ALSO ON SUNDAY, 6 DECEMBER — 20 MORE VERIFIED STORIES</span>
            <span class="panel-sub">REPORTED / CONFIRMED</span>
          </div>
          <div class="wire-grid">
            <div class="wire-col">${renderWireCol(col1)}</div>
            <div class="wire-col">${renderWireCol(col2)}</div>
            <div class="wire-col">${renderWireCol(col3)}</div>
          </div>
        </div>
      </section>

      <section class="date-check">
        <span class="dc-lbl">DATE CHECK — LEFT OUT (OTHER DAYS' NEWS):</span> ${excludedStr}.
      </section>

      <footer class="foot-key">
        <span><strong>HOW SURE:</strong> <strong>OFFICIAL</strong> primary agency/gov · <strong>CONFIRMED</strong> multiple outlets · <strong>CLAIM</strong> unverified single side · <strong>TODAY</strong> live 6 Dec.</span>
        <span><strong>SOURCES:</strong> AP, Reuters, UN, WMO, IAEA, BOM, NWS, IEC Gambia, FIDE, F1, Nasdaq, Guardian, Al Jazeera, CNA. Original vector art.</span>
      </footer>
    </main>
  </div>
</body>
</html>`;
}

function main() {
  const htmlPath = path.join("/tmp", "render_ed8_20261206.html");
  const rawPng = path.join("/tmp", "render_ed8_20261206_raw.png");
  fs.writeFileSync(htmlPath, buildHtml(), "utf8");

  execFileSync(
    CHROME_BIN,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1024,1024",
      `--screenshot=${rawPng}`,
      `file://${htmlPath}`,
    ],
    { stdio: "inherit" },
  );

  execFileSync(
    "uv",
    [
      "run",
      "--with",
      "pillow",
      "python3",
      "-c",
      `
from PIL import Image
im = Image.open(${JSON.stringify(rawPng)}).convert("RGB")
assert im.size == (1024, 1024), f"unexpected size {im.size}"
im.save(${JSON.stringify(OUTPUT_PNG)}, "PNG", optimize=True, compress_level=9)
im.resize((300, 300), Image.Resampling.LANCZOS).save(${JSON.stringify(PREVIEW_300)}, "PNG", optimize=True)
`,
    ],
    { stdio: "inherit" },
  );

  fs.rmSync(htmlPath, { force: true });
  fs.rmSync(rawPng, { force: true });

  const stat = fs.statSync(OUTPUT_PNG);
  console.log(`Rendered ${OUTPUT_PNG} (${stat.size} bytes) and ${PREVIEW_300}`);
}

main();
