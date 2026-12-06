// Eleven bespoke editorial vector illustrations:
// 3 hero lead panels (316x84) and 8 secondary dispatch panels (236x54).

function heroWallstreet() {
  return `<svg viewBox="0 0 316 84" width="316" height="84" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hwSky" x1="0" y1="0" x2="1" y2="0.8">
        <stop offset="0%" stop-color="#061423" /><stop offset="56%" stop-color="#0E2E44" /><stop offset="100%" stop-color="#225763" />
      </linearGradient>
      <radialGradient id="hwDawn" cx="92%" cy="80%" r="54%">
        <stop offset="0%" stop-color="#F7CC60" stop-opacity="0.82" /><stop offset="100%" stop-color="#0E2E44" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="316" height="84" fill="url(#hwSky)" />
    <rect width="316" height="84" fill="url(#hwDawn)" />
    <circle cx="22" cy="18" r="6.5" fill="#FAE4A2" /><circle cx="25" cy="16" r="5.6" fill="#071829" />
    <g fill="#0A1E31">
      <rect x="6" y="38" width="15" height="46" /><polygon points="33,10 37,10 40,84 30,84" fill="#102E48" />
      <rect x="22" y="34" width="10" height="50" /><rect x="44" y="28" width="16" height="56" />
    </g>
    <g fill="#F4C95D" opacity="0.78">
      <rect x="10" y="44" width="3" height="3" /><rect x="15" y="52" width="3" height="3" />
      <rect x="48" y="35" width="3.5" height="3" /><rect x="54" y="44" width="3.5" height="3" />
    </g>
    <g transform="translate(68, 34)">
      <polygon points="0,12 36,0 72,12" fill="#E3D6BC" stroke="#0B1E30" stroke-width="0.9" />
      <rect x="2" y="12" width="68" height="4" fill="#F5ECD8" />
      <rect x="4" y="16" width="64" height="34" fill="#112C43" />
      <g fill="#ECE1C8">
        <rect x="8" y="16" width="5.5" height="32" /><rect x="21" y="16" width="5.5" height="32" />
        <rect x="34" y="16" width="5.5" height="32" /><rect x="47" y="16" width="5.5" height="32" />
        <rect x="59" y="16" width="5.5" height="32" />
      </g>
    </g>
    <g fill="#122B3B" opacity="0.85">
      <rect x="254" y="42" width="12" height="42" /><rect x="270" y="34" width="14" height="50" />
      <polygon points="296,24 303,84 289,84" />
    </g>
    <polyline points="118,74 146,60 170,65 198,46 226,51 258,30 288,34 314,16" fill="none" stroke="#36F1CD" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
    <g transform="translate(206, 7)">
      <rect width="102" height="23" rx="4" fill="#071828" fill-opacity="0.93" stroke="#36F1CD" stroke-width="1.3" />
      <text x="51" y="16" fill="#36F1CD" font-size="13.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.5">23/5 · 9 PM ET</text>
    </g>
  </svg>`;
}

