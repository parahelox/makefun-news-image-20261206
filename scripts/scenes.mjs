// Three bright, high-contrast editorial lead illustrations (322x76) for "The Sunday Dispatch".

const W = 322;
const H = 76;

function sceneWallstreet() {
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dWsSky" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#173859" /><stop offset="55%" stop-color="#2D6A8A" /><stop offset="100%" stop-color="#F2B84B" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#dWsSky)" />
    <circle cx="28" cy="18" r="7" fill="#FFF3B8" /><circle cx="31" cy="16" r="6" fill="#1B4063" />
    <circle cx="288" cy="34" r="22" fill="#FFF5C4" opacity="0.7" />
    <!-- Bright limestone NYSE portico left-center -->
    <g transform="translate(52, 24)">
      <polygon points="0,12 44,0 88,12" fill="#FAF2DF" stroke="#142C44" stroke-width="1" />
      <rect x="2" y="12" width="84" height="4" fill="#FFFDF7" />
      <rect x="4" y="16" width="80" height="36" fill="#1A3B5C" />
      <g fill="#F4EAD2">
        <rect x="9" y="16" width="6.5" height="34" /><rect x="24" y="16" width="6.5" height="34" />
        <rect x="40" y="16" width="6.5" height="34" /><rect x="56" y="16" width="6.5" height="34" />
        <rect x="71" y="16" width="6.5" height="34" />
      </g>
    </g>
    <!-- Rising Asia dawn skyline right -->
    <g fill="#1F4258" opacity="0.88">
      <rect x="248" y="34" width="14" height="42" /><rect x="266" y="24" width="16" height="52" />
      <polygon points="296,16 304,76 288,76" />
    </g>
    <!-- Bold overnight trading surge curve -->
    <polyline points="122,66 150,52 174,56 202,36 230,40 264,20 294,24 318,12" fill="none" stroke="#FFF8D6" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
    <g transform="translate(174, 8)">
      <rect width="74" height="22" rx="3.5" fill="#0C2238" stroke="#FFF3B8" stroke-width="1.2" />
      <text x="37" y="15.5" fill="#FFF3B8" font-size="13.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">23/5 · 9 PM</text>
    </g>
  </svg>`;
}

function sceneGambia() {
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dGamSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D9ECFA" /><stop offset="70%" stop-color="#F7E4BD" /><stop offset="100%" stop-color="#E7C27D" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#dGamSky)" />
    <rect x="0" y="58" width="${W}" height="18" fill="#4E6D55" />
    <!-- Bright iconic Gambian Red/Blue/Green metal ballot drums -->
    <g transform="translate(66, 22)">
      <rect x="0" y="14" width="46" height="36" rx="4" fill="#C82832" stroke="#182636" stroke-width="1.2" />
      <ellipse cx="23" cy="14" rx="23" ry="5" fill="#E34B54" stroke="#182636" stroke-width="1" />
      <rect x="18" y="7" width="10" height="7" fill="#E9EEF2" stroke="#182636" stroke-width="0.9" />
      <rect x="68" y="10" width="52" height="40" rx="4" fill="#1C56A8" stroke="#182636" stroke-width="1.4" />
      <ellipse cx="94" cy="10" rx="26" ry="5.5" fill="#4684DB" stroke="#182636" stroke-width="1.1" />
      <rect x="88" y="2" width="12" height="8" fill="#F4F7FA" stroke="#182636" stroke-width="0.9" />
      <circle cx="94" cy="-9" r="6.5" fill="#FFFFFF" stroke="#182636" stroke-width="1.4" />
      <circle cx="92" cy="-11" r="2" fill="#9BD1FF" />
      <rect x="142" y="14" width="46" height="36" rx="4" fill="#1D7A49" stroke="#182636" stroke-width="1.2" />
      <ellipse cx="165" cy="14" rx="23" ry="5" fill="#3FA66F" stroke="#182636" stroke-width="1" />
      <rect x="160" y="7" width="10" height="7" fill="#E9EEF2" stroke="#182636" stroke-width="0.9" />
    </g>
  </svg>`;
}

function sceneHormuz() {
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dHorSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#87B5D6" /><stop offset="68%" stop-color="#D7E6F0" /><stop offset="100%" stop-color="#F2D0A4" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#dHorSky)" />
    <!-- Rising smoke plumes against bright daylight Gulf sky -->
    <ellipse cx="94" cy="18" rx="34" ry="10" fill="#535D69" opacity="0.65" />
    <ellipse cx="212" cy="15" rx="44" ry="11" fill="#3E4752" opacity="0.72" />
    <!-- Two large oil tankers in Strait of Hormuz -->
    <g fill="#162230">
      <polygon points="20,56 130,56 138,44 28,44" /><rect x="30" y="34" width="22" height="10" fill="#D9DFE6" stroke="#162230" stroke-width="0.9" />
      <polygon points="154,56 296,56 304,43 162,43" /><rect x="264" y="31" width="24" height="12" fill="#D9DFE6" stroke="#162230" stroke-width="0.9" />
    </g>
    <!-- Vivid amber-red flame cones -->
    <polygon points="74,44 88,18 102,44" fill="#E84A1A" /><polygon points="81,44 88,28 95,44" fill="#FFE066" />
    <polygon points="186,43 200,15 214,43" fill="#D9361A" /><polygon points="193,43 200,25 207,43" fill="#FFF08A" />
    <polygon points="222,43 233,22 244,43" fill="#F26B1D" />
    <rect x="0" y="56" width="${W}" height="20" fill="#1C5A85" />
    <path d="M0,64 Q40,60 80,64 T160,64 T240,64 T322,64" fill="none" stroke="#9BD0EE" stroke-width="1.3" opacity="0.75" />
  </svg>`;
}

export function renderLeadScene(key) {
  switch (key) {
    case "wallstreet": return sceneWallstreet();
    case "gambia": return sceneGambia();
    case "hormuz": return sceneHormuz();
    default: throw new Error(`Unknown scene: ${key}`);
  }
}
