// Six clean, bold, high-contrast wide editorial illustrations (318x122) — zero micro-text noise.
// Designed for instant visual storytelling at both 1024px and 300px thumbnail scale.

const W = 318;
const H = 122;

function wallstreetScene() {
  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="wsSky" x1="0" y1="0" x2="1" y2="0.8">
        <stop offset="0%" stop-color="#061423" />
        <stop offset="58%" stop-color="#0E2E44" />
        <stop offset="100%" stop-color="#225763" />
      </linearGradient>
      <radialGradient id="wsDawn" cx="92%" cy="82%" r="52%">
        <stop offset="0%" stop-color="#F7CC60" stop-opacity="0.82" />
        <stop offset="52%" stop-color="#E59036" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#0E2E44" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="wsArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#36F1CD" stop-opacity="0.44" />
        <stop offset="100%" stop-color="#36F1CD" stop-opacity="0.04" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#wsSky)" />
    <rect width="${W}" height="${H}" fill="url(#wsDawn)" />
    <!-- Crescent moon & night stars -->
    <circle cx="24" cy="22" r="8" fill="#FAE4A2" />
    <circle cx="27.5" cy="19.5" r="7" fill="#071829" />
    <circle cx="56" cy="16" r="1.4" fill="#E6F4F1" opacity="0.85" />
    <circle cx="94" cy="21" r="1.2" fill="#E6F4F1" opacity="0.7" />
    <circle cx="132" cy="13" r="1.5" fill="#FAE4A2" opacity="0.8" />
    <!-- Subtle trading chart gridlines -->
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="#4CA6B8" stroke-opacity="0.16" stroke-width="0.9" />
    <line x1="0" y1="68" x2="${W}" y2="68" stroke="#4CA6B8" stroke-opacity="0.16" stroke-width="0.9" />
    <line x1="0" y1="96" x2="${W}" y2="96" stroke="#4CA6B8" stroke-opacity="0.16" stroke-width="0.9" />
    <!-- Manhattan skyline left -->
    <g fill="#0A1E31">
      <rect x="6" y="54" width="17" height="68" />
      <polygon points="36,14 41,14 44,122 33,122" fill="#102E48" />
      <line x1="38.5" y1="4" x2="38.5" y2="14" stroke="#9EE6DC" stroke-width="1.6" />
      <rect x="24" y="48" width="12" height="74" />
      <rect x="47" y="38" width="18" height="84" />
    </g>
    <g fill="#F4C95D" opacity="0.78">
      <rect x="10" y="61" width="3.5" height="3.5" /><rect x="16" y="61" width="3.5" height="3.5" />
      <rect x="10" y="71" width="3.5" height="3.5" /><rect x="16" y="81" width="3.5" height="3.5" />
      <rect x="51" y="45" width="4" height="3.5" /><rect x="57" y="45" width="4" height="3.5" />
      <rect x="51" y="55" width="4" height="3.5" /><rect x="57" y="65" width="4" height="3.5" />
    </g>
    <!-- Classical NYSE facade centerpiece -->
    <g transform="translate(72, 54)">
      <polygon points="0,15 44,0 88,15" fill="#DFD2B8" stroke="#0B1E30" stroke-width="1.1" />
      <rect x="2" y="15" width="84" height="5" fill="#F4EBD7" />
      <rect x="4" y="20" width="80" height="48" fill="#112C43" />
      <g fill="#EBE0C7">
        <rect x="9" y="20" width="6.5" height="44" />
        <rect x="24" y="20" width="6.5" height="44" />
        <rect x="40" y="20" width="6.5" height="44" />
        <rect x="56" y="20" width="6.5" height="44" />
        <rect x="71" y="20" width="6.5" height="44" />
      </g>
      <rect x="0" y="63" width="88" height="5" fill="#C9BA9A" />
    </g>
    <!-- Asia dawn skyline silhouette right -->
    <g fill="#122B3B" opacity="0.86">
      <rect x="248" y="66" width="13" height="56" />
      <rect x="266" y="54" width="15" height="68" />
      <polygon points="295,38 303,122 287,122" />
    </g>
    <!-- Bold overnight trading surge curve & candlesticks -->
    <path d="M 122 106 L 148 90 L 172 95 L 198 70 L 222 76 L 250 48 L 278 53 L 304 30 L 318 24 L 318 122 L 122 122 Z" fill="url(#wsArea)" />
    <polyline points="122,106 148,90 172,95 198,70 222,76 250,48 278,53 304,30 318,24" fill="none" stroke="#36F1CD" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
    <g stroke-width="1.6">
      <line x1="172" y1="84" x2="172" y2="104" stroke="#F4C95D" /><rect x="168.5" y="88" width="7" height="10" fill="#F4C95D" />
      <line x1="198" y1="59" x2="198" y2="82" stroke="#36F1CD" /><rect x="194.5" y="64" width="7" height="12" fill="#36F1CD" />
      <line x1="250" y1="38" x2="250" y2="61" stroke="#36F1CD" /><rect x="246.5" y="42" width="7" height="13" fill="#36F1CD" />
    </g>
    <!-- Single bold high-contrast callout: 23/5 -->
    <g transform="translate(178, 10)">
      <rect x="0" y="0" width="128" height="30" rx="5" fill="#071828" fill-opacity="0.94" stroke="#36F1CD" stroke-width="1.6" />
      <text x="12" y="21" fill="#36F1CD" font-size="18.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.6">23/5</text>
      <text x="58" y="20" fill="#FFFDF8" font-size="12.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.5">9 PM ET</text>
    </g>
  </svg>`;
}

function europeScene() {
  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="euSky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0E2244" />
        <stop offset="56%" stop-color="#1E467D" />
        <stop offset="100%" stop-color="#2A3A59" />
      </linearGradient>
      <linearGradient id="uaGold" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#2268C4" />
        <stop offset="50%" stop-color="#2268C4" />
        <stop offset="50%" stop-color="#F5C73D" />
        <stop offset="100%" stop-color="#F5C73D" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#euSky)" />
    <!-- Subtle European Union 12-star ring centered left -->
    <g transform="translate(86, 58)">
      <circle cx="0" cy="0" r="36" fill="none" stroke="#F4C95D" stroke-width="1.2" stroke-dasharray="2 7" opacity="0.55" />
      <g fill="#F7D05A">
        <circle cx="0" cy="-36" r="3.4" /><circle cx="18" cy="-31.2" r="3.4" /><circle cx="31.2" cy="-18" r="3.4" />
        <circle cx="36" cy="0" r="3.4" /><circle cx="31.2" cy="18" r="3.4" /><circle cx="18" cy="31.2" r="3.4" />
        <circle cx="0" cy="36" r="3.4" /><circle cx="-18" cy="31.2" r="3.4" /><circle cx="-31.2" cy="18" r="3.4" />
        <circle cx="-36" cy="0" r="3.4" /><circle cx="-31.2" cy="-18" r="3.4" /><circle cx="-18" cy="-31.2" r="3.4" />
      </g>
      <!-- Fracture / disagreement lightning crack across EU funding block -->
      <polyline points="-10,-16 4,-4 -6,6 10,18" fill="none" stroke="#FF5A5F" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
    </g>
    <!-- Parliamentary chamber steps bottom-left -->
    <path d="M 14 122 A 76 34 0 0 1 164 122 Z" fill="#102847" stroke="#5384BE" stroke-width="1.2" />
    <path d="M 32 122 A 58 24 0 0 1 146 122 Z" fill="#173862" />
    <!-- Stylized European & Kyiv skyline silhouette right -->
    <g fill="#0E203A" opacity="0.9">
      <rect x="184" y="62" width="18" height="60" />
      <rect x="206" y="48" width="22" height="74" />
      <path d="M 244 122 L 244 64 Q 258 42 272 64 L 272 122 Z" fill="#132B4C" />
      <line x1="258" y1="36" x2="258" y2="50" stroke="#F5C73D" stroke-width="2" />
      <rect x="278" y="58" width="26" height="64" />
    </g>
    <!-- Ukraine blue-and-gold horizon stripe -->
    <rect x="176" y="106" width="142" height="8" fill="#1E66C8" />
    <rect x="176" y="114" width="142" height="8" fill="#F5C73D" />
    <!-- Bold high-contrast graphic plaque right -->
    <g transform="translate(174, 14)">
      <rect x="0" y="0" width="132" height="44" rx="5" fill="#0A182D" fill-opacity="0.94" stroke="#F5C73D" stroke-width="1.5" />
      <text x="66" y="21" fill="#F7D05A" font-size="16" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.6">5 EU STATES</text>
      <text x="66" y="37" fill="#FFFFFF" font-size="12.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.5">OPPOSE AID PLAN</text>
    </g>
  </svg>`;
}

