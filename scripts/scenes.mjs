// Six bespoke wide illustrated editorial scenes (314x114) for Sunday, 6 December 2026.

const W = 314;
const H = 114;

function wallstreetScene() {
  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="wsSky" x1="0" y1="0" x2="1" y2="0.8">
        <stop offset="0%" stop-color="#071525" />
        <stop offset="58%" stop-color="#0D2C42" />
        <stop offset="100%" stop-color="#1E4B5A" />
      </linearGradient>
      <radialGradient id="wsDawn" cx="92%" cy="74%" r="48%">
        <stop offset="0%" stop-color="#F6C85F" stop-opacity="0.72" />
        <stop offset="55%" stop-color="#E58F35" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#0D2C42" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="wsArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#28E0C2" stop-opacity="0.38" />
        <stop offset="100%" stop-color="#28E0C2" stop-opacity="0.02" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#wsSky)" />
    <rect width="${W}" height="${H}" fill="url(#wsDawn)" />
    <!-- Crescent moon & stars over NYC night -->
    <circle cx="24" cy="20" r="7" fill="#F9E3A1" />
    <circle cx="27" cy="18" r="6" fill="#081A2C" />
    <circle cx="52" cy="14" r="1.2" fill="#E6F4F1" opacity="0.8" />
    <circle cx="88" cy="18" r="1" fill="#E6F4F1" opacity="0.65" />
    <circle cx="122" cy="11" r="1.3" fill="#F9E3A1" opacity="0.75" />
    <!-- Subtle grid behind chart -->
    <line x1="0" y1="36" x2="${W}" y2="36" stroke="#4CA6B8" stroke-opacity="0.16" stroke-width="0.8" />
    <line x1="0" y1="62" x2="${W}" y2="62" stroke="#4CA6B8" stroke-opacity="0.16" stroke-width="0.8" />
    <line x1="0" y1="88" x2="${W}" y2="88" stroke="#4CA6B8" stroke-opacity="0.16" stroke-width="0.8" />
    <!-- Manhattan skyline left + NYSE portico -->
    <g fill="#0A1E30">
      <rect x="6" y="48" width="16" height="66" />
      <polygon points="36,12 40,12 43,114 33,114" fill="#102C45" />
      <line x1="38" y1="3" x2="38" y2="12" stroke="#9EE6DC" stroke-width="1.4" />
      <rect x="24" y="42" width="12" height="72" />
      <rect x="46" y="34" width="18" height="80" />
      <rect x="67" y="54" width="14" height="60" />
    </g>
    <!-- Glowing skyscraper windows -->
    <g fill="#F4C95D" opacity="0.72">
      <rect x="10" y="54" width="3" height="3" /><rect x="15" y="54" width="3" height="3" />
      <rect x="10" y="62" width="3" height="3" /><rect x="15" y="70" width="3" height="3" />
      <rect x="50" y="40" width="4" height="3" /><rect x="56" y="40" width="4" height="3" />
      <rect x="50" y="48" width="4" height="3" /><rect x="56" y="56" width="4" height="3" />
      <rect x="50" y="64" width="4" height="3" />
    </g>
    <!-- Classical NYSE facade centerpiece left-mid -->
    <g transform="translate(80, 56)">
      <polygon points="0,12 36,0 72,12" fill="#D5C8AE" stroke="#0C2236" stroke-width="1" />
      <rect x="2" y="12" width="68" height="4" fill="#EFE4CC" />
      <rect x="4" y="16" width="64" height="42" fill="#122E46" />
      <g fill="#E5D9BE">
        <rect x="8" y="16" width="5" height="38" />
        <rect x="20" y="16" width="5" height="38" />
        <rect x="33" y="16" width="5" height="38" />
        <rect x="46" y="16" width="5" height="38" />
        <rect x="58" y="16" width="5" height="38" />
      </g>
      <rect x="0" y="53" width="72" height="5" fill="#C7B89A" />
    </g>
    <!-- Rising Asia skyline glow on right (Tokyo Tower / Marina Bay silhouette) -->
    <g fill="#122B3B" opacity="0.82">
      <rect x="252" y="62" width="12" height="52" />
      <rect x="268" y="52" width="14" height="62" />
      <polygon points="294,40 301,114 287,114" />
      <rect x="242" y="72" width="8" height="42" />
    </g>
    <!-- Luminous overnight candlestick / pulse curve -->
    <path d="M 118 96 L 142 84 L 164 88 L 190 66 L 214 71 L 242 46 L 268 51 L 298 30 L 314 24 L 314 114 L 118 114 Z" fill="url(#wsArea)" />
    <polyline points="118,96 142,84 164,88 190,66 214,71 242,46 268,51 298,30 314,24" fill="none" stroke="#36F1CD" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
    <!-- Candlestick accents -->
    <g stroke-width="1.3">
      <line x1="164" y1="78" x2="164" y2="96" stroke="#F4C95D" /><rect x="161" y="82" width="6" height="9" fill="#F4C95D" />
      <line x1="190" y1="56" x2="190" y2="76" stroke="#36F1CD" /><rect x="187" y="61" width="6" height="10" fill="#36F1CD" />
      <line x1="214" y1="62" x2="214" y2="80" stroke="#F4C95D" /><rect x="211" y="66" width="6" height="8" fill="#F4C95D" />
      <line x1="242" y1="38" x2="242" y2="58" stroke="#36F1CD" /><rect x="239" y="42" width="6" height="11" fill="#36F1CD" />
    </g>
    <!-- Crisp 23/5 badge -->
    <g transform="translate(178, 8)">
      <rect x="0" y="0" width="126" height="24" rx="4" fill="#071929" fill-opacity="0.92" stroke="#36F1CD" stroke-width="1.3" />
      <text x="10" y="16" fill="#36F1CD" font-size="13.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.6">23/5</text>
      <text x="45" y="15.5" fill="#F6F1E5" font-size="10.2" font-weight="700" font-family="'Inter','DejaVu Sans',sans-serif">9 PM ET START</text>
    </g>
    <!-- Bottom time ribbon -->
    <rect x="0" y="97" width="${W}" height="17" fill="#071624" fill-opacity="0.9" />
    <text x="10" y="109" fill="#F4C95D" font-size="10.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.6">NYC 9 PM ET  ──▶  OVERNIGHT SESSION  ──▶  TOKYO · HK · SG</text>
  </svg>`;
}

function jerusalemScene() {
  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="jerSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#10213D" />
        <stop offset="56%" stop-color="#284A7A" />
        <stop offset="100%" stop-color="#C98A54" />
      </linearGradient>
      <linearGradient id="stoneGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F2E4C6" />
        <stop offset="100%" stop-color="#CBB389" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#jerSky)" />
    <!-- Soft sunset hills of Jerusalem -->
    <path d="M0,90 Q64,74 140,86 T314,82 L314,114 L0,114 Z" fill="#2A3548" />
    <!-- Knesset architectural facade (left/center) -->
    <g transform="translate(14, 38)">
      <!-- Upper overhanging limestone roof slab -->
      <rect x="0" y="0" width="154" height="12" fill="url(#stoneGrad)" stroke="#5C4D38" stroke-width="0.9" />
      <!-- Recessed dark glass gallery & tall colonnade pillars -->
      <rect x="6" y="12" width="142" height="36" fill="#172A44" />
      <g fill="#F6B856" opacity="0.72">
        <rect x="14" y="17" width="126" height="5" />
        <rect x="14" y="27" width="126" height="5" />
        <rect x="14" y="37" width="126" height="5" />
      </g>
      <g fill="#E9D7B3">
        <rect x="10" y="12" width="6" height="38" />
        <rect x="26" y="12" width="6" height="38" />
        <rect x="42" y="12" width="6" height="38" />
        <rect x="58" y="12" width="6" height="38" />
        <rect x="74" y="12" width="6" height="38" />
        <rect x="90" y="12" width="6" height="38" />
        <rect x="106" y="12" width="6" height="38" />
        <rect x="122" y="12" width="6" height="38" />
        <rect x="138" y="12" width="6" height="38" />
      </g>
      <!-- Stone plaza plinth -->
      <rect x="-4" y="48" width="162" height="10" fill="#BFA982" />
      <rect x="-8" y="58" width="170" height="8" fill="#927D5B" />
    </g>
    <!-- Right panel: Mandate Deadline Clock + Knesset Seat Hemicycle -->
    <g transform="translate(174, 8)">
      <rect x="0" y="0" width="132" height="84" rx="5" fill="#0B192C" fill-opacity="0.92" stroke="#C69236" stroke-width="1.3" />
      <!-- Clock dial nearing midnight -->
      <circle cx="28" cy="29" r="18" fill="#152B49" stroke="#F4C95D" stroke-width="1.8" />
      <line x1="28" y1="13" x2="28" y2="16" stroke="#F4C95D" stroke-width="1.4" />
      <line x1="44" y1="29" x2="41" y2="29" stroke="#F4C95D" stroke-width="1.2" />
      <line x1="28" y1="45" x2="28" y2="42" stroke="#F4C95D" stroke-width="1.2" />
      <line x1="12" y1="29" x2="15" y2="29" stroke="#F4C95D" stroke-width="1.2" />
      <!-- Hands at 11:55 -->
      <line x1="28" y1="29" x2="25" y2="18" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" />
      <line x1="28" y1="29" x2="22" y2="15" stroke="#FF4D5A" stroke-width="1.8" stroke-linecap="round" />
      <circle cx="28" cy="29" r="2.2" fill="#F4C95D" />
      <text x="53" y="21" fill="#F4C95D" font-size="12" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.4">28-DAY</text>
      <text x="53" y="34.5" fill="#FFFFFF" font-size="12" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.4">DEADLINE</text>
      <text x="53" y="47.5" fill="#FF6B74" font-size="9.6" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif">EXPIRES DEC 6</text>
      <!-- Mini Knesset coalition bar -->
      <rect x="10" y="56" width="112" height="9" rx="3" fill="#1E3859" />
      <rect x="10" y="56" width="52" height="9" rx="3" fill="#4DA8DA" />
      <rect x="63" y="56" width="13" height="9" fill="#F4C95D" />
      <line x1="68" y1="53" x2="68" y2="68" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="2 1" />
      <text x="10" y="78" fill="#E3ECF5" font-size="9.2" font-weight="700" font-family="'Inter','DejaVu Sans',sans-serif">47 CORE · 54 w/ UTJ</text>
    </g>
    <!-- Bottom ribbon -->
    <rect x="0" y="97" width="${W}" height="17" fill="#0A1728" fill-opacity="0.92" />
    <text x="10" y="109" fill="#F4E9CE" font-size="10.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.6">KNESSET · EISENKOT VOWS NO EXTENSION · UTJ TALKS</text>
  </svg>`;
}