function heroJerusalem() {
  return `<svg viewBox="0 0 316 84" width="316" height="84" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hjSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0F1F3A" /><stop offset="56%" stop-color="#284A7A" /><stop offset="100%" stop-color="#D49257" />
      </linearGradient>
    </defs>
    <rect width="316" height="84" fill="url(#hjSky)" />
    <path d="M0,68 Q74,56 156,66 T316,62 L316,84 L0,84 Z" fill="#273245" />
    <g transform="translate(14, 24)">
      <rect x="0" y="0" width="160" height="11" fill="#F2E4C6" stroke="#5A4B35" stroke-width="0.9" />
      <rect x="6" y="11" width="148" height="34" fill="#152842" />
      <g fill="#F7BC59" opacity="0.78">
        <rect x="14" y="16" width="132" height="4.5" /><rect x="14" y="25.5" width="132" height="4.5" /><rect x="14" y="35" width="132" height="4.5" />
      </g>
      <g fill="#ECE0C2">
        <rect x="10" y="11" width="6.5" height="36" /><rect x="28" y="11" width="6.5" height="36" />
        <rect x="46" y="11" width="6.5" height="36" /><rect x="64" y="11" width="6.5" height="36" />
        <rect x="82" y="11" width="6.5" height="36" /><rect x="100" y="11" width="6.5" height="36" />
        <rect x="118" y="11" width="6.5" height="36" /><rect x="136" y="11" width="6.5" height="36" />
      </g>
      <rect x="-4" y="45" width="168" height="9" fill="#C4AD84" />
      <rect x="-8" y="54" width="176" height="8" fill="#8E7958" />
    </g>
    <g transform="translate(248, 42)">
      <circle cx="0" cy="0" r="32" fill="#0B192C" fill-opacity="0.94" stroke="#F4C95D" stroke-width="2.2" />
      <circle cx="0" cy="0" r="25" fill="#152B49" stroke="#C69236" stroke-width="1" />
      <path d="M 0 0 L -13 -21 A 24 24 0 0 1 0 -24 Z" fill="#E63946" opacity="0.75" />
      <line x1="0" y1="0" x2="-3" y2="-15" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" />
      <line x1="0" y1="0" x2="-8" y2="-20" stroke="#FF5460" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="0" cy="0" r="2.8" fill="#F4C95D" />
      <rect x="-32" y="8" width="64" height="15" rx="2.5" fill="#B81F26" stroke="#FFFDF8" stroke-width="0.9" />
      <text x="0" y="19" fill="#FFFFFF" font-size="10.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">MIDNIGHT</text>
    </g>
  </svg>`;
}

function heroGambia() {
  return `<svg viewBox="0 0 316 84" width="316" height="84" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hgSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#173830" /><stop offset="56%" stop-color="#2D6A52" /><stop offset="100%" stop-color="#E5A44B" />
      </linearGradient>
    </defs>
    <rect width="316" height="84" fill="url(#hgSky)" />
    <rect x="0" y="62" width="316" height="22" fill="#132B24" />
    <g transform="translate(14, 24)" fill="#152E27" opacity="0.9">
      <rect x="0" y="10" width="11" height="36" /><rect x="32" y="10" width="11" height="36" />
      <path d="M -2 10 Q 21 -4 45 10 L 45 17 L -2 17 Z" />
    </g>
    <g transform="translate(78, 26)">
      <rect x="0" y="14" width="38" height="40" rx="3.5" fill="#C9303D" stroke="#F4E9CE" stroke-width="1" />
      <ellipse cx="19" cy="14" rx="19" ry="4.5" fill="#EA6570" stroke="#F4E9CE" stroke-width="0.9" />
      <rect x="15" y="7" width="8" height="7" fill="#DCE1E6" />
      <rect x="52" y="10" width="42" height="44" rx="4" fill="#2364B8" stroke="#FFFDF8" stroke-width="1.3" />
      <ellipse cx="73" cy="10" rx="21" ry="5" fill="#5D9BE8" stroke="#FFFDF8" stroke-width="1" />
      <rect x="68" y="2" width="10" height="8" fill="#EFF3F7" />
      <circle cx="73" cy="-10" r="6" fill="#FCE279" stroke="#FFFFFF" stroke-width="1.4" />
      <circle cx="71" cy="-12" r="2" fill="#FFFFFF" />
      <rect x="108" y="14" width="38" height="40" rx="3.5" fill="#268550" stroke="#F4E9CE" stroke-width="1" />
      <ellipse cx="127" cy="14" rx="19" ry="4.5" fill="#54B880" stroke="#F4E9CE" stroke-width="0.9" />
      <rect x="123" y="7" width="8" height="7" fill="#DCE1E6" />
    </g>
    <g transform="translate(232, 8)">
      <rect width="76" height="30" rx="4" fill="#0A1E18" fill-opacity="0.93" stroke="#F4C95D" stroke-width="1.3" />
      <text x="38" y="14" fill="#F4C95D" font-size="11.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">53 DISTRICTS</text>
      <text x="38" y="25.5" fill="#FFFFFF" font-size="9.5" font-weight="700" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">1.15M VOTERS</text>
    </g>
  </svg>`;
}

