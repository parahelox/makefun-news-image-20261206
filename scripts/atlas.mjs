// Panoramic Top Cartographic Atlas (992x204) for "The World in One Day — Sunday, 6 December 2026".

const MAP_W = 992;
const MAP_H = 166;
const LON_MIN = -168;
const LON_MAX = 180;
const LAT_MAX = 74;
const LAT_MIN = -54;

export function project(lon, lat) {
  const x = 18 + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * (MAP_W - 36);
  const y = 6 + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * (MAP_H - 24);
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
  [[-44, 60], [-52, 64], [-55, 71], [-68, 74], [-42, 74], [-22, 73], [-18, 70], [-28, 66], [-38, 62]],
  [
    [-78, 9], [-72, 12], [-62, 10], [-52, 5], [-49, 0], [-42, -3],
    [-35, -6], [-35, -10], [-39, -15], [-41, -22], [-48, -26], [-53, -33],
    [-58, -38], [-64, -42], [-67, -48], [-68, -53], [-73, -52], [-75, -46],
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
    [72, 72], [86, 73], [104, 74], [122, 72], [142, 71], [162, 69], [176, 65],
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

export function renderTopAtlasSvg(leads, wireSpots, summaryText) {
  const graticule = [];
  for (let lon = -150; lon <= 150; lon += 30) {
    const [x1, y1] = project(lon, LAT_MAX);
    const [x2, y2] = project(lon, LAT_MIN);
    graticule.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#3B6E8C" stroke-opacity="0.22" stroke-width="0.7" />`);
  }
  for (let lat = -30; lat <= 60; lat += 30) {
    const [x1, y1] = project(LON_MIN, lat);
    const [x2, y2] = project(LON_MAX, lat);
    const eq = lat === 0;
    graticule.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${eq ? "#C69236" : "#3B6E8C"}" stroke-opacity="${eq ? "0.34" : "0.22"}" stroke-width="${eq ? "0.9" : "0.7"}" ${eq ? 'stroke-dasharray="4 4"' : ""} />`);
  }

  const land = LANDMASSES.map(
    (poly) => `<path d="${polyPath(poly)}" fill="url(#topLand)" stroke="#8B7E60" stroke-width="0.8" stroke-linejoin="round" />`,
  ).join("\n");

  const [nycX, nycY] = project(-74.0, 40.7);
  const [tokX, tokY] = project(139.7, 35.7);
  const [ausX, ausY] = project(145.5, -34.2);

  const wireMarkers = wireSpots
    .map((w) => {
      const [wx, wy] = project(w.lon, w.lat);
      return `
        <circle cx="${wx}" cy="${wy}" r="2.6" fill="#F4C95D" stroke="#081828" stroke-width="0.9" />
        <text x="${wx + w.dx}" y="${wy + w.dy}" fill="#FFF3C8" font-size="8.4" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.4" stroke="#081828" stroke-width="2.2" paint-order="stroke">${w.label}</text>
      `;
    })
    .join("\n");

  const leadMarkers = leads
    .map((s) => {
      const [px, py] = project(s.lon, s.lat);
      const boxW = 122;
      const boxH = 21;
      const anchorX = s.tagX + boxW < px ? s.tagX + boxW : s.tagX > px ? s.tagX : s.tagX + boxW / 2;
      const anchorY = s.tagY + boxH < py ? s.tagY + boxH : s.tagY > py ? s.tagY : s.tagY + boxH / 2;
      return `
        <g>
          <line x1="${px}" y1="${py}" x2="${anchorX}" y2="${anchorY}" stroke="#FFFDF8" stroke-width="1.25" stroke-opacity="0.86" />
          <circle cx="${px}" cy="${py}" r="11" fill="${s.accent}" fill-opacity="0.3" />
          <circle cx="${px}" cy="${py}" r="7.4" fill="${s.accent}" stroke="#FFFDF8" stroke-width="1.5" />
          <text x="${px}" y="${py + 3.4}" fill="#FFFFFF" font-size="9.6" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">${s.id}</text>
          <g transform="translate(${s.tagX}, ${s.tagY})">
            <rect width="${boxW}" height="${boxH}" rx="3" fill="#091625" fill-opacity="0.93" stroke="${s.accent}" stroke-width="1.4" />
            <text x="${boxW / 2}" y="14.2" fill="#FFFDF8" font-size="10.8" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.5">${s.mapTag}</text>
          </g>
        </g>
      `;
    })
    .join("\n");

  return `
    <svg viewBox="0 0 ${MAP_W} ${MAP_H}" width="${MAP_W}" height="${MAP_H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="topOcean" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#13314D" />
          <stop offset="100%" stop-color="#091B2E" />
        </linearGradient>
        <linearGradient id="topLand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#DED3B4" />
          <stop offset="100%" stop-color="#C4B694" />
        </linearGradient>
        <radialGradient id="topHeat" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FF5722" stop-opacity="0.55" />
          <stop offset="100%" stop-color="#FF9800" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="${MAP_W}" height="${MAP_H}" fill="url(#topOcean)" />
      ${graticule.join("\n")}
      ${land}
      <circle cx="${ausX}" cy="${ausY}" r="30" fill="url(#topHeat)" />
      <path d="M ${nycX} ${nycY} Q 548 6 ${tokX} ${tokY}" fill="none" stroke="#F4C95D" stroke-width="1.35" stroke-dasharray="5 4" stroke-opacity="0.72" />
      ${wireMarkers}
      ${leadMarkers}
      <!-- Bottom translucent caption & beat legend strip -->
      <rect x="0" y="${MAP_H - 20}" width="${MAP_W}" height="20" fill="#06121F" fill-opacity="0.92" />
      <text x="12" y="${MAP_H - 6.5}" fill="#F4E9CE" font-size="10.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.8">${summaryText}</text>
      <g transform="translate(658, ${MAP_H - 10})" font-size="9.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.5">
        <circle cx="0" cy="-0.5" r="3.2" fill="#B8252A" /><text x="6" y="3" fill="#E6EEF5">POLITICS/CONFLICT</text>
        <circle cx="96" cy="-0.5" r="3.2" fill="#1C5D99" /><text x="102" y="3" fill="#E6EEF5">FINANCE/EUROPE</text>
        <circle cx="186" cy="-0.5" r="3.2" fill="#1F7A52" /><text x="192" y="3" fill="#E6EEF5">ELECTIONS</text>
        <circle cx="248" cy="-0.5" r="3.2" fill="#D46A1A" /><text x="254" y="3" fill="#E6EEF5">CLIMATE/GULF</text>
      </g>
    </svg>
  `;
}