function dohaScene() {
  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dohaSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E1B3A" />
        <stop offset="55%" stop-color="#6B3746" />
        <stop offset="100%" stop-color="#DF9A57" />
      </linearGradient>
      <linearGradient id="dohaSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#193A52" />
        <stop offset="100%" stop-color="#0B1E2E" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#dohaSky)" />
    <!-- Glowing sunset disc over Doha Bay -->
    <circle cx="158" cy="70" r="34" fill="#FBD685" opacity="0.44" />
    <!-- Doha West Bay skyline silhouettes with warm window accents -->
    <g fill="#191E33">
      <!-- Sheraton Grand pyramid (venue!) -->
      <polygon points="14,74 42,32 70,74" fill="#26314F" />
      <line x1="42" y1="32" x2="42" y2="74" stroke="#F4C95D" stroke-width="1.1" opacity="0.75" />
      <line x1="28" y1="53" x2="56" y2="53" stroke="#F4C95D" stroke-width="0.9" opacity="0.55" />
      <!-- Burj Doha cylindrical tower -->
      <path d="M80,74 L80,26 Q89,14 98,26 L98,74 Z" fill="#1F2B47" />
      <line x1="89" y1="22" x2="89" y2="74" stroke="#F4C95D" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.55" />
      <!-- Tornado Tower hyperbolic curve -->
      <path d="M107,74 Q113,50 107,32 L123,32 Q117,50 123,74 Z" fill="#243050" />
      <!-- Skyline right -->
      <rect x="220" y="34" width="15" height="40" fill="#202A45" />
      <rect x="239" y="22" width="17" height="52" fill="#1A243C" />
      <rect x="260" y="38" width="14" height="36" fill="#232E4B" />
      <rect x="278" y="28" width="18" height="46" fill="#1C263F" />
    </g>
    <g fill="#F4C95D" opacity="0.65">
      <rect x="243" y="28" width="3" height="3" /><rect x="249" y="28" width="3" height="3" />
      <rect x="243" y="36" width="3" height="3" /><rect x="249" y="44" width="3" height="3" />
      <rect x="282" y="34" width="3" height="3" /><rect x="288" y="42" width="3" height="3" />
    </g>
    <!-- Arabian Gulf bay water & bright golden reflections -->
    <rect x="0" y="74" width="${W}" height="23" fill="url(#dohaSea)" />
    <line x1="28" y1="81" x2="114" y2="81" stroke="#F4C95D" stroke-width="1.3" opacity="0.6" />
    <line x1="210" y1="85" x2="294" y2="85" stroke="#F4C95D" stroke-width="1.3" opacity="0.55" />
    <!-- Top crisp summit badge -->
    <g transform="translate(104, 7)">
      <rect x="0" y="0" width="106" height="22" rx="3.5" fill="#0B192C" fill-opacity="0.94" stroke="#F4C95D" stroke-width="1.3" />
      <text x="53" y="15" fill="#F4C95D" font-size="12.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.7">24TH DOHA FORUM</text>
    </g>
    <!-- Illuminated Summit Forum Arc & Podium Centerpiece -->
    <g transform="translate(157, 64)">
      <!-- Orbital diplomacy / AI governance rings cleanly below badge -->
      <ellipse cx="0" cy="-12" rx="48" ry="13" fill="none" stroke="#F4C95D" stroke-width="1.15" stroke-dasharray="3 3" opacity="0.82" />
      <ellipse cx="0" cy="-12" rx="33" ry="9" fill="none" stroke="#7AE5D8" stroke-width="1.15" opacity="0.84" />
      <!-- Diplomatic table arc -->
      <path d="M -56 26 A 56 25 0 0 1 56 26 L 40 26 A 40 16 0 0 0 -40 26 Z" fill="#F5E9CE" stroke="#102136" stroke-width="1.2" />
      <!-- Central podium emblem -->
      <rect x="-12" y="13" width="24" height="13" rx="2" fill="#112640" stroke="#F4C95D" stroke-width="1" />
      <text x="0" y="22.5" fill="#F4C95D" font-size="7.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">UN · EU</text>
      <!-- Delegate nodes around semicircle -->
      <circle cx="-44" cy="14" r="4.6" fill="#2E6F95" stroke="#FFF" stroke-width="1.1" />
      <circle cx="-24" cy="4" r="4.6" fill="#C84B1C" stroke="#FFF" stroke-width="1.1" />
      <circle cx="0" cy="0" r="5.2" fill="#F4C95D" stroke="#FFF" stroke-width="1.3" />
      <circle cx="24" cy="4" r="4.6" fill="#2D6A4F" stroke="#FFF" stroke-width="1.1" />
      <circle cx="44" cy="14" r="4.6" fill="#4DA8DA" stroke="#FFF" stroke-width="1.1" />
    </g>
    <!-- Bottom ribbon -->
    <rect x="0" y="97" width="${W}" height="17" fill="#0D1829" fill-opacity="0.93" />
    <text x="10" y="109" fill="#F4E9CE" font-size="10.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.6">DAY 2 CLOSES · MEDIATION · GAZA · AI SOVEREIGNTY</text>
  </svg>`;
}

function gambiaScene() {
  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gamSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#193A32" />
        <stop offset="58%" stop-color="#2E6B53" />
        <stop offset="100%" stop-color="#E0A14A" />
      </linearGradient>
      <linearGradient id="drumRed" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#8C1D28" /><stop offset="45%" stop-color="#D63B47" /><stop offset="100%" stop-color="#761620" />
      </linearGradient>
      <linearGradient id="drumBlue" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#123C73" /><stop offset="45%" stop-color="#2D6FC4" /><stop offset="100%" stop-color="#0E2E59" />
      </linearGradient>
      <linearGradient id="drumGreen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#175235" /><stop offset="45%" stop-color="#2F8E5B" /><stop offset="100%" stop-color="#124029" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#gamSky)" />
    <!-- Warm Banjul horizon + Arch 22 silhouette left -->
    <rect x="0" y="76" width="${W}" height="24" fill="#17322A" />
    <g transform="translate(14, 34)" fill="#162E27" opacity="0.88">
      <rect x="0" y="10" width="12" height="38" />
      <rect x="34" y="10" width="12" height="38" />
      <path d="M -3 10 Q 23 -6 49 10 L 49 18 L -3 18 Z" />
      <rect x="12" y="18" width="22" height="7" />
    </g>
    <!-- Palm silhouette -->
    <g stroke="#112620" stroke-width="2" fill="none">
      <path d="M 288 86 Q 284 62 292 42" />
      <path d="M 292 42 Q 274 36 268 46" />
      <path d="M 292 42 Q 286 28 298 28" />
      <path d="M 292 42 Q 308 36 312 48" />
    </g>
    <!-- Iconic Gambian Metal Ballot Drums (center) -->
    <g transform="translate(76, 38)">
      <!-- Left drum (Red) -->
      <rect x="0" y="14" width="38" height="44" rx="4" fill="url(#drumRed)" stroke="#F4E9CE" stroke-width="1" />
      <ellipse cx="19" cy="14" rx="19" ry="5" fill="#E8646E" stroke="#F4E9CE" stroke-width="0.9" />
      <rect x="15" y="7" width="8" height="7" fill="#D5D9DE" />
      <!-- Center drum (Blue, active marble drop) -->
      <rect x="52" y="10" width="42" height="48" rx="4" fill="url(#drumBlue)" stroke="#FFFDF8" stroke-width="1.3" />
      <ellipse cx="73" cy="10" rx="21" ry="5.5" fill="#5B9AE6" stroke="#FFFDF8" stroke-width="1" />
      <rect x="68" y="2" width="10" height="8" fill="#E9EEF2" />
      <!-- Gleaming glass voting marbles falling into funnel -->
      <circle cx="73" cy="-9" r="5.5" fill="#F9E076" stroke="#FFFFFF" stroke-width="1.3" />
      <circle cx="71.5" cy="-10.5" r="1.8" fill="#FFFFFF" opacity="0.9" />
      <path d="M 73 -2 L 73 2" stroke="#F9E076" stroke-width="1.5" stroke-dasharray="2 1" />
      <!-- Right drum (Green) -->
      <rect x="108" y="14" width="38" height="44" rx="4" fill="url(#drumGreen)" stroke="#F4E9CE" stroke-width="1" />
      <ellipse cx="127" cy="14" rx="19" ry="5" fill="#54B57E" stroke="#F4E9CE" stroke-width="0.9" />
      <rect x="123" y="7" width="8" height="7" fill="#D5D9DE" />
    </g>
    <!-- Crisp IEC Tally Card (top-right) -->
    <g transform="translate(208, 8)">
      <rect x="0" y="0" width="98" height="39" rx="4" fill="#0B1F19" fill-opacity="0.94" stroke="#F4C95D" stroke-width="1.3" />
      <text x="49" y="16.5" fill="#F4C95D" font-size="12.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle">53 DISTRICTS</text>
      <text x="49" y="31" fill="#FFFFFF" font-size="9.8" font-weight="700" font-family="'Inter','DejaVu Sans',sans-serif" text-anchor="middle">1.1M+ VOTERS</text>
    </g>
    <!-- Bottom ribbon -->
    <rect x="0" y="97" width="${W}" height="17" fill="#0A1B16" fill-opacity="0.93" />
    <text x="10" y="109" fill="#F4E9CE" font-size="10.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.6">IEC TALLYING MARBLE BALLOTS · RESULT DUE DEC 6</text>
  </svg>`;
}