function secDoha() {
  return `<svg viewBox="0 0 236 54" width="236" height="54" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sdSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E1B3A" /><stop offset="60%" stop-color="#7A3E4A" /><stop offset="100%" stop-color="#E5A25C" />
      </linearGradient>
    </defs>
    <rect width="236" height="54" fill="url(#sdSky)" />
    <circle cx="118" cy="36" r="18" fill="#FBD685" opacity="0.48" />
    <g fill="#1D2640">
      <polygon points="10,40 30,14 50,40" />
      <path d="M58,40 L58,12 Q65,4 72,12 L72,40 Z" />
      <rect x="174" y="18" width="12" height="22" /><rect x="190" y="10" width="14" height="30" /><rect x="208" y="16" width="16" height="24" />
    </g>
    <rect x="0" y="40" width="236" height="14" fill="#132F44" />
    <g transform="translate(118, 38)">
      <path d="M -38 12 A 38 16 0 0 1 38 12 L 26 12 A 26 10 0 0 0 -26 12 Z" fill="#F5E9CE" stroke="#102136" stroke-width="1" />
      <circle cx="-28" cy="4" r="3.4" fill="#2E6F95" stroke="#FFF" stroke-width="0.9" />
      <circle cx="-14" cy="-2" r="3.4" fill="#C84B1C" stroke="#FFF" stroke-width="0.9" />
      <circle cx="0" cy="-4" r="3.8" fill="#F4C95D" stroke="#FFF" stroke-width="1" />
      <circle cx="14" cy="-2" r="3.4" fill="#2D6A4F" stroke="#FFF" stroke-width="0.9" />
      <circle cx="28" cy="4" r="3.4" fill="#4DA8DA" stroke="#FFF" stroke-width="0.9" />
    </g>
  </svg>`;
}

function secHormuz() {
  return `<svg viewBox="0 0 236 54" width="236" height="54" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="shSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1A1522" /><stop offset="55%" stop-color="#5B2626" /><stop offset="100%" stop-color="#CC6229" />
      </linearGradient>
    </defs>
    <rect width="236" height="54" fill="url(#shSky)" />
    <!-- Dark smoke plumes -->
    <ellipse cx="64" cy="14" rx="22" ry="9" fill="#1B181E" opacity="0.68" />
    <ellipse cx="148" cy="12" rx="28" ry="10" fill="#1B181E" opacity="0.72" />
    <!-- Oil tanker silhouettes -->
    <g fill="#121822">
      <polygon points="18,39 98,39 104,31 24,31" /><rect x="26" y="23" width="16" height="8" />
      <polygon points="118,39 214,39 220,30 124,30" /><rect x="192" y="21" width="18" height="9" />
    </g>
    <!-- Stylized flame cones on hulls -->
    <polygon points="56,31 64,14 72,31" fill="#FF6A1A" /><polygon points="60,31 64,20 68,31" fill="#FFE066" />
    <polygon points="140,30 150,11 160,30" fill="#FF4D1A" /><polygon points="145,30 150,18 155,30" fill="#FFF08A" />
    <polygon points="164,30 171,17 178,30" fill="#FF7B24" />
    <rect x="0" y="39" width="236" height="15" fill="#0F263B" />
    <path d="M0,45 Q30,42 60,45 T120,45 T180,45 T236,45" fill="none" stroke="#F4A261" stroke-width="1.2" opacity="0.55" />
  </svg>`;
}

