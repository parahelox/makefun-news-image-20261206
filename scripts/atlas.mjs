// Proper-proportion cartographic world map (322x168) for Edition 8.
// Separates closely clustered Mideast/South Asia/Europe pins cleanly with zero overlap.

const MAP_W = 322;
const MAP_H = 168;
const LON_MIN = -168;
const LON_MAX = 180;
const LAT_MAX = 75;
const LAT_MIN = -55;

function project(lon, lat) {
  const x = 6 + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * (MAP_W - 12);
  const y = 6 + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * (MAP_H - 12);
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function polyPath(coords) {
  return (
    coords
      .map(([lon, lat], i) => {
        const [x, y] = project(lon, lat);
        return `${i === 0 ? "M" : "L"}${x},${y}`;
      })
      .join(" ") + " Z"
  );
}

const LANDMASSES = [
  [
    [-166, 65], [-152, 71], [-126, 70], [-95, 69], [-80, 63], [-66, 60], [-55, 52],
    [-64, 44], [-71, 41], [-76, 35], [-81, 25], [-83, 29], [-90, 29], [-97, 26],
    [-91, 18], [-84, 11], [-78, 8], [-85, 10], [-93, 15], [-105, 20], [-110, 25],
    [-117, 32], [-124, 42], [-125, 49], [-138, 59], [-154, 59], [-166, 60],
  ],
  [[-52, 61], [-66, 73], [-24, 74], [-20, 68], [-40, 60]],
  [[-84, 22], [-75, 20], [-76, 22], [-83, 23]],
  [
    [-78, 9], [-62, 10], [-50, 1], [-35, -6], [-39, -15], [-43, -23], [-53, -34],
    [-66, -44], [-68, -54], [-74, -49], [-72, -32], [-71, -18], [-81, -5],
  ],
  [[-6, 50], [1, 51], [0, 58], [-5, 58]],
  [[-10, 52], [-6, 52], [-6, 55], [-10, 54]],
  [
    [-9, 37], [-9, 43], [-2, 44], [-4, 48], [4, 52], [9, 55], [12, 56],
    [10, 59], [5, 61], [15, 68], [28, 70], [32, 65], [22, 60], [27, 60],
    [42, 67], [60, 68], [60, 50], [45, 45], [38, 46], [28, 41], [23, 38],
    [19, 40], [15, 44], [14, 38], [9, 44], [3, 42], [-5, 36],
  ],
  [
    [-6, 36], [10, 37], [12, 33], [25, 32], [33, 31], [38, 22], [43, 12],
    [51, 11], [41, -2], [40, -15], [35, -24], [28, -33], [19, -34], [15, -26],
    [12, -16], [9, 4], [2, 6], [-8, 5], [-16, 12], [-17, 15], [-15, 24], [-10, 31],
  ],
  [[44, -25], [49, -13], [50, -16], [47, -25]],
  [
    [27, 40], [36, 42], [48, 41], [54, 45], [60, 50], [60, 68], [85, 73],
    [115, 73], [152, 70], [176, 65], [162, 58], [156, 51], [141, 52], [135, 44],
    [129, 35], [124, 39], [121, 31], [120, 24], [108, 20], [109, 12], [104, 2],
    [99, 7], [96, 16], [88, 22], [80, 14], [77, 8], [72, 21], [66, 25],
    [56, 26], [51, 26], [59, 22], [52, 16], [44, 13], [36, 28], [35, 36], [27, 37],
  ],
  [[130, 32], [136, 34], [141, 38], [145, 43], [141, 44], [137, 37], [131, 34]],
  [[120, 18], [123, 14], [126, 7], [122, 8], [120, 14]],
  [[96, 5], [105, -5], [114, -8], [115, -6], [104, -3], [98, 2]],
  [[109, 1], [117, 6], [118, -2], [111, -3]],
  [[132, -2], [141, -3], [150, -10], [141, -8], [134, -4]],
  [[114, -22], [123, -16], [131, -12], [137, -15], [143, -11], [153, -27], [150, -37], [140, -38], [131, -32], [115, -34]],
  [[172, -35], [178, -38], [170, -46], [167, -44]],
];

// Non-overlapping pin offsets [dx, dy] for Edition 8 story IDs 1..13
const PIN_OFFSET = {
  1: [4, -14],    // Hormuz -> N into Iran
  2: [18, -5],    // Reko Diq Pakistan -> E into Pakistan/India
  3: [-5, 0],     // San Francisco / Global Crypto
  4: [-5, 2],     // The Gambia
  5: [7, -4],     // Wall Street NY
  6: [-9, -11],   // Israel -> NW into Med
  7: [-15, 3],    // Gaza -> W into Egypt/Med
  8: [16, 11],    // Abu Dhabi -> SE Arabian Sea
  9: [-5, -5],    // Geneva
  10: [0, 0],     // Australia
  11: [-6, 16],   // Doha -> S into Arabia
  12: [0, 4],     // DR Congo
  13: [-6, 6],    // US South
};

export function renderCartographicMapSvg(heroes, features, wires) {
  const landSvg = LANDMASSES.map(
    (poly) =>
      `<path d="${polyPath(poly)}" fill="#CFC6B4" stroke="#9A917E" stroke-width="0.6" stroke-linejoin="round" />`,
  ).join("\n");

  const eqY = project(0, 0)[1];
  const n30Y = project(0, 30)[1];
  const s30Y = project(0, -30)[1];

  const wireDots = wires
    .filter((w) => w.lon !== null && w.lat !== null)
    .map((w) => {
      const [x, y] = project(w.lon, w.lat);
      return `<circle cx="${x}" cy="${y}" r="2.5" fill="#5D6B7A" stroke="#FFFFFF" stroke-width="0.65" />`;
    })
    .join("\n");

  const featPins = features
    .map((s) => {
      const [rx, ry] = project(s.lon, s.lat);
      const [dx, dy] = PIN_OFFSET[s.id] || [0, 0];
      const px = Number((rx + dx).toFixed(1));
      const py = Number((ry + dy).toFixed(1));
      const lead =
        dx || dy
          ? `<line x1="${rx}" y1="${ry}" x2="${px}" y2="${py}" stroke="#1E354D" stroke-width="0.75" />`
          : "";
      return `
        <g>
          ${lead}
          <circle cx="${px}" cy="${py}" r="6.2" fill="#132A46" stroke="#FFFFFF" stroke-width="1.15" />
          <text x="${px}" y="${py + 2.4}" fill="#FFFFFF" font-size="7.2" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">${s.id}</text>
        </g>
      `;
    })
    .join("\n");

  const heroPins = heroes
    .map((s) => {
      const [rx, ry] = project(s.lon, s.lat);
      const [dx, dy] = PIN_OFFSET[s.id] || [0, 0];
      const px = Number((rx + dx).toFixed(1));
      const py = Number((ry + dy).toFixed(1));
      const lead =
        dx || dy
          ? `<line x1="${rx}" y1="${ry}" x2="${px}" y2="${py}" stroke="#8B1519" stroke-width="0.9" />`
          : "";
      return `
        <g>
          ${lead}
          <circle cx="${px}" cy="${py}" r="7.4" fill="#B82126" stroke="#FFFFFF" stroke-width="1.3" />
          <text x="${px}" y="${py + 2.8}" fill="#FFFFFF" font-size="8.5" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">${s.id}</text>
        </g>
      `;
    })
    .join("\n");

  return `
    <svg viewBox="0 0 ${MAP_W} ${MAP_H}" width="${MAP_W}" height="${MAP_H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${MAP_W}" height="${MAP_H}" fill="#DFEAF3" />
      <line x1="0" y1="${n30Y}" x2="${MAP_W}" y2="${n30Y}" stroke="#C4D4E2" stroke-width="0.5" stroke-dasharray="2 3" />
      <line x1="0" y1="${eqY}" x2="${MAP_W}" y2="${eqY}" stroke="#B3C6D6" stroke-width="0.65" stroke-dasharray="3 3" />
      <line x1="0" y1="${s30Y}" x2="${MAP_W}" y2="${s30Y}" stroke="#C4D4E2" stroke-width="0.5" stroke-dasharray="2 3" />
      ${landSvg}
      ${wireDots}
      ${featPins}
      ${heroPins}
    </svg>
  `;
}