function australiaScene() {
  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ausSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7B1912" />
        <stop offset="48%" stop-color="#D94E1F" />
        <stop offset="100%" stop-color="#F7B13E" />
      </linearGradient>
      <radialGradient id="ausSun" cx="50%" cy="38%" r="44%">
        <stop offset="0%" stop-color="#FFF4B8" />
        <stop offset="42%" stop-color="#FF9B26" stop-opacity="0.88" />
        <stop offset="100%" stop-color="#D94E1F" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#ausSky)" />
    <rect width="${W}" height="${H}" fill="url(#ausSun)" />
    <!-- Blazing Heat Dome Sun & shimmering heat waves -->
    <circle cx="154" cy="40" r="24" fill="#FFF3B0" />
    <path d="M 86 58 Q 154 14 222 58" fill="none" stroke="#FFF4B8" stroke-width="1.5" stroke-dasharray="5 3" opacity="0.72" />
    <path d="M 68 68 Q 154 2 240 68" fill="none" stroke="#FFE082" stroke-width="1.1" stroke-dasharray="4 4" opacity="0.55" />
    <!-- Parched South Australia red-ochre plains (left) -->
    <path d="M 0 82 Q 70 72 152 84 L 152 100 L 0 100 Z" fill="#5A1C12" />
    <!-- Sydney Harbour water & Opera House sails (right) -->
    <rect x="150" y="84" width="164" height="16" fill="#23374B" />
    <g transform="translate(174, 52)" fill="#F9F1DF" stroke="#4D1A12" stroke-width="0.9">
      <path d="M 0 32 Q 12 4 30 14 Q 20 22 22 32 Z" />
      <path d="M 22 32 Q 36 0 58 10 Q 46 21 48 32 Z" />
      <path d="M 48 32 Q 60 12 78 18 Q 68 25 69 32 Z" />
      <path d="M 70 32 Q 82 18 96 24 Q 88 28 89 32 Z" />
      <rect x="-4" y="31" width="104" height="4" fill="#3B241E" stroke="none" />
    </g>
    <!-- Crisp Thermometer + Extreme Heat Gauge (left) -->
    <g transform="translate(10, 9)">
      <rect x="0" y="0" width="124" height="63" rx="4" fill="#2A0908" fill-opacity="0.92" stroke="#FFB74D" stroke-width="1.35" />
      <!-- Thermometer tube -->
      <rect x="14" y="9" width="8" height="34" rx="4" fill="#4D1D1A" stroke="#FFF3D1" stroke-width="1" />
      <rect x="16" y="13" width="4" height="30" fill="#FF3B1F" />
      <circle cx="18" cy="46" r="7" fill="#FF3B1F" stroke="#FFF3D1" stroke-width="1.1" />
      <text x="32" y="26" fill="#FFE082" font-size="20" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif">44°C+</text>
      <text x="32" y="40.5" fill="#FFFFFF" font-size="9.8" font-weight="700" font-family="'Inter','DejaVu Sans',sans-serif">S. AUSTRALIA</text>
      <text x="32" y="54" fill="#FFE0B2" font-size="9.8" font-weight="700" font-family="'Inter','DejaVu Sans',sans-serif">39°C W. SYDNEY</text>
    </g>
    <!-- Total Fire Ban badge (top-right) -->
    <g transform="translate(220, 9)">
      <rect x="0" y="0" width="84" height="25" rx="3" fill="#B81D18" stroke="#FFF3D1" stroke-width="1.2" />
      <text x="42" y="16.5" fill="#FFFFFF" font-size="10.6" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" text-anchor="middle" letter-spacing="0.5">TOTAL FIRE BAN</text>
    </g>
    <!-- Bottom ribbon -->
    <rect x="0" y="97" width="${W}" height="17" fill="#2B0B08" fill-opacity="0.94" />
    <text x="10" y="109" fill="#FFE8B6" font-size="10.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.6">BOM EXTREME HEATWAVE WARNINGS · NSW &amp; S. AUSTRALIA</text>
  </svg>`;
}

function abudhabiScene() {
  return `
  <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="f1Sky" x1="0" y1="0" x2="1" y2="0.8">
        <stop offset="0%" stop-color="#0A1328" />
        <stop offset="52%" stop-color="#2B1C4A" />
        <stop offset="100%" stop-color="#6B1E47" />
      </linearGradient>
      <linearGradient id="yasGlow" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#30E3CA" />
        <stop offset="50%" stop-color="#6A7BFF" />
        <stop offset="100%" stop-color="#FF3D7F" />
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#f1Sky)" />
    <!-- Yas Marina iconic illuminated W Hotel lattice canopy -->
    <path d="M 38 64 Q 157 12 276 64" fill="none" stroke="url(#yasGlow)" stroke-width="4.5" opacity="0.9" />
    <path d="M 54 64 Q 157 22 260 64" fill="none" stroke="#9EE6FF" stroke-width="1.3" stroke-dasharray="6 4" opacity="0.72" />
    <!-- Floodlight towers & beams -->
    <polygon points="22,64 110,16 128,16 42,64" fill="#FFFFFF" opacity="0.08" />
    <polygon points="292,64 204,16 186,16 272,64" fill="#FFFFFF" opacity="0.08" />
    <!-- Track asphalt & red-white Yas curbs -->
    <rect x="0" y="62" width="${W}" height="38" fill="#181F2D" />
    <g>
      <rect x="0" y="62" width="18" height="4" fill="#D92638" />
      <rect x="18" y="62" width="18" height="4" fill="#F4F4F6" />
      <rect x="36" y="62" width="18" height="4" fill="#D92638" />
      <rect x="54" y="62" width="18" height="4" fill="#F4F4F6" />
      <rect x="72" y="62" width="18" height="4" fill="#D92638" />
      <rect x="90" y="62" width="18" height="4" fill="#F4F4F6" />
      <rect x="108" y="62" width="18" height="4" fill="#D92638" />
      <rect x="126" y="62" width="18" height="4" fill="#F4F4F6" />
      <rect x="144" y="62" width="18" height="4" fill="#D92638" />
      <rect x="162" y="62" width="18" height="4" fill="#F4F4F6" />
      <rect x="180" y="62" width="18" height="4" fill="#D92638" />
      <rect x="198" y="62" width="18" height="4" fill="#F4F4F6" />
      <rect x="216" y="62" width="18" height="4" fill="#D92638" />
      <rect x="234" y="62" width="18" height="4" fill="#F4F4F6" />
      <rect x="252" y="62" width="18" height="4" fill="#D92638" />
      <rect x="270" y="62" width="18" height="4" fill="#F4F4F6" />
      <rect x="288" y="62" width="26" height="4" fill="#D92638" />
    </g>
    <!-- Starting grid lines & speed streaks -->
    <line x1="20" y1="84" x2="108" y2="84" stroke="#FF4B5C" stroke-width="1.4" opacity="0.6" />
    <line x1="8" y1="76" x2="88" y2="76" stroke="#30E3CA" stroke-width="1.2" opacity="0.55" />
    <!-- P2 Mercedes F1 Car (Silver/Teal - Antonelli) -->
    <g transform="translate(82, 68)">
      <path d="M 0 11 L 12 6 L 44 6 L 56 10 L 70 11 L 70 14 L 0 14 Z" fill="#C9D3DC" stroke="#0B1320" stroke-width="0.8" />
      <rect x="16" y="9" width="28" height="2.4" fill="#00D2BE" />
      <rect x="2" y="4" width="6" height="6" fill="#1C2636" />
      <circle cx="14" cy="14" r="5" fill="#0C1018" stroke="#00D2BE" stroke-width="1.4" />
      <circle cx="56" cy="14" r="5" fill="#0C1018" stroke="#00D2BE" stroke-width="1.4" />
    </g>
    <!-- P1 Red Bull F1 Car (Deep Navy/Crimson/Gold - Hadjar Pole!) -->
    <g transform="translate(174, 73)">
      <path d="M 0 12 L 15 5 L 54 5 L 70 10 L 86 11 L 86 15 L 0 15 Z" fill="#16234B" stroke="#0A1024" stroke-width="0.9" />
      <path d="M 24 6 L 50 6 L 46 11 L 26 11 Z" fill="#E62B3B" />
      <polygon points="74,10 86,11 84,14 72,13" fill="#F9C74F" />
      <rect x="2" y="3" width="7" height="7" fill="#E62B3B" />
      <circle cx="17" cy="15" r="5.6" fill="#0B0F17" stroke="#F9C74F" stroke-width="1.5" />
      <circle cx="68" cy="15" r="5.6" fill="#0B0F17" stroke="#F9C74F" stroke-width="1.5" />
    </g>
    <!-- Starting Gantry 5 Red Lights + Pole Card -->
    <g transform="translate(12, 8)">
      <rect x="0" y="0" width="126" height="44" rx="4" fill="#0A1224" fill-opacity="0.92" stroke="#E63946" stroke-width="1.2" />
      <g transform="translate(10, 7)">
        <circle cx="5" cy="5" r="3.6" fill="#FF2A3B" />
        <circle cx="16" cy="5" r="3.6" fill="#FF2A3B" />
        <circle cx="27" cy="5" r="3.6" fill="#FF2A3B" />
        <circle cx="38" cy="5" r="3.6" fill="#FF2A3B" />
        <circle cx="49" cy="5" r="3.6" fill="#FF2A3B" />
        <text x="61" y="8.5" fill="#F9C74F" font-size="9.5" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif">FINALE</text>
      </g>
      <text x="10" y="28" fill="#FFFFFF" font-size="10.2" font-weight="800" font-family="'Inter','DejaVu Sans',sans-serif">P1 HADJAR (1:23.956)</text>
      <text x="10" y="40" fill="#80EDE0" font-size="9.3" font-weight="700" font-family="'Inter','DejaVu Sans',sans-serif">P2 ANTONELLI · P3 TIE</text>
    </g>
    <!-- Checkered flag accent top-right -->
    <g transform="translate(274, 10)" opacity="0.92">
      <rect x="0" y="0" width="8" height="8" fill="#FFFFFF" /><rect x="8" y="0" width="8" height="8" fill="#111" /><rect x="16" y="0" width="8" height="8" fill="#FFFFFF" /><rect x="24" y="0" width="8" height="8" fill="#111" />
      <rect x="0" y="8" width="8" height="8" fill="#111" /><rect x="8" y="8" width="8" height="8" fill="#FFFFFF" /><rect x="16" y="8" width="8" height="8" fill="#111" /><rect x="24" y="8" width="8" height="8" fill="#FFFFFF" />
    </g>
    <!-- Bottom ribbon -->
    <rect x="0" y="97" width="${W}" height="17" fill="#0B1120" fill-opacity="0.94" />
    <text x="10" y="109" fill="#F4E9CE" font-size="10.2" font-weight="800" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.6">2026 F1 SEASON FINALE · YAS MARINA · RED BULL VS MCLAREN</text>
  </svg>`;
}

export function renderScene(key) {
  switch (key) {
    case "wallstreet":
      return wallstreetScene();
    case "jerusalem":
      return jerusalemScene();
    case "doha":
      return dohaScene();
    case "gambia":
      return gambiaScene();
    case "australia":
      return australiaScene();
    case "abudhabi":
      return abudhabiScene();
    default:
      throw new Error(`Unknown scene key: ${key}`);
  }
}