function secEurope() {
  return `<svg viewBox="0 0 236 54" width="236" height="54" xmlns="http://www.w3.org/2000/svg">
    <rect width="236" height="54" fill="#132F5A" />
    <g transform="translate(64, 27)">
      <circle cx="0" cy="0" r="19" fill="none" stroke="#F7D05A" stroke-width="0.9" stroke-dasharray="2 4" opacity="0.55" />
      <g fill="#F7D05A">
        <circle cx="0" cy="-19" r="2.2" /><circle cx="13.4" cy="-13.4" r="2.2" /><circle cx="19" cy="0" r="2.2" />
        <circle cx="13.4" cy="13.4" r="2.2" /><circle cx="0" cy="19" r="2.2" /><circle cx="-13.4" cy="13.4" r="2.2" />
        <circle cx="-19" cy="0" r="2.2" /><circle cx="-13.4" cy="-13.4" r="2.2" />
      </g>
      <polyline points="-6,-10 3,-2 -4,4 6,11" fill="none" stroke="#FF5A5F" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
    </g>
    <g fill="#0D203E">
      <rect x="134" y="16" width="18" height="28" /><rect x="156" y="10" width="22" height="34" />
      <path d="M184,44 L184,22 Q194,10 204,22 L204,44 Z" /><rect x="208" y="18" width="18" height="26" />
    </g>
    <rect x="124" y="42" width="112" height="6" fill="#1E66C8" />
    <rect x="124" y="48" width="112" height="6" fill="#F5C73D" />
  </svg>`;
}

function secAustralia() {
  return `<svg viewBox="0 0 236 54" width="236" height="54" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="saSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8B1A10" /><stop offset="52%" stop-color="#DF531E" /><stop offset="100%" stop-color="#F9BC46" />
      </linearGradient>
    </defs>
    <rect width="236" height="54" fill="url(#saSky)" />
    <circle cx="116" cy="24" r="15" fill="#FFF3B0" />
    <path d="M0,44 Q62,36 120,44 L120,54 L0,54 Z" fill="#5A1B10" />
    <rect x="116" y="44" width="120" height="10" fill="#1F364C" />
    <g transform="translate(132, 22)" fill="#FAF2E0" stroke="#4D1A12" stroke-width="0.8">
      <path d="M 0 22 Q 8 2 21 10 Q 14 15 15 22 Z" />
      <path d="M 16 22 Q 26 0 42 8 Q 33 15 34 22 Z" />
      <path d="M 35 22 Q 44 8 58 13 Q 50 18 51 22 Z" />
    </g>
    <g transform="translate(10, 8)">
      <rect width="74" height="32" rx="4" fill="#2A0908" fill-opacity="0.92" stroke="#FFB74D" stroke-width="1.2" />
      <rect x="9" y="6" width="5" height="15" rx="2.5" fill="#FF3B1F" />
      <circle cx="11.5" cy="23" r="4.5" fill="#FF3B1F" stroke="#FFF3D1" stroke-width="0.9" />
      <text x="23" y="22" fill="#FFE082" font-size="16" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif">44°C+</text>
    </g>
  </svg>`;
}

