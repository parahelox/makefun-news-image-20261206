// Six wide editorial illustrated scenes (322x100) for Edition 4 of "The World in One Day".
// Each scene pairs rich atmospheric vector artwork with bold top badges and an ultra-crisp
// bottom impact stat bar legible even at 300px thumbnail scale.

const W = 322;
const H = 100;

function chromeOverlay(story) {
  return `
    <g>
      <rect x="7" y="6" width="112" height="18" rx="9" fill="#081422" fill-opacity="0.88" stroke="${story.accent}" stroke-width="1.2" />
      <circle cx="16" cy="15" r="7.5" fill="${story.accent}" />
      <text x="16" y="18.3" fill="#FFFFFF" font-size="9.5" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">${story.id}</text>
      <text x="28" y="18.5" fill="#FFFDF8" font-size="10.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.7">${story.region}</text>
      <rect x="${W - 68}" y="6" width="61" height="17" rx="3" fill="${story.accent}" stroke="#FFFDF8" stroke-width="0.9" />
      <text x="${W - 37.5}" y="17.8" fill="#FFFFFF" font-size="9.8" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.6">${story.status}</text>
      <rect x="0" y="${H - 22}" width="${W}" height="22" fill="#071321" fill-opacity="0.92" />
      <text x="9" y="${H - 6.5}" fill="#FFFDF8" font-size="13.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.6">${story.impactStat}</text>
      <rect x="${W - 50}" y="${H - 18}" width="42" height="14" rx="2.5" fill="#18304A" stroke="#F4C95D" stroke-width="0.8" />
      <text x="${W - 29}" y="${H - 7.8}" fill="#F4C95D" font-size="9.8" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">${story.dateline}</text>
    </g>
  `;
}

function jerusalemArt() {
  return `
    <defs>
      <linearGradient id="e4JerSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0E1E38" /><stop offset="58%" stop-color="#274B7D" /><stop offset="100%" stop-color="#D89658" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#e4JerSky)" />
    <path d="M0,70 Q76,58 164,68 T322,64 L322,100 L0,100 Z" fill="#253145" />
    <g transform="translate(18, 30)">
      <rect x="0" y="0" width="166" height="10" fill="#F4E7CA" stroke="#5A4B35" stroke-width="0.9" />
      <rect x="6" y="10" width="154" height="32" fill="#152842" />
      <g fill="#F7BC59" opacity="0.82">
        <rect x="14" y="15" width="138" height="4.5" /><rect x="14" y="24" width="138" height="4.5" /><rect x="14" y="33" width="138" height="4.5" />
      </g>
      <g fill="#ECE0C2">
        <rect x="10" y="10" width="6.5" height="34" /><rect x="28" y="10" width="6.5" height="34" />
        <rect x="46" y="10" width="6.5" height="34" /><rect x="64" y="10" width="6.5" height="34" />
        <rect x="82" y="10" width="6.5" height="34" /><rect x="100" y="10" width="6.5" height="34" />
        <rect x="118" y="10" width="6.5" height="34" /><rect x="136" y="10" width="6.5" height="34" />
      </g>
      <rect x="-4" y="42" width="174" height="8" fill="#C4AD84" />
    </g>
    <g transform="translate(248, 49)">
      <circle cx="0" cy="0" r="26" fill="#0B192C" fill-opacity="0.95" stroke="#F4C95D" stroke-width="2" />
      <circle cx="0" cy="0" r="20" fill="#152B49" stroke="#C69236" stroke-width="0.9" />
      <path d="M 0 0 L -11 -17 A 20 20 0 0 1 0 -20 Z" fill="#E63946" opacity="0.8" />
      <line x1="0" y1="0" x2="-3" y2="-13" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" />
      <line x1="0" y1="0" x2="-7" y2="-17" stroke="#FF5460" stroke-width="2" stroke-linecap="round" />
      <circle cx="0" cy="0" r="2.5" fill="#F4C95D" />
    </g>
  `;
}

