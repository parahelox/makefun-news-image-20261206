// Editorial cartographic projection and simplified accurate landmass polygons
// Authored directly for the 980x330 World Dispatch atlas panel.

const MAP_W = 980;
const MAP_H = 330;
const LON_MIN = -168;
const LON_MAX = 180;
const LAT_MAX = 76;
const LAT_MIN = -58;

export function project(lon, lat) {
  const x = 18 + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * (MAP_W - 36);
  const y = 14 + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * (MAP_H - 28);
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function polyPath(coords) {
  return (
    coords
      .map(([lon, lat], idx) => {
        const [x, y] = project(lon, lat);
        return `${idx === 0 ? "M" : "L"}${x},${y}`;
      })
      .join(" ") + " Z"
  );
}

const LANDMASSES = [
  // North & Central America
  [
    [-166, 65], [-162, 70], [-148, 70], [-134, 69], [-122, 69], [-108, 68],
    [-95, 68], [-82, 65], [-78, 62], [-80, 56], [-78, 52], [-66, 60],
    [-55, 52], [-60, 46], [-66, 44], [-70, 42], [-74, 40], [-76, 35],
    [-81, 31], [-80, 25], [-82, 26], [-84, 30], [-90, 29], [-97, 26],
    [-97, 21], [-91, 18], [-87, 21], [-88, 16], [-83, 15], [-83, 10],
    [-78, 8], [-80, 9], [-85, 10], [-92, 15], [-103, 18], [-106, 23],
    [-110, 28], [-114, 31], [-110, 23], [-112, 25], [-117, 32], [-121, 35],
    [-124, 41], [-124, 48], [-130, 54], [-139, 59], [-150, 60], [-161, 55],
    [-166, 60],
  ],
  // Baffin & Arctic Canada
  [[-82, 73], [-68, 70], [-62, 65], [-72, 63], [-78, 68]],
  [[-118, 75], [-98, 76], [-86, 73], [-106, 70], [-120, 72]],
  // Greenland
  [
    [-44, 60], [-52, 64], [-55, 71], [-68, 76], [-42, 76], [-22, 75],
    [-18, 70], [-28, 66], [-38, 62],
  ],
  // Cuba & Hispaniola
  [[-84, 22], [-78, 22], [-74, 20], [-77, 20], [-82, 21]],
  [[-74, 19], [-69, 19], [-69, 18], [-74, 18]],
  // South America
  [
    [-78, 9], [-72, 12], [-62, 10], [-52, 5], [-49, 0], [-42, -3],
    [-35, -6], [-35, -10], [-39, -15], [-41, -22], [-48, -26], [-53, -33],
    [-58, -38], [-64, -42], [-67, -48], [-68, -54], [-73, -53], [-75, -46],
    [-73, -38], [-71, -30], [-71, -18], [-76, -13], [-81, -5], [-79, 2],
  ],
  // Iceland
  [[-24, 65], [-14, 66], [-14, 64], [-22, 63]],
  // Great Britain & Ireland
  [[-5, 50], [1, 51], [1, 53], [-2, 58], [-6, 58], [-5, 54], [-5, 52]],
  [[-10, 52], [-6, 52], [-6, 55], [-9, 55]],
  // Continental Europe & Scandinavia
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [6, 53], [8, 56],
    [11, 57], [10, 54], [14, 54], [20, 55], [24, 57], [24, 60], [21, 61],
    [21, 64], [25, 65], [29, 70], [20, 70], [12, 66], [5, 61], [6, 58],
    [11, 59], [16, 56], [19, 60], [28, 60], [32, 65], [40, 68], [58, 69],
    [60, 58], [50, 47], [40, 46], [37, 45], [32, 46], [28, 42], [26, 40],
    [23, 37], [20, 39], [16, 44], [14, 45], [16, 40], [18, 40], [14, 38],
    [12, 42], [9, 44], [4, 43], [1, 41], [-5, 36],
  ],
  // Italy Sicily & Sardinia
  [[12, 38], [15, 38], [15, 37], [12, 37]],
  // Africa
  [
    [-6, 36], [3, 37], [11, 37], [11, 33], [20, 32], [25, 31], [32, 31],
    [35, 26], [39, 19], [43, 12], [51, 11], [48, 4], [41, -2], [39, -10],
    [40, -16], [35, -21], [32, -26], [28, -33], [20, -35], [18, -33],
    [15, -26], [12, -17], [13, -10], [11, -4], [9, 4], [2, 6], [-4, 5],
    [-8, 5], [-13, 9], [-17, 15], [-16, 21], [-12, 28], [-9, 32],
  ],
  // Madagascar
  [[44, -25], [47, -25], [50, -15], [49, -12], [46, -16], [44, -21]],
  // Asia & Middle East
  [
    [27, 40], [36, 42], [41, 41], [48, 41], [52, 47], [60, 58], [60, 69],
    [72, 72], [86, 74], [104, 75], [122, 73], [142, 72], [162, 70], [176, 66],
    [172, 60], [162, 57], [156, 51], [142, 54], [136, 46], [131, 42],
    [129, 36], [126, 35], [126, 39], [122, 40], [118, 39], [122, 36],
    [121, 31], [120, 25], [114, 22], [108, 21], [109, 14], [105, 9],
    [101, 13], [100, 7], [104, 2], [100, 4], [98, 14], [94, 17], [89, 22],
    [85, 20], [80, 14], [77, 8], [73, 16], [69, 23], [66, 25], [57, 26],
    [51, 30], [49, 29], [52, 24], [56, 26], [59, 22], [54, 17], [44, 13],
    [40, 18], [36, 27], [34, 31], [35, 36], [30, 36],
  ],
  // Sri Lanka
  [[80, 9], [82, 8], [81, 6], [79, 7]],
  // Taiwan
  [[120.5, 25], [122, 24], [121, 22], [120, 23]],
  // Japan (Honshu/Hokkaido/Kyushu)
  [[141, 45], [145, 44], [144, 42], [140, 42]],
  [[141, 41], [141, 36], [136, 34], [131, 34], [130, 31], [132, 33], [137, 36], [140, 39]],
  // Philippines
  [[120, 18], [122, 16], [124, 12], [126, 7], [123, 7], [121, 13]],
  // Sumatra, Java, Borneo, Sulawesi
  [[95, 5], [99, 2], [105, -5], [104, -6], [98, 0]],
  [[106, -6], [114, -7], [114, -8], [106, -7]],
  [[109, 2], [116, 6], [118, 2], [115, -3], [110, -3]],
  [[119, 1], [122, 1], [122, -4], [119, -4]],
  // New Guinea
  [[132, -1], [141, -3], [149, -9], [147, -10], [139, -8], [134, -4]],
  // Australia
  [
    [114, -22], [122, -17], [130, -12], [136, -12], [137, -16], [141, -17],
    [142, -11], [146, -18], [153, -27], [153, -32], [150, -37], [145, -38],
    [140, -37], [136, -35], [131, -32], [122, -34], [115, -34], [114, -28],
  ],
  // Tasmania
  [[145, -41], [148, -41], [147, -43], [145, -43]],
  // New Zealand
  [[173, -35], [178, -38], [175, -41], [173, -39]],
  [[171, -41], [174, -42], [169, -46], [166, -46]],
];