function secAbudhabi() {
  return `<svg viewBox="0 0 236 54" width="236" height="54" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sfSky" x1="0" y1="0" x2="1" y2="0.8">
        <stop offset="0%" stop-color="#0B1328" /><stop offset="55%" stop-color="#2F1C4F" /><stop offset="100%" stop-color="#701E4A" />
      </linearGradient>
    </defs>
    <rect width="236" height="54" fill="url(#sfSky)" />
    <path d="M 22 33 Q 118 4 214 33" fill="none" stroke="#30E3CA" stroke-width="3" opacity="0.88" />
    <rect x="0" y="33" width="236" height="21" fill="#18202E" />
    <rect x="0" y="33" width="236" height="3" fill="#D92638" />
    <!-- P2 Mercedes silver/teal -->
    <g transform="translate(36, 36)">
      <path d="M 0 8 L 10 4 L 38 4 L 50 8 L 58 9 L 58 12 L 0 12 Z" fill="#CFD8E0" />
      <rect x="14" y="7" width="24" height="2" fill="#00D2BE" />
      <circle cx="12" cy="12" r="4.2" fill="#0B0F17" stroke="#00D2BE" stroke-width="1.2" />
      <circle cx="46" cy="12" r="4.2" fill="#0B0F17" stroke="#00D2BE" stroke-width="1.2" />
    </g>
    <!-- P1 Red Bull navy/crimson/gold -->
    <g transform="translate(126, 38)">
      <path d="M 0 9 L 12 4 L 46 4 L 60 8 L 72 9 L 72 12 L 0 12 Z" fill="#16234B" />
      <rect x="20" y="5" width="22" height="4" fill="#E62B3B" />
      <polygon points="62,8 72,9 70,11 60,10" fill="#F9C74F" />
      <circle cx="14" cy="12" r="4.6" fill="#0B0F17" stroke="#F9C74F" stroke-width="1.3" />
      <circle cx="56" cy="12" r="4.6" fill="#0B0F17" stroke="#F9C74F" stroke-width="1.3" />
    </g>
    <!-- Checkered flag accent -->
    <g transform="translate(204, 6)">
      <rect x="0" y="0" width="6" height="6" fill="#FFF" /><rect x="6" y="0" width="6" height="6" fill="#111" /><rect x="12" y="0" width="6" height="6" fill="#FFF" /><rect x="18" y="0" width="6" height="6" fill="#111" />
      <rect x="0" y="6" width="6" height="6" fill="#111" /><rect x="6" y="6" width="6" height="6" fill="#FFF" /><rect x="12" y="6" width="6" height="6" fill="#111" /><rect x="18" y="6" width="6" height="6" fill="#FFF" />
    </g>
  </svg>`;
}

function secChess() {
  return `<svg viewBox="0 0 236 54" width="236" height="54" xmlns="http://www.w3.org/2000/svg">
    <rect width="236" height="54" fill="#2A1F3D" />
    <!-- Perspective chessboard bottom half -->
    <g transform="translate(0, 34)">
      <rect x="0" y="0" width="236" height="20" fill="#EFE4C9" />
      <rect x="0" y="0" width="29.5" height="10" fill="#5D4433" /><rect x="59" y="0" width="29.5" height="10" fill="#5D4433" />
      <rect x="118" y="0" width="29.5" height="10" fill="#5D4433" /><rect x="177" y="0" width="29.5" height="10" fill="#5D4433" />
      <rect x="29.5" y="10" width="29.5" height="10" fill="#5D4433" /><rect x="88.5" y="10" width="29.5" height="10" fill="#5D4433" />
      <rect x="147.5" y="10" width="29.5" height="10" fill="#5D4433" /><rect x="206.5" y="10" width="29.5" height="10" fill="#5D4433" />
    </g>
    <!-- White King silhouette left (Gukesh has White) -->
    <g transform="translate(46, 10)" fill="#FFFDF6" stroke="#221932" stroke-width="1.2">
      <line x1="12" y1="-2" x2="12" y2="6" stroke="#F4C95D" stroke-width="2.2" />
      <line x1="8" y1="2" x2="16" y2="2" stroke="#F4C95D" stroke-width="2.2" />
      <path d="M 4 28 L 7 12 L 4 8 L 20 8 L 17 12 L 20 28 Z" />
      <rect x="2" y="28" width="20" height="5" rx="2" />
    </g>
    <!-- Black King silhouette right (Sindarov leads 5.5-3.5) -->
    <g transform="translate(164, 10)" fill="#151320" stroke="#D9C7A3" stroke-width="1.2">
      <line x1="12" y1="-2" x2="12" y2="6" stroke="#D9C7A3" stroke-width="2" />
      <line x1="8" y1="2" x2="16" y2="2" stroke="#D9C7A3" stroke-width="2" />
      <path d="M 4 28 L 7 12 L 4 8 L 20 8 L 17 12 L 20 28 Z" />
      <rect x="2" y="28" width="20" height="5" rx="2" />
    </g>
    <g transform="translate(86, 8)">
      <rect width="64" height="22" rx="4" fill="#130E20" fill-opacity="0.92" stroke="#F4C95D" stroke-width="1.2" />
      <text x="32" y="15.5" fill="#F4C95D" font-size="13.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">5½ – 3½</text>
    </g>
  </svg>`;
}