function jerusalemScene() {
  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="jerSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0F1F3A" />
        <stop offset="56%" stop-color="#284A7A" />
        <stop offset="100%" stop-color="#D49257" />
      </linearGradient>
      <linearGradient id="stoneGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F5E8CC" />
        <stop offset="100%" stop-color="#CCB48A" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#jerSky)" />
    <!-- Jerusalem limestone hills -->
    <path d="M0,96 Q74,78 156,92 T318,86 L318,122 L0,122 Z" fill="#273245" />
    <!-- Iconic Knesset colonnade facade -->
    <g transform="translate(14, 42)">
      <rect x="0" y="0" width="166" height="14" fill="url(#stoneGrad)" stroke="#5A4B35" stroke-width="1" />
      <rect x="6" y="14" width="154" height="44" fill="#152842" />
      <g fill="#F7BC59" opacity="0.78">
        <rect x="14" y="20" width="138" height="6" />
        <rect x="14" y="33" width="138" height="6" />
        <rect x="14" y="46" width="138" height="6" />
      </g>
      <g fill="#ECE0C2">
        <rect x="10" y="14" width="7" height="46" />
        <rect x="28" y="14" width="7" height="46" />
        <rect x="46" y="14" width="7" height="46" />
        <rect x="64" y="14" width="7" height="46" />
        <rect x="82" y="14" width="7" height="46" />
        <rect x="100" y="14" width="7" height="46" />
        <rect x="118" y="14" width="7" height="46" />
        <rect x="136" y="14" width="7" height="46" />
        <rect x="150" y="14" width="7" height="46" />
      </g>
      <rect x="-4" y="58" width="174" height="11" fill="#C4AD84" />
      <rect x="-8" y="69" width="182" height="11" fill="#8E7958" />
    </g>
    <!-- Giant high-contrast Midnight Countdown Clock right -->
    <g transform="translate(248, 60)">
      <circle cx="0" cy="0" r="44" fill="#0B192C" fill-opacity="0.94" stroke="#F4C95D" stroke-width="2.6" />
      <circle cx="0" cy="0" r="36" fill="#152B49" stroke="#C69236" stroke-width="1.2" />
      <!-- Clock ticks -->
      <line x1="0" y1="-34" x2="0" y2="-28" stroke="#F4C95D" stroke-width="2.2" />
      <line x1="34" y1="0" x2="28" y2="0" stroke="#F4C95D" stroke-width="2" />
      <line x1="0" y1="34" x2="0" y2="28" stroke="#F4C95D" stroke-width="2" />
      <line x1="-34" y1="0" x2="-28" y2="0" stroke="#F4C95D" stroke-width="2" />
      <!-- Crimson urgent wedge 11:50 to 12:00 -->
      <path d="M 0 0 L -18 -29 A 34 34 0 0 1 0 -34 Z" fill="#E63946" opacity="0.72" />
      <!-- Clock hands at 11:55 -->
      <line x1="0" y1="0" x2="-4" y2="-21" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" />
      <line x1="0" y1="0" x2="-10" y2="-28" stroke="#FF5460" stroke-width="2.6" stroke-linecap="round" />
      <circle cx="0" cy="0" r="3.6" fill="#F4C95D" />
      <rect x="-36" y="10" width="72" height="18" rx="3" fill="#B81F26" stroke="#FFFDF8" stroke-width="1" />
      <text x="0" y="23" fill="#FFFFFF" font-size="12.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.6">DEC 6 END</text>
    </g>
  </svg>`;
}

function gambiaScene() {
  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gamSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#173830" />
        <stop offset="56%" stop-color="#2D6A52" />
        <stop offset="100%" stop-color="#E5A44B" />
      </linearGradient>
      <linearGradient id="drumRed" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#8C1D28" /><stop offset="45%" stop-color="#DF3E4B" /><stop offset="100%" stop-color="#751620" />
      </linearGradient>
      <linearGradient id="drumBlue" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#123C73" /><stop offset="45%" stop-color="#3276CE" /><stop offset="100%" stop-color="#0E2E59" />
      </linearGradient>
      <linearGradient id="drumGreen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#175235" /><stop offset="45%" stop-color="#329961" /><stop offset="100%" stop-color="#124029" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#gamSky)" />
    <rect x="0" y="88" width="${W}" height="34" fill="#132B24" />
    <!-- Arch 22 Banjul gateway silhouette left -->
    <g transform="translate(14, 38)" fill="#152E27" opacity="0.9">
      <rect x="0" y="12" width="13" height="44" />
      <rect x="38" y="12" width="13" height="44" />
      <path d="M -3 12 Q 25 -6 54 12 L 54 21 L -3 21 Z" />
      <rect x="13" y="21" width="25" height="8" />
    </g>
    <!-- Iconic Gambian Metal Ballot Drums (larger, dramatic, centered!) -->
    <g transform="translate(76, 40)">
      <!-- Red drum -->
      <rect x="0" y="20" width="44" height="54" rx="4" fill="url(#drumRed)" stroke="#F4E9CE" stroke-width="1.2" />
      <ellipse cx="22" cy="20" rx="22" ry="6" fill="#EB6973" stroke="#F4E9CE" stroke-width="1" />
      <rect x="17" y="11" width="10" height="9" fill="#DCE1E6" />
      <!-- Blue center drum with gleaming marble dropping in -->
      <rect x="58" y="14" width="48" height="60" rx="5" fill="url(#drumBlue)" stroke="#FFFDF8" stroke-width="1.6" />
      <ellipse cx="82" cy="14" rx="24" ry="6.5" fill="#63A2ED" stroke="#FFFDF8" stroke-width="1.2" />
      <rect x="76" y="4" width="12" height="10" fill="#EFF3F7" />
      <!-- Gleaming glass marble -->
      <circle cx="82" cy="-12" r="7.5" fill="#FCE279" stroke="#FFFFFF" stroke-width="1.6" />
      <circle cx="79.5" cy="-14.5" r="2.4" fill="#FFFFFF" />
      <line x1="82" y1="-2" x2="82" y2="4" stroke="#FCE279" stroke-width="2" stroke-dasharray="2.5 1.5" />
      <!-- Green drum -->
      <rect x="120" y="20" width="44" height="54" rx="4" fill="url(#drumGreen)" stroke="#F4E9CE" stroke-width="1.2" />
      <ellipse cx="142" cy="20" rx="22" ry="6" fill="#57BC84" stroke="#F4E9CE" stroke-width="1" />
      <rect x="137" y="11" width="10" height="9" fill="#DCE1E6" />
    </g>
    <!-- Single crisp bold callout top-right -->
    <g transform="translate(216, 10)">
      <rect x="0" y="0" width="92" height="38" rx="5" fill="#0A1E18" fill-opacity="0.94" stroke="#F4C95D" stroke-width="1.5" />
      <text x="46" y="18" fill="#F4C95D" font-size="14.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">53 DISTRICTS</text>
      <text x="46" y="32.5" fill="#FFFFFF" font-size="11.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">MARBLE VOTE</text>
    </g>
  </svg>`;
}

