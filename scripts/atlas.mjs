// Compact high-craft cartographic world map (314x196) showing pins 1-11 plus Latin America (#22)
// and South China Sea (#12) for instant global visual orientation.

const MAP_W = 314;
const MAP_H = 148;
const LON_MIN = -168;
const LON_MAX = 180;
const LAT_MAX = 76;
const LAT_MIN = -56;

function project(lon, lat) {
  const x = 6 + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * (MAP_W - 12);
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
  [[-82, 73], [-68, 70], [-62, 65], [-72, 63], [-78, 68]],
  [[-44, 60], [-52, 64], [-55, 71], [-68, 76], [-42, 76], [-22, 75], [-18, 70], [-28, 66], [-38, 62]],
  [
    [-78, 9], [-72, 12], [-62, 10], [-52, 5], [-49, 0], [-42, -3],
    [-35, -6], [-35, -10], [-39, -15], [-41, -22], [-48, -26], [-53, -33],
    [-58, -38], [-64, -42], [-67, -48], [-68, -54], [-73, -53], [-75, -46],
    [-73, -38], [-71, -30], [-71, -18], [-76, -13], [-81, -5], [-79, 2],
  ],
  [[-5, 50], [1, 51], [1, 53], [-2, 58], [-6, 58], [-5, 54]],
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [6, 53], [8, 56],
    [11, 57], [10, 54], [14, 54], [20, 55], [24, 57], [24, 60], [21, 61],
    [21, 64], [25, 65], [29, 70], [20, 70], [12, 66], [5, 61], [6, 58],
    [11, 59], [16, 56], [19, 60], [28, 60], [32, 65], [40, 68], [58, 69],
    [60, 58], [50, 47], [40, 46], [37, 45], [32, 46], [28, 42], [26, 40],
    [23, 37], [20, 39], [16, 44], [14, 45], [16, 40], [18, 40], [14, 38],
    [12, 42], [9, 44], [4, 43], [1, 41], [-5, 36],
  ],
  [
    [-6, 36], [3, 37], [11, 37], [11, 33], [20, 32], [25, 31], [32, 31],
    [35, 26], [39, 19], [43, 12], [51, 11], [48, 4], [41, -2], [39, -10],
    [40, -16], [35, -21], [32, -26], [28, -33], [20, -35], [18, -33],
    [15, -26], [12, -17], [13, -10], [11, -4], [9, 4], [2, 6], [-4, 5],
    [-8, 5], [-13, 9], [-17, 15], [-16, 21], [-12, 28], [-9, 32],
  ],
  [[44, -25], [47, -25], [50, -15], [49, -12], [46, -16], [44, -21]],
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
  [[141, 45], [145, 44], [144, 42], [140, 42]],
  [[141, 41], [141, 36], [136, 34], [131, 34], [130, 31], [132, 33], [137, 36], [140, 39]],
  [[120, 18], [122, 16], [124, 12], [126, 7], [123, 7], [121, 13]],
  [[95, 5], [99, 2], [105, -5], [104, -6], [98, 0]],
  [[109, 2], [116, 6], [118, 2], [115, -3], [110, -3]],
  [[132, -1], [141, -3], [149, -9], [147, -10], [139, -8], [134, -4]],
  [
    [114, -22], [122, -17], [130, -12], [136, -12], [137, -16], [141, -17],
    [142, -11], [146, -18], [153, -27], [153, -32], [150, -37], [145, -38],
    [140, -37], [136, -35], [131, -32], [122, -34], [115, -34], [114, -28],
  ],
  [[173, -35], [178, -38], [175, -41], [173, -39]],
  [[171, -41], [174, -42], [169, -46], [166, -46]],
];

// Explicit pixel offsets where Gulf/Europe pins sit close together so every circle is crisp & separate
const PIN_OFFSETS = {
  1: [6, -5],
  10: [-6, 5],
  6: [-6, -5],
  9: [5, 5],
  2: [-10, -4],
  4: [-8, 8],
  5: [4, -10],
  8: [12, 7],
};

