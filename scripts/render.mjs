import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { renderAtlasSvg } from "./atlas.mjs";
import { renderScene } from "./scenes.mjs";
import { EDITION, STORIES } from "./stories.mjs";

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

function renderCard(story) {
  return `
    <article class="card">
      <div class="card-bar" style="background:${story.badgeBg};">
        <span class="card-num" style="background:${story.accent};">${story.id}</span>
        <span class="card-meta">${story.beat} · ${story.location} · ${story.dateline}</span>
      </div>
      <div class="scene-frame">
        ${renderScene(story.sceneKey)}
      </div>
      <div class="card-copy">
        <h2 class="card-headline">${story.headline}</h2>
        <p class="card-summary">${story.summary}</p>
      </div>
    </article>
  `;
}

export function buildHtml() {
  const topCards = STORIES.filter((s) => s.row === "top").map(renderCard).join("\n");
  const bottomCards = STORIES.filter((s) => s.row === "bottom").map(renderCard).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1024, initial-scale=1" />
<title>World Dispatch — Sunday, 6 December 2026</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Inter:wght@500;600;700;800&family=Playfair+Display:wght@800;900&display=swap" rel="stylesheet" />
<style>
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F4EFE3;
    color: #0F1D2E;
    font-family: 'Inter', 'DejaVu Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    position: relative;
    width: 1024px;
    height: 1024px;
    padding: 14px 20px 14px 20px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background:
      radial-gradient(circle at 50% 0%, rgba(255, 253, 245, 0.72), transparent 62%),
      linear-gradient(180deg, #F7F2E7 0%, #EFE8D8 100%);
  }
  .page::before {
    content: "";
    position: absolute;
    inset: 7px;
    border: 2px solid #0F1D2E;
    pointer-events: none;
  }
  .page::after {
    content: "";
    position: absolute;
    inset: 11px;
    border: 1px solid rgba(198, 146, 54, 0.72);
    pointer-events: none;
  }

  /* Band 1: Masthead */
  .masthead {
    height: 86px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border-bottom: 2.5px solid #0F1D2E;
    padding-bottom: 5px;
  }
  .masthead-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 1px;
  }
  .title-block {
    display: flex;
    align-items: baseline;
    gap: 12px;
  }
  .masthead-title {
    font-family: 'Playfair Display', 'DejaVu Serif', Georgia, serif;
    font-weight: 900;
    font-size: 48px;
    line-height: 0.94;
    letter-spacing: 0.5px;
    color: #0B1726;
  }
  .edition-tag {
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 13.5px;
    letter-spacing: 1.4px;
    color: #8B1E24;
    border-left: 2px solid #C69236;
    padding-left: 10px;
    text-transform: uppercase;
  }
  .date-plate {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 3px;
  }
  .date-badge {
    background: #B81F26;
    color: #FFFDF8;
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 26px;
    line-height: 1;
    letter-spacing: 1.2px;
    padding: 7px 14px 6px 14px;
    border-radius: 3px;
    border: 1.6px solid #0F1D2E;
    box-shadow: 2px 2px 0 #0F1D2E;
  }
  .masthead-sub {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid rgba(15, 29, 46, 0.25);
    padding-top: 4px;
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 12.8px;
    letter-spacing: 1.2px;
    color: #20344A;
  }

  /* Bands 2 & 4: Story Card Rows */
  .card-row {
    display: grid;
    grid-template-columns: repeat(3, 320px);
    gap: 12px;
    height: 262px;
  }
  .card {
    background: #FFFDF8;
    border: 1.6px solid #16263A;
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 2px 6px rgba(15, 29, 46, 0.13);
  }
  .card-bar {
    height: 25px;
    display: flex;
    align-items: center;
    gap: 7px;
    padding-right: 8px;
    color: #FFFDF8;
  }
  .card-num {
    width: 25px;
    height: 25px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 13.5px;
    color: #FFFFFF;
    border-right: 1px solid rgba(255, 255, 255, 0.35);
    flex-shrink: 0;
  }
  .card-meta {
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 14px;
    letter-spacing: 0.9px;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .scene-frame {
    width: 317px;
    height: 122px;
    overflow: hidden;
    border-bottom: 1.6px solid #16263A;
    background: #0D1E30;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .scene-frame svg {
    width: 100%;
    height: 100%;
    display: block;
  }
  .card-copy {
    flex: 1;
    padding: 8px 10px 7px 10px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 5px;
  }
  .card-headline {
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 23px;
    line-height: 1.02;
    letter-spacing: 0.2px;
    color: #0A1524;
    text-transform: uppercase;
  }
  .card-summary {
    font-family: 'Inter', 'DejaVu Sans', sans-serif;
    font-weight: 600;
    font-size: 14px;
    line-height: 1.26;
    color: #1A2B3E;
  }

  /* Band 3: Unified World Atlas Centerpiece */
  .atlas-frame {
    width: 984px;
    height: 320px;
    border: 2px solid #0F1D2E;
    border-radius: 4px;
    overflow: hidden;
    background: #0C1E30;
    box-shadow: 0 3px 8px rgba(15, 29, 46, 0.22);
  }
  .atlas-frame svg {
    width: 100%;
    height: 100%;
    display: block;
  }

  /* Band 5: Global Wire Footer Strip */
  .footer-wire {
    height: 30px;
    background: #0F1D2E;
    color: #FFFDF8;
    border-radius: 3px;
    display: flex;
    align-items: center;
    padding: 0 10px;
    gap: 9px;
    border: 1.2px solid #C69236;
  }
  .footer-tag {
    background: #C69236;
    color: #0B1624;
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 800;
    font-size: 13px;
    letter-spacing: 0.8px;
    padding: 2px 7px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .footer-text {
    font-family: 'Barlow Condensed', 'DejaVu Sans', sans-serif;
    font-weight: 700;
    font-size: 14.2px;
    letter-spacing: 0.35px;
    color: #F7F2E7;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .footer-sep {
    color: #F4C95D;
    margin: 0 7px;
    font-weight: 800;
  }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="masthead-top">
        <div class="title-block">
          <h1 class="masthead-title">${EDITION.mastheadTitle}</h1>
          <span class="edition-tag">GLOBAL EDITION</span>
        </div>
        <div class="date-plate">
          <div class="date-badge">${EDITION.dateBadge}</div>
        </div>
      </div>
      <div class="masthead-sub">
        <span>${EDITION.subtitle}</span>
        <span>${EDITION.mastheadRightSub}</span>
      </div>
    </header>

    <section class="card-row">
      ${topCards}
    </section>

    <section class="atlas-frame">
      ${renderAtlasSvg(STORIES, EDITION.atlasCaption)}
    </section>

    <section class="card-row">
      ${bottomCards}
    </section>

    <footer class="footer-wire">
      <span class="footer-tag">${EDITION.footerLead}</span>
      <span class="footer-text">${EDITION.footerItems.join('<span class="footer-sep">•</span>')}</span>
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