function secStorms() {
  return `<svg viewBox="0 0 236 54" width="236" height="54" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#141E2B" /><stop offset="65%" stop-color="#334B61" /><stop offset="100%" stop-color="#627D91" />
      </linearGradient>
    </defs>
    <rect width="236" height="54" fill="url(#stSky)" />
    <!-- Supercell cloud deck -->
    <ellipse cx="78" cy="14" rx="58" ry="13" fill="#233447" />
    <ellipse cx="164" cy="15" rx="64" ry="12" fill="#1A2736" />
    <!-- Rotating funnel silhouette -->
    <path d="M 134 22 Q 146 34 150 48 L 156 48 Q 158 34 168 22 Z" fill="#141F2B" opacity="0.88" />
    <!-- Jagged golden lightning bolt -->
    <polyline points="72,20 62,33 70,33 58,48" fill="none" stroke="#FFE156" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
    <!-- Rain shafts -->
    <g stroke="#9DD1F0" stroke-width="1" opacity="0.55">
      <line x1="28" y1="24" x2="20" y2="44" /><line x1="42" y1="24" x2="34" y2="44" />
      <line x1="94" y1="24" x2="86" y2="44" /><line x1="196" y1="24" x2="188" y2="44" />
    </g>
    <path d="M0,45 Q60,40 120,46 T236,44 L236,54 L0,54 Z" fill="#14231F" />
  </svg>`;
}

function secCrypto() {
  return `<svg viewBox="0 0 236 54" width="236" height="54" xmlns="http://www.w3.org/2000/svg">
    <rect width="236" height="54" fill="#101828" />
    <!-- Quantum qubit orbits left -->
    <g transform="translate(46, 27)" opacity="0.88">
      <ellipse cx="0" cy="0" rx="22" ry="8" fill="none" stroke="#38BDF8" stroke-width="1.2" transform="rotate(28)" />
      <ellipse cx="0" cy="0" rx="22" ry="8" fill="none" stroke="#A78BFA" stroke-width="1.2" transform="rotate(-28)" />
      <circle cx="0" cy="0" r="10" fill="#F59E0B" stroke="#FFFDF8" stroke-width="1.2" />
      <text x="0" y="4.5" fill="#0B1320" font-size="13" font-weight="900" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">₿</text>
    </g>
    <!-- Sharp downward crimson price drop curve right -->
    <line x1="90" y1="16" x2="226" y2="16" stroke="#334155" stroke-width="0.7" />
    <line x1="90" y1="32" x2="226" y2="32" stroke="#334155" stroke-width="0.7" />
    <polyline points="92,14 118,17 140,12 162,26 184,23 206,40 226,44" fill="none" stroke="#F43F5E" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="226" cy="44" r="3.4" fill="#F43F5E" stroke="#FFF" stroke-width="1" />
    <rect x="158" y="6" width="68" height="17" rx="3" fill="#2A0F18" stroke="#F43F5E" stroke-width="1" />
    <text x="192" y="18" fill="#FDA4AF" font-size="10.8" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">LOW-$40K</text>
  </svg>`;
}

export function renderScene(key) {
  switch (key) {
    case "wallstreet": return heroWallstreet();
    case "jerusalem": return heroJerusalem();
    case "gambia": return heroGambia();
    case "doha": return secDoha();
    case "hormuz": return secHormuz();
    case "europe": return secEurope();
    case "australia": return secAustralia();
    case "abudhabi": return secAbudhabi();
    case "chess": return secChess();
    case "storms": return secStorms();
    case "crypto": return secCrypto();
    default: throw new Error(`Unknown scene key: ${key}`);
  }
}
