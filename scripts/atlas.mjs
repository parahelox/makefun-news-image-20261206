// Bright daylight-palette panoramic map strip (992x78) for "The Sunday Dispatch — 6 December 2026".

const MAP_W = 992;
const MAP_H = 78;
const LON_MIN = -168;
const LON_MAX = 180;
const LAT_MAX = 72;
const LAT_MIN = -52;

function project(lon, lat) {
  const x = 18 + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * (MAP_W - 36);
  const y = 6 + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * (MAP_H - 12);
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
  [
    [-166, 65], [-148, 70], [-122, 69], [-95, 68], [-80, 62], [-66, 60], [-55, 52],
    [-66, 44], [-74, 40], [-81, 31], [-80, 25], [-90, 29], [-97, 26], [-91, 18],
    [-83, 10], [-78, 8], [-92, 15], [-106, 23], [-117, 32], [-124, 48], [-150, 60], [-166, 60],
  ],
  [[-50, 62], [-64, 72], [-26, 72], [-22, 66], [-40, 60]],
  [
    [-78, 9], [-62, 10], [-49, 0], [-35, -6], [-41, -22], [-53, -33], [-68, -52],
    [-74, -48], [-71, -18], [-81, -5],
  ],
  [[-6, 51], [1, 52], [-2, 58], [-6, 58]],
  [
    [-9, 37], [-9, 43], [-4, 48], [6, 53], [11, 57], [20, 56], [28, 68], [14, 66],
    [5, 60], [28, 60], [45, 68], [60, 68], [60, 52], [45, 46], [28, 42], [20, 39],
    [14, 44], [14, 38], [6, 43], [-5, 36],
  ],
  [
    [-6, 36], [11, 37], [25, 31], [33, 31], [39, 19], [51, 11], [41, -2], [39, -16],
    [28, -33], [18, -33], [12, -17], [9, 4], [-8, 5], [-17, 15], [-12, 28],
  ],
  [[44, -24], [49, -14], [46, -15], [44, -21]],
  [
    [27, 40], [48, 41], [60, 52], [60, 68], [104, 72], [156, 68], [174, 62], [156, 51],
    [136, 46], [126, 35], [120, 25], [108, 21], [104, 2], [94, 17], [80, 14], [77, 8],
    [66, 25], [52, 24], [59, 22], [44, 13], [35, 29], [30, 36],
  ],
  [[140, 44], [144, 42], [139, 36], [131, 33], [137, 37]],
  [[120, 18], [125, 9], [122, 8], [120, 14]],
  [[96, 4], [104, -6], [114, -7], [118, 2], [109, 2]],
  [[114, -22], [130, -12], [142, -12], [153, -27], [149, -37], [136, -35], [115, -34]],
  [[172, -36], [177, -39], [169, -46], [167, -44]],
];

const PIN_NUDGE = {
  1: [7, -4],
  10: [-7, 5],
  4: [-9, -3],
  11: [-7, 7],
  3: [5, -7],
  8: [9, 7],
  5: [7, -2],
  6: [4, -4],
  9: [-5, 5],
};

export function renderLightAtlasSvg(allPinned) {
  const land = LANDMASSES.map(
    (poly) => `<path d="${polyPath(poly)}" fill="#C4CBBF" stroke="#9AA596" stroke-width="0.7" stroke-linejoin="round" />`,
  ).join("\n");

  const [nycX, nycY] = project(-74.0, 40.7);
  const [tokX, tokY] = project(139.7, 35.7);

  // Secondary pins for South China Sea (#12), Ecuador (#19), DR Congo (#21)
  const extra = [
    { id: 12, lon: 118.2, lat: 18.8 },
    { id: 19, lon: -78.5, lat: -1.5 },
    { id: 21, lon: 29.0, lat: 0.5 },
  ]
    .map((p) => {
      const [px, py] = project(p.lon, p.lat);
      return `<circle cx="${px}" cy="${py}" r="5.5" fill="#132A42" stroke="#FFFDF8" stroke-width="1" /><text x="${px}" y="${py + 2.4}" fill="#F4C95D" font-size="6.8" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">${p.id}</text>`;
    })
    .join("\n");

  const pins = allPinned
    .map((s) => {
      const [rx, ry] = project(s.lon, s.lat);
      const [dx, dy] = PIN_NUDGE[s.id] || [0, 0];
      const px = Number((rx + dx).toFixed(1));
      const py = Number((ry + dy).toFixed(1));
      const r = s.id <= 3 ? 7.8 : 6.4;
      const fill = s.id <= 3 ? "#B81F26" : s.accent;
      return `
        <g>
          ${dx || dy ? `<line x1="${rx}" y1="${ry}" x2="${px}" y2="${py}" stroke="#1E354D" stroke-width="0.8" />` : ""}
          <circle cx="${px}" cy="${py}" r="${r}" fill="${fill}" stroke="#FFFFFF" stroke-width="1.3" />
          <text x="${px}" y="${py + 2.9}" fill="#FFFFFF" font-size="${s.id <= 3 ? "9" : "7.6"}" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">${s.id}</text>
        </g>
      `;
    })
    .join("\n");

  return `
    <svg viewBox="0 0 ${MAP_W} ${MAP_H}" width="${MAP_W}" height="${MAP_H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${MAP_W}" height="${MAP_H}" fill="#E6EFF6" />
      <line x1="0" y1="${project(0, 0)[1]}" x2="${MAP_W}" y2="${project(0, 0)[1]}" stroke="#B5C6D4" stroke-width="0.7" stroke-dasharray="3 3" />
      ${land}
      <path d="M ${nycX} ${nycY} Q 548 2 ${tokX} ${tokY}" fill="none" stroke="#C48E2B" stroke-width="1.2" stroke-dasharray="4 3" />
      ${extra}
      ${pins}
      <text x="10" y="13" fill="#132A42" font-size="9.6" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.8">WHERE SUNDAY HAPPENED — PINS ARE STORY NUMBERS</text>
      <text x="${MAP_W - 10}" y="13" fill="#132A42" font-size="9.6" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="end" letter-spacing="0.7">ALL 6 INHABITED CONTINENTS · 25 STORIES</text>
    </svg>
  `;
}