function wallstreetArt() {
  return `
    <defs>
      <linearGradient id="e4WsSky" x1="0" y1="0" x2="1" y2="0.8">
        <stop offset="0%" stop-color="#061423" /><stop offset="56%" stop-color="#0E2E44" /><stop offset="100%" stop-color="#225763" />
      </linearGradient>
      <radialGradient id="e4WsDawn" cx="92%" cy="76%" r="52%">
        <stop offset="0%" stop-color="#F7CC60" stop-opacity="0.85" /><stop offset="100%" stop-color="#0E2E44" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#e4WsSky)" />
    <rect width="${W}" height="${H}" fill="url(#e4WsDawn)" />
    <g fill="#0A1E31">
      <rect x="8" y="42" width="16" height="40" /><polygon points="34,26 39,26 42,82 31,82" fill="#102E48" />
      <rect x="46" y="34" width="16" height="48" />
    </g>
    <g transform="translate(68, 36)">
      <polygon points="0,12 38,0 76,12" fill="#E3D6BC" stroke="#0B1E30" stroke-width="0.9" />
      <rect x="2" y="12" width="72" height="4" fill="#F5ECD8" />
      <rect x="4" y="16" width="68" height="30" fill="#112C43" />
      <g fill="#ECE1C8">
        <rect x="9" y="16" width="5.5" height="28" /><rect x="22" y="16" width="5.5" height="28" />
        <rect x="35" y="16" width="5.5" height="28" /><rect x="48" y="16" width="5.5" height="28" />
        <rect x="61" y="16" width="5.5" height="28" />
      </g>
    </g>
    <g fill="#122B3B" opacity="0.86">
      <rect x="256" y="44" width="12" height="38" /><rect x="272" y="36" width="14" height="46" />
      <polygon points="298,28 305,82 291,82" />
    </g>
    <polyline points="122,74 150,60 176,65 204,45 232,51 264,31 294,36 318,22" fill="none" stroke="#36F1CD" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="204" cy="45" r="3.4" fill="#F4C95D" /><circle cx="264" cy="31" r="3.4" fill="#36F1CD" />
    <g transform="translate(174, 28)">
      <rect width="58" height="22" rx="3.5" fill="#071828" fill-opacity="0.92" stroke="#36F1CD" stroke-width="1.2" />
      <text x="29" y="15.5" fill="#36F1CD" font-size="14" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">23/5</text>
    </g>
  `;
}

function gambiaArt() {
  return `
    <defs>
      <linearGradient id="e4GamSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#173830" /><stop offset="56%" stop-color="#2D6A52" /><stop offset="100%" stop-color="#E5A44B" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#e4GamSky)" />
    <rect x="0" y="64" width="${W}" height="20" fill="#132B24" />
    <g transform="translate(80, 30)">
      <rect x="0" y="14" width="40" height="38" rx="3.5" fill="#C9303D" stroke="#F4E9CE" stroke-width="1" />
      <ellipse cx="20" cy="14" rx="20" ry="4.5" fill="#EA6570" stroke="#F4E9CE" stroke-width="0.9" />
      <rect x="16" y="7" width="8" height="7" fill="#DCE1E6" />
      <rect x="56" y="10" width="44" height="42" rx="4" fill="#2364B8" stroke="#FFFDF8" stroke-width="1.3" />
      <ellipse cx="78" cy="10" rx="22" ry="5" fill="#5D9BE8" stroke="#FFFDF8" stroke-width="1" />
      <rect x="73" y="2" width="10" height="8" fill="#EFF3F7" />
      <circle cx="78" cy="-10" r="6" fill="#FCE279" stroke="#FFFFFF" stroke-width="1.4" />
      <circle cx="76" cy="-12" r="2" fill="#FFFFFF" />
      <rect x="116" y="14" width="40" height="38" rx="3.5" fill="#268550" stroke="#F4E9CE" stroke-width="1" />
      <ellipse cx="136" cy="14" rx="20" ry="4.5" fill="#54B880" stroke="#F4E9CE" stroke-width="0.9" />
      <rect x="132" y="7" width="8" height="7" fill="#DCE1E6" />
    </g>
  `;
}

function hormuzArt() {
  return `
    <defs>
      <linearGradient id="e4HorSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1A1522" /><stop offset="56%" stop-color="#5E2726" /><stop offset="100%" stop-color="#D4662A" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#e4HorSky)" />
    <ellipse cx="92" cy="30" rx="34" ry="11" fill="#18151D" opacity="0.68" />
    <ellipse cx="212" cy="26" rx="42" ry="12" fill="#18151D" opacity="0.72" />
    <g fill="#121822">
      <polygon points="24,62 126,62 134,50 32,50" /><rect x="36" y="40" width="20" height="10" />
      <polygon points="154,62 288,62 296,49 162,49" /><rect x="256" y="37" width="22" height="12" />
    </g>
    <polygon points="74,50 86,26 98,50" fill="#FF6A1A" /><polygon points="80,50 86,34 92,50" fill="#FFE066" />
    <polygon points="184,49 198,22 212,49" fill="#FF4D1A" /><polygon points="191,49 198,31 205,49" fill="#FFF08A" />
    <polygon points="218,49 228,30 238,49" fill="#FF7B24" />
    <rect x="0" y="62" width="${W}" height="18" fill="#0F263B" />
    <path d="M0,69 Q40,65 80,69 T160,69 T240,69 T322,69" fill="none" stroke="#F4A261" stroke-width="1.3" opacity="0.58" />
  `;
}