export function renderAtlasSvg(stories, caption) {
  const graticuleLines = [];
  for (let lon = -150; lon <= 150; lon += 30) {
    const [x1, y1] = project(lon, LAT_MAX);
    const [x2, y2] = project(lon, LAT_MIN);
    graticuleLines.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#3B6482" stroke-opacity="0.24" stroke-width="0.7" />`,
    );
  }
  for (let lat = -30; lat <= 60; lat += 30) {
    const [x1, y1] = project(LON_MIN, lat);
    const [x2, y2] = project(LON_MAX, lat);
    const isEquator = lat === 0;
    graticuleLines.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${isEquator ? "#C69236" : "#3B6482"}" stroke-opacity="${isEquator ? "0.38" : "0.24"}" stroke-width="${isEquator ? "1.0" : "0.7"}" ${isEquator ? 'stroke-dasharray="4 4"' : ""} />`,
    );
  }

  const landPaths = LANDMASSES.map(
    (poly) =>
      `<path d="${polyPath(poly)}" fill="url(#landGrad)" stroke="#7F7356" stroke-width="0.9" stroke-linejoin="round" />`,
  ).join("\n");

  // Special thematic map overlays tied strictly to Dec 6 stories:
  // 1) New York -> Tokyo / Singapore 23/5 overnight trading bridge arc
  const [nycX, nycY] = project(-74.0, 40.7);
  const [tokX, tokY] = project(139.7, 35.7);
  const [sgX, sgY] = project(103.8, 1.3);
  const [ausX, ausY] = project(145.5, -34.2);

  const tradeArcs = `
    <path d="M ${nycX} ${nycY} Q 545 14 ${tokX} ${tokY}" fill="none" stroke="#F4C95D" stroke-width="1.6" stroke-dasharray="5 4" stroke-opacity="0.82" />
    <path d="M ${tokX} ${tokY} Q 828 148 ${sgX} ${sgY}" fill="none" stroke="#F4C95D" stroke-width="1.3" stroke-dasharray="3 3" stroke-opacity="0.72" />
    <circle cx="${tokX}" cy="${tokY}" r="3.4" fill="#F4C95D" stroke="#0F1D2E" stroke-width="1" />
    <rect x="${tokX + 5}" y="${tokY - 7}" width="38" height="14" rx="2" fill="#091726" fill-opacity="0.88" />
    <text x="${tokX + 24}" y="${tokY + 3.2}" fill="#F4C95D" font-size="9.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.5">TOKYO</text>
    <circle cx="${sgX}" cy="${sgY}" r="3.1" fill="#F4C95D" stroke="#0F1D2E" stroke-width="1" />
    <rect x="${sgX + 5}" y="${sgY - 7}" width="54" height="14" rx="2" fill="#091726" fill-opacity="0.9" />
    <text x="${sgX + 32}" y="${sgY + 3.2}" fill="#F4C95D" font-size="9" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.4">SINGAPORE</text>
    <rect x="524" y="42" width="118" height="16" rx="2.5" fill="#091726" fill-opacity="0.9" stroke="#F4C95D" stroke-width="0.8" />
    <text x="583" y="53" fill="#F4C95D" font-size="8.9" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.6">23/5 OVERNIGHT BRIDGE</text>
  `;

  // 2) SE Australia heat-dome thermal aura (Story 5)
  const heatAura = `
    <circle cx="${ausX}" cy="${ausY}" r="42" fill="url(#heatDomeGrad)" />
    <circle cx="${ausX}" cy="${ausY}" r="24" fill="none" stroke="#FF7B3B" stroke-width="1" stroke-dasharray="3 2" stroke-opacity="0.7" />
  `;

  // Render leader lines, callout pills, and cleanly separated numbered pins
  const callouts = stories
    .map((s) => {
      const [rawX, rawY] = project(s.lon, s.lat);
      const px = Number((rawX + (s.pinOffsetX || 0)).toFixed(1));
      const py = Number((rawY + (s.pinOffsetY || 0)).toFixed(1));
      const boxW = 156;
      const boxH = 40;
      const anchorX = s.labelX + boxW < px ? s.labelX + boxW : s.labelX > px ? s.labelX : s.labelX + boxW / 2;
      const anchorY = s.labelY + boxH < py ? s.labelY + boxH : s.labelY > py ? s.labelY : s.labelY + boxH / 2;
      const midX = ((px + anchorX) / 2).toFixed(1);
      const midY = (anchorY).toFixed(1);
      const offsetTick =
        s.pinOffsetX || s.pinOffsetY
          ? `<line x1="${rawX}" y1="${rawY}" x2="${px}" y2="${py}" stroke="#FFFDF8" stroke-width="1.1" /><circle cx="${rawX}" cy="${rawY}" r="2.2" fill="#FFFDF8" />`
          : "";

      return `
        <g>
          <polyline points="${px},${py} ${midX},${midY} ${anchorX},${anchorY}" fill="none" stroke="#F6F1E5" stroke-width="1.35" stroke-opacity="0.86" />
          ${offsetTick}
          <circle cx="${px}" cy="${py}" r="11.5" fill="${s.accent}" fill-opacity="0.28" />
          <circle cx="${px}" cy="${py}" r="7.6" fill="${s.accent}" stroke="#FFFDF8" stroke-width="1.6" />
          <text x="${px}" y="${py + 3.4}" fill="#FFFFFF" font-size="9.6" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">${s.id}</text>
          <g transform="translate(${s.labelX}, ${s.labelY})">
            <rect x="0" y="0" width="${boxW}" height="${boxH}" rx="4" fill="#0A1726" fill-opacity="0.94" stroke="${s.accent}" stroke-width="1.6" />
            <rect x="0" y="0" width="23" height="${boxH}" rx="3" fill="${s.accent}" />
            <text x="11.5" y="25" fill="#FFFFFF" font-size="13.5" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">${s.id}</text>
            <text x="30" y="16.5" fill="#FFFDF8" font-size="12" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.5">${s.mapLabel}</text>
            <text x="30" y="32" fill="#DCE6F0" font-size="10.4" font-weight="600" font-family="'Inter','DejaVu Sans',sans-serif">${s.mapSub}</text>
          </g>
        </g>
      `;
    })
    .join("\n");

  // Compass rose in bottom-left ocean
  const compass = `
    <g transform="translate(54, 274)" opacity="0.68">
      <circle cx="0" cy="0" r="18" fill="none" stroke="#C69236" stroke-width="0.9" />
      <circle cx="0" cy="0" r="14" fill="none" stroke="#C69236" stroke-width="0.5" stroke-dasharray="2 2" />
      <polygon points="0,-16 3.5,-3 0,-6 -3.5,-3" fill="#F4C95D" />
      <polygon points="0,16 3.5,3 0,6 -3.5,3" fill="#89A6BC" />
      <polygon points="16,0 3,3.5 6,0 3,-3.5" fill="#89A6BC" />
      <polygon points="-16,0 -3,3.5 -6,0 -3,-3.5" fill="#89A6BC" />
      <text x="0" y="-20" fill="#F4C95D" font-size="8.5" font-weight="800" text-anchor="middle" font-family="'Inter','DejaVu Sans',sans-serif">N</text>
    </g>
  `;

  return `
    <svg viewBox="0 0 ${MAP_W} ${MAP_H}" width="${MAP_W}" height="${MAP_H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="World News Atlas for Sunday 6 December 2026">
      <defs>
        <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#17344D" />
          <stop offset="55%" stop-color="#10263A" />
          <stop offset="100%" stop-color="#0A1A29" />
        </linearGradient>
        <radialGradient id="oceanGlow" cx="52%" cy="44%" r="60%">
          <stop offset="0%" stop-color="#245173" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#091522" stop-opacity="0.25" />
        </radialGradient>
        <linearGradient id="landGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E2D7B9" />
          <stop offset="100%" stop-color="#CBBCA0" />
        </linearGradient>
        <radialGradient id="heatDomeGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FF4D1A" stop-opacity="0.58" />
          <stop offset="55%" stop-color="#F7931E" stop-opacity="0.26" />
          <stop offset="100%" stop-color="#F7931E" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="${MAP_W}" height="${MAP_H}" fill="url(#oceanGrad)" />
      <rect x="0" y="0" width="${MAP_W}" height="${MAP_H}" fill="url(#oceanGlow)" />
      ${graticuleLines.join("\n")}
      ${landPaths}
      ${heatAura}
      ${tradeArcs}
      ${compass}
      ${callouts}
      <g transform="translate(88, 296)">
        <rect x="0" y="0" width="326" height="22" rx="3" fill="#091624" fill-opacity="0.88" stroke="#C69236" stroke-width="0.9" />
        <text x="10" y="14.5" fill="#F4E9CE" font-size="10.2" font-weight="700" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="1.1">${caption}</text>
      </g>
    </svg>
  `;
}