export function renderCompactAtlasSvg(stories) {
  const graticule = [];
  for (let lon = -120; lon <= 120; lon += 60) {
    const [x1, y1] = project(lon, LAT_MAX);
    const [x2, y2] = project(lon, LAT_MIN);
    graticule.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#4E7A9B" stroke-opacity="0.22" stroke-width="0.6" />`);
  }
  for (let lat = -30; lat <= 60; lat += 30) {
    const [x1, y1] = project(LON_MIN, lat);
    const [x2, y2] = project(LON_MAX, lat);
    graticule.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${lat === 0 ? "#C69236" : "#4E7A9B"}" stroke-opacity="${lat === 0 ? "0.35" : "0.22"}" stroke-width="0.6" />`);
  }

  const land = LANDMASSES.map(
    (poly) => `<path d="${polyPath(poly)}" fill="#DED4B8" stroke="#7A6E53" stroke-width="0.65" stroke-linejoin="round" />`,
  ).join("\n");

  const [nycX, nycY] = project(-74.0, 40.7);
  const [tokX, tokY] = project(139.7, 35.7);
  const [ausX, ausY] = project(145.5, -34.2);

  // Also add small brass secondary markers for South China Sea (#12) & Ecuador/El Nino (#22)
  const [scsX, scsY] = project(118.2, 18.8);
  const [ecuX, ecuY] = project(-78.5, -1.5);
  const [drcX, drcY] = project(29.0, 1.0);

  const pins = stories
    .map((s) => {
      const [rx, ry] = project(s.lon, s.lat);
      const [dx, dy] = PIN_OFFSETS[s.id] || [0, 0];
      const px = Number((rx + dx).toFixed(1));
      const py = Number((ry + dy).toFixed(1));
      const isLead = s.id <= 3;
      const r = isLead ? 7.2 : 6.0;
      const fill = isLead ? "#B81F26" : s.accent;
      return `
        <g>
          ${dx || dy ? `<line x1="${rx}" y1="${ry}" x2="${px}" y2="${py}" stroke="#FFFDF8" stroke-width="0.8" />` : ""}
          <circle cx="${px}" cy="${py}" r="${r}" fill="${fill}" stroke="#FFFDF8" stroke-width="1.2" />
          <text x="${px}" y="${py + 2.7}" fill="#FFFFFF" font-size="${isLead ? "8.2" : "7.4"}" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">${s.id}</text>
        </g>
      `;
    })
    .join("\n");

  return `
    <svg viewBox="0 0 ${MAP_W} ${MAP_H}" width="${MAP_W}" height="${MAP_H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mOcean" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#173550" />
          <stop offset="100%" stop-color="#0B1C2E" />
        </linearGradient>
        <radialGradient id="mHeat" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FF4A18" stop-opacity="0.6" />
          <stop offset="100%" stop-color="#FF9B26" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="${MAP_W}" height="${MAP_H}" fill="url(#mOcean)" />
      ${graticule.join("\n")}
      ${land}
      <circle cx="${ausX}" cy="${ausY}" r="18" fill="url(#mHeat)" />
      <path d="M ${nycX} ${nycY} Q 175 10 ${tokX} ${tokY}" fill="none" stroke="#F4C95D" stroke-width="1.1" stroke-dasharray="3 2.5" stroke-opacity="0.78" />
      <!-- Secondary wire dots for #12 South China Sea, #22 Latin America, #24 DR Congo -->
      <circle cx="${scsX}" cy="${scsY}" r="4.6" fill="#0F1D2E" stroke="#F4C95D" stroke-width="1.1" />
      <text x="${scsX}" y="${scsY + 2.1}" fill="#F4C95D" font-size="5.6" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">12</text>
      <circle cx="${ecuX}" cy="${ecuY}" r="4.6" fill="#0F1D2E" stroke="#F4C95D" stroke-width="1.1" />
      <text x="${ecuX}" y="${ecuY + 2.1}" fill="#F4C95D" font-size="5.6" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">22</text>
      <circle cx="${drcX}" cy="${drcY}" r="4.6" fill="#0F1D2E" stroke="#F4C95D" stroke-width="1.1" />
      <text x="${drcX}" y="${drcY + 2.1}" fill="#F4C95D" font-size="5.6" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">24</text>
      ${pins}
    </svg>
  `;
}