function europeArt() {
  return `
    <defs>
      <linearGradient id="e4EuSky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0E2244" /><stop offset="56%" stop-color="#1E467D" /><stop offset="100%" stop-color="#2A3A59" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#e4EuSky)" />
    <g transform="translate(88, 52)">
      <circle cx="0" cy="0" r="24" fill="none" stroke="#F7D05A" stroke-width="1.1" stroke-dasharray="2 5" opacity="0.55" />
      <g fill="#F7D05A">
        <circle cx="0" cy="-24" r="2.8" /><circle cx="17" cy="-17" r="2.8" /><circle cx="24" cy="0" r="2.8" />
        <circle cx="17" cy="17" r="2.8" /><circle cx="0" cy="24" r="2.8" /><circle cx="-17" cy="17" r="2.8" />
        <circle cx="-24" cy="0" r="2.8" /><circle cx="-17" cy="-17" r="2.8" />
      </g>
      <polyline points="-7,-12 4,-3 -4,5 7,13" fill="none" stroke="#FF5A5F" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
    </g>
    <g fill="#0E203A" opacity="0.92">
      <rect x="176" y="42" width="20" height="36" /><rect x="200" y="34" width="24" height="44" />
      <path d="M232,78 L232,46 Q246,28 260,46 L260,78 Z" fill="#132B4C" />
      <line x1="246" y1="24" x2="246" y2="37" stroke="#F5C73D" stroke-width="1.8" />
      <rect x="266" y="40" width="28" height="38" />
    </g>
    <rect x="166" y="68" width="156" height="5" fill="#1E66C8" />
    <rect x="166" y="73" width="156" height="5" fill="#F5C73D" />
    <g transform="translate(128, 32)">
      <rect width="74" height="26" rx="4" fill="#0B192C" fill-opacity="0.93" stroke="#FF5A5F" stroke-width="1.3" />
      <text x="37" y="18" fill="#FFE082" font-size="15.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">600K+ DEAD</text>
    </g>
  `;
}

function australiaArt() {
  return `
    <defs>
      <linearGradient id="e4AusSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8A1A10" /><stop offset="52%" stop-color="#DF531E" /><stop offset="100%" stop-color="#F9BC46" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#e4AusSky)" />
    <circle cx="148" cy="42" r="20" fill="#FFF3B0" />
    <path d="M 78 58 Q 148 16 218 58" fill="none" stroke="#FFF4B8" stroke-width="1.5" stroke-dasharray="5 3" opacity="0.72" />
    <path d="M 0 64 Q 76 54 152 66 L 152 80 L 0 80 Z" fill="#5C1C11" />
    <rect x="150" y="66" width="172" height="14" fill="#1F364C" />
    <g transform="translate(174, 34)" fill="#FAF2E0" stroke="#4D1A12" stroke-width="0.9">
      <path d="M 0 32 Q 12 4 30 14 Q 20 22 22 32 Z" />
      <path d="M 22 32 Q 36 0 58 10 Q 46 21 48 32 Z" />
      <path d="M 48 32 Q 60 12 78 18 Q 68 25 69 32 Z" />
      <path d="M 70 32 Q 82 18 96 24 Q 88 28 89 32 Z" />
    </g>
    <g transform="translate(16, 32)">
      <rect width="84" height="34" rx="4" fill="#2A0908" fill-opacity="0.92" stroke="#FFB74D" stroke-width="1.3" />
      <rect x="10" y="6" width="5.5" height="16" rx="2.7" fill="#FF3B1F" />
      <circle cx="12.7" cy="24" r="5" fill="#FF3B1F" stroke="#FFF3D1" stroke-width="0.9" />
      <text x="26" y="23" fill="#FFE082" font-size="18" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif">44°C+</text>
    </g>
  `;
}

export function renderScene(story) {
  let inner = "";
  switch (story.sceneKey) {
    case "jerusalem": inner = jerusalemArt(); break;
    case "wallstreet": inner = wallstreetArt(); break;
    case "gambia": inner = gambiaArt(); break;
    case "hormuz": inner = hormuzArt(); break;
    case "europe": inner = europeArt(); break;
    case "australia": inner = australiaArt(); break;
    default: throw new Error(`Unknown scene key: ${story.sceneKey}`);
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${inner}${chromeOverlay(story)}</svg>`;
}