function southChinaSeaScene() {
  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="scsSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0B1F38" />
        <stop offset="56%" stop-color="#1E4B72" />
        <stop offset="100%" stop-color="#5B8FA8" />
      </linearGradient>
      <linearGradient id="scsSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#123F63" />
        <stop offset="100%" stop-color="#071D33" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#scsSky)" />
    <!-- Dramatic storm clouds over Luzon Strait -->
    <ellipse cx="76" cy="24" rx="58" ry="15" fill="#2A587E" opacity="0.55" />
    <ellipse cx="236" cy="20" rx="68" ry="14" fill="#183A5A" opacity="0.5" />
    <!-- Deep ocean waves -->
    <rect x="0" y="76" width="${W}" height="46" fill="url(#scsSea)" />
    <path d="M0,84 Q36,78 72,84 T144,84 T216,84 T288,84 T318,84" fill="none" stroke="#8CCAE6" stroke-width="1.5" opacity="0.45" />
    <path d="M0,98 Q42,92 84,98 T168,98 T252,98 T318,98" fill="none" stroke="#62A5C9" stroke-width="1.3" opacity="0.38" />
    <!-- China Coast Guard cutter left (white hull with crimson diagonal stripe) -->
    <g transform="translate(12, 46)">
      <polygon points="0,34 86,34 98,22 14,22" fill="#EFF3F7" stroke="#0C2036" stroke-width="1.1" />
      <polygon points="58,22 68,22 61,34 51,34" fill="#C8252C" />
      <rect x="22" y="10" width="38" height="12" fill="#DCE4EC" stroke="#0C2036" stroke-width="0.9" />
      <rect x="28" y="4" width="18" height="6" fill="#C4D0DC" />
      <line x1="36" y1="-6" x2="36" y2="4" stroke="#EFF3F7" stroke-width="1.6" />
      <!-- Water cannon turret on bow -->
      <rect x="74" y="17" width="10" height="5" fill="#3B4F66" />
    </g>
    <!-- Dramatic high-pressure white/cyan water cannon arc across open sea! -->
    <path d="M 94 64 Q 158 18 214 66" fill="none" stroke="#E0F7FF" stroke-width="5.5" stroke-linecap="round" opacity="0.92" />
    <path d="M 94 64 Q 158 24 212 69" fill="none" stroke="#7AE0FF" stroke-width="2.4" stroke-dasharray="6 4" opacity="0.88" />
    <!-- Splash burst on Philippine vessel deck -->
    <g fill="#FFFFFF" opacity="0.92">
      <circle cx="212" cy="64" r="6" />
      <circle cx="204" cy="57" r="4" />
      <circle cx="219" cy="56" r="4.5" />
      <circle cx="208" cy="50" r="2.8" />
      <circle cx="222" cy="49" r="2.5" />
    </g>
    <!-- Philippine Coast Guard ship right (BRP Teresa Magbanua, white hull with orange/blue stripe) -->
    <g transform="translate(200, 50)">
      <polygon points="0,20 96,20 106,32 10,32" fill="#F4F6F9" stroke="#0C2036" stroke-width="1.1" />
      <polygon points="24,20 34,20 40,32 30,32" fill="#E86A1F" />
      <polygon points="36,20 41,20 47,32 42,32" fill="#1A4FA3" />
      <rect x="44" y="8" width="38" height="12" fill="#DEE5ED" stroke="#0C2036" stroke-width="0.9" />
      <rect x="54" y="2" width="16" height="6" fill="#C4D0DC" />
      <line x1="62" y1="-8" x2="62" y2="2" stroke="#F4F6F9" stroke-width="1.6" />
    </g>
    <!-- Bold compact badge top-center -->
    <g transform="translate(106, 9)">
      <rect x="0" y="0" width="106" height="24" rx="4" fill="#081A2E" fill-opacity="0.92" stroke="#7AE0FF" stroke-width="1.3" />
      <text x="53" y="16.5" fill="#E0F7FF" font-size="12.8" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.6">OFF LUZON · EEZ</text>
    </g>
  </svg>`;
}

function australiaScene() {
  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ausSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7B1810" />
        <stop offset="48%" stop-color="#DA4E1E" />
        <stop offset="100%" stop-color="#F9B842" />
      </linearGradient>
      <radialGradient id="ausSun" cx="52%" cy="38%" r="46%">
        <stop offset="0%" stop-color="#FFF5BD" />
        <stop offset="42%" stop-color="#FF9B26" stop-opacity="0.9" />
        <stop offset="100%" stop-color="#DA4E1E" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#ausSky)" />
    <rect width="${W}" height="${H}" fill="url(#ausSun)" />
    <!-- Blazing Solar Heat Dome & thermal wave arcs -->
    <circle cx="162" cy="44" r="27" fill="#FFF3B0" />
    <path d="M 88 64 Q 162 12 236 64" fill="none" stroke="#FFF4B8" stroke-width="1.8" stroke-dasharray="6 3" opacity="0.78" />
    <path d="M 66 76 Q 162 -2 258 76" fill="none" stroke="#FFE082" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.58" />
    <!-- Parched South Australian outback plains left -->
    <path d="M 0 92 Q 76 78 156 94 L 156 122 L 0 122 Z" fill="#5C1C11" />
    <!-- Sydney Harbour & Opera House sails right -->
    <rect x="152" y="96" width="166" height="26" fill="#1F364C" />
    <g transform="translate(174, 58)" fill="#FAF2E0" stroke="#4D1A12" stroke-width="1">
      <path d="M 0 38 Q 14 5 34 17 Q 23 26 25 38 Z" />
      <path d="M 25 38 Q 41 0 66 12 Q 52 24 54 38 Z" />
      <path d="M 54 38 Q 68 14 88 21 Q 77 30 78 38 Z" />
      <path d="M 79 38 Q 92 22 108 29 Q 100 34 101 38 Z" />
      <rect x="-4" y="37" width="116" height="5" fill="#3B241E" stroke="none" />
    </g>
    <!-- Crisp Bold Thermometer Plaque left -->
    <g transform="translate(12, 12)">
      <rect x="0" y="0" width="112" height="62" rx="5" fill="#2A0908" fill-opacity="0.93" stroke="#FFB74D" stroke-width="1.6" />
      <rect x="13" y="9" width="8.5" height="33" rx="4" fill="#4D1D1A" stroke="#FFF3D1" stroke-width="1.1" />
      <rect x="15.2" y="13" width="4.2" height="29" fill="#FF3B1F" />
      <circle cx="17.2" cy="46" r="7.5" fill="#FF3B1F" stroke="#FFF3D1" stroke-width="1.2" />
      <text x="33" y="31" fill="#FFE082" font-size="24" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif">44°C+</text>
      <text x="33" y="50" fill="#FFFFFF" font-size="12.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.4">NSW · S. AUS</text>
    </g>
    <!-- Bold Fire Ban Badge top-right -->
    <g transform="translate(216, 12)">
      <rect x="0" y="0" width="90" height="27" rx="4" fill="#B81D18" stroke="#FFF3D1" stroke-width="1.4" />
      <text x="45" y="18.5" fill="#FFFFFF" font-size="12.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.5">TOTAL FIRE BAN</text>
    </g>
  </svg>`;
}

export function renderScene(key) {
  switch (key) {
    case "wallstreet":
      return wallstreetScene();
    case "europe":
      return europeScene();
    case "jerusalem":
      return jerusalemScene();
    case "gambia":
      return gambiaScene();
    case "southchinasea":
      return southChinaSeaScene();
    case "australia":
      return australiaScene();
    default:
      throw new Error(`Unknown scene key: ${key}`);
  }
}
