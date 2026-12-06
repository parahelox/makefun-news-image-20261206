// Edition 8: 13 bespoke editorial SVG scenes:
// 3 hero scenes (328x82) + 10 feature scenes (194x52), crisp high-contrast daylight/twilight palettes.

export function renderHeroScene(key) {
  switch (key) {
    case "hormuz":
      return `
      <svg viewBox="0 0 328 82" width="328" height="82" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="hzSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#192B42"/>
            <stop offset="56%" stop-color="#4B4654"/>
            <stop offset="100%" stop-color="#C87547"/>
          </linearGradient>
          <linearGradient id="hzSea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1D3A54"/>
            <stop offset="100%" stop-color="#0D1E32"/>
          </linearGradient>
        </defs>
        <rect width="328" height="55" fill="url(#hzSky)"/>
        <rect y="55" width="328" height="27" fill="url(#hzSea)"/>
        <path d="M0 55 L28 39 L60 46 L94 35 L134 48 L170 42 L208 55 Z" fill="#2A3244" opacity="0.72"/>
        <!-- Riyadh skyline + drone intercept reticle -->
        <g opacity="0.92">
          <rect x="262" y="32" width="12" height="23" fill="#18273A"/>
          <path d="M282 55 L289 17 L296 55 Z" fill="#18273A"/>
          <circle cx="289" cy="28" r="2.8" fill="#F6C86E"/>
          <rect x="302" y="36" width="14" height="19" fill="#18273A"/>
          <path d="M220 24 Q254 7 286 17" fill="none" stroke="#F4D37E" stroke-width="1.4" stroke-dasharray="3 2.5"/>
          <circle cx="268" cy="13" r="5.8" fill="none" stroke="#F45D48" stroke-width="1.3"/>
          <circle cx="268" cy="13" r="2.4" fill="#FFE082"/>
          <line x1="261" y1="13" x2="275" y2="13" stroke="#F45D48" stroke-width="1"/>
          <line x1="268" y1="6" x2="268" y2="20" stroke="#F45D48" stroke-width="1"/>
        </g>
        <!-- Smoke plumes -->
        <g fill="#262830" opacity="0.72">
          <circle cx="48" cy="30" r="9"/><circle cx="58" cy="22" r="11"/><circle cx="69" cy="16" r="11"/>
          <circle cx="114" cy="26" r="10"/><circle cx="126" cy="18" r="11"/><circle cx="139" cy="13" r="10"/>
          <circle cx="182" cy="31" r="8"/><circle cx="192" cy="23" r="9"/>
        </g>
        <!-- 5 Tankers -->
        <g>
          <path d="M18 63 L76 63 L82 56 L22 56 Z" fill="#162230"/>
          <rect x="26" y="50" width="10" height="6" fill="#2A3A4E"/>
          <path d="M44 56 Q49 39 56 48 Q61 36 65 56 Z" fill="#E84A27"/>
          <path d="M48 56 Q52 44 56 51 Q59 43 62 56 Z" fill="#FFD166"/>
          <path d="M88 65 L156 65 L163 57 L93 57 Z" fill="#121C29"/>
          <rect x="98" y="49" width="13" height="8" fill="#2B3E54"/>
          <path d="M116 57 Q122 36 131 46 Q138 33 144 57 Z" fill="#E84A27"/>
          <path d="M121 57 Q126 43 131 50 Q136 42 140 57 Z" fill="#FFE07D"/>
          <path d="M166 61 L214 61 L218 55 L170 55 Z" fill="#1D2B3D"/>
          <rect x="172" y="50" width="8" height="5" fill="#32465C"/>
          <path d="M185 55 Q190 42 196 48 Q200 40 203 55 Z" fill="#F05A28"/>
          <path d="M189 55 Q192 46 196 50 Q198 45 200 55 Z" fill="#FFD166"/>
          <path d="M68 55 L95 55 L97 51 L70 51 Z" fill="#253447"/>
          <path d="M77 51 Q81 43 85 51 Z" fill="#F27A3A"/>
          <path d="M222 58 L252 58 L255 53 L225 53 Z" fill="#253447"/>
          <path d="M232 53 Q236 45 240 53 Z" fill="#F27A3A"/>
        </g>
        <g stroke="#E89E54" stroke-width="1.2" opacity="0.65">
          <line x1="42" y1="68" x2="66" y2="68"/><line x1="112" y1="70" x2="146" y2="70"/>
          <line x1="180" y1="66" x2="206" y2="66"/>
        </g>
      </svg>`;

    case "rekodiq":
      return `
      <svg viewBox="0 0 328 82" width="328" height="82" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rdSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D6E6F2"/>
            <stop offset="65%" stop-color="#F1DFC4"/>
            <stop offset="100%" stop-color="#E8BE8A"/>
          </linearGradient>
        </defs>
        <rect width="328" height="82" fill="url(#rdSky)"/>
        <!-- Desert sun -->
        <circle cx="288" cy="20" r="11" fill="#FFF3C4" opacity="0.95"/>
        <!-- Layered Balochistan arid mountain ridges -->
        <path d="M0 58 L46 32 L106 46 L168 24 L236 44 L294 31 L328 43 L328 82 L0 82 Z" fill="#C79E72"/>
        <path d="M0 64 L54 44 L126 56 L192 40 L264 56 L328 46 L328 82 L0 82 Z" fill="#9E6E46"/>
        <!-- Open-pit mine terraced bench lines & headframe derrick -->
        <path d="M18 68 L138 68 L126 60 L30 60 Z" fill="#7D5232"/>
        <path d="M36 60 L120 60 L112 53 L44 53 Z" fill="#633F24"/>
        <!-- Mine processing tower silhouette -->
        <g fill="#2C2826">
          <polygon points="56,54 64,22 72,54"/>
          <rect x="61" y="18" width="6" height="5"/>
          <rect x="78" y="40" width="24" height="14"/>
          <rect x="82" y="34" width="16" height="6"/>
        </g>
        <!-- Rescue helicopter silhouette in flight -->
        <g transform="translate(182, 16)" fill="#1D2D3E">
          <rect x="4" y="0" width="44" height="2" rx="1"/>
          <rect x="24" y="2" width="3" height="5"/>
          <path d="M14 7 Q28 5 38 11 Q39 17 28 18 L12 18 Q8 14 14 7 Z"/>
          <rect x="36" y="10" width="20" height="3"/>
          <rect x="54" y="6" width="2.5" height="9"/>
          <rect x="14" y="19" width="22" height="1.8"/>
          <rect x="18" y="9" width="10" height="4.5" rx="1" fill="#A9CCE3"/>
        </g>
        <!-- Evacuation convoy & camp compound on right -->
        <g fill="#3A2A20">
          <rect x="220" y="58" width="24" height="8" rx="1.5"/>
          <rect x="250" y="58" width="24" height="8" rx="1.5"/>
          <rect x="282" y="56" width="26" height="10" rx="1.5"/>
          <circle cx="226" cy="67" r="2.2"/><circle cx="238" cy="67" r="2.2"/>
          <circle cx="256" cy="67" r="2.2"/><circle cx="268" cy="67" r="2.2"/>
        </g>
        <text x="30" y="15" font-size="7.2" font-weight="800" fill="#5A3921" font-family="'Inter','DejaVu Sans',sans-serif">CHAGAI · COPPER-GOLD SITE</text>
      </svg>`;

    case "bitcoin":
      return `
      <svg viewBox="0 0 328 82" width="328" height="82" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="btBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#131F30"/>
            <stop offset="100%" stop-color="#271822"/>
          </linearGradient>
        </defs>
        <rect width="328" height="82" fill="url(#btBg)"/>
        <!-- Subtle chart grid -->
        <g stroke="#FFFFFF" stroke-opacity="0.1" stroke-width="0.7">
          <line x1="0" y1="20" x2="328" y2="20"/><line x1="0" y1="42" x2="328" y2="42"/><line x1="0" y1="64" x2="328" y2="64"/>
          <line x1="82" y1="0" x2="82" y2="82"/><line x1="164" y1="0" x2="164" y2="82"/><line x1="246" y1="0" x2="246" y2="82"/>
        </g>
        <!-- Crimson waterfall sell-off bars & plunge line -->
        <g opacity="0.88">
          <rect x="34" y="18" width="14" height="10" fill="#D94B43"/>
          <rect x="54" y="21" width="14" height="13" fill="#D94B43"/>
          <rect x="74" y="26" width="14" height="16" fill="#C82829"/>
          <rect x="94" y="34" width="14" height="18" fill="#B81D24"/>
          <rect x="114" y="42" width="14" height="18" fill="#B81D24"/>
          <rect x="134" y="48" width="14" height="16" fill="#A0161C"/>
          <rect x="154" y="54" width="14" height="12" fill="#E06D3B"/>
          <rect x="174" y="51" width="14" height="11" fill="#39B58A"/>
        </g>
        <polyline points="26,18 41,22 61,27 81,33 101,43 121,52 141,59 161,63 181,56 206,57" fill="none" stroke="#FFD166" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="161" cy="63" r="3.6" fill="#FF4D4F" stroke="#FFFFFF" stroke-width="1"/>
        <!-- Right: Bitcoin coin emblem + quantum lock cracked alert -->
        <g transform="translate(226, 12)">
          <circle cx="28" cy="28" r="24" fill="#F29E23" stroke="#FFE08A" stroke-width="2"/>
          <circle cx="28" cy="28" r="19" fill="none" stroke="#B86B0A" stroke-width="1"/>
          <line x1="25" y1="14" x2="25" y2="42" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="31" y1="14" x2="31" y2="42" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
          <text x="28" y="36.5" text-anchor="middle" font-size="24" font-weight="900" fill="#FFFFFF" font-family="'Inter','Liberation Sans',sans-serif">B</text>
          <!-- Quantum orbit ring -->
          <ellipse cx="70" cy="28" rx="18" ry="8" transform="rotate(-32 70 28)" fill="none" stroke="#68C3F5" stroke-width="1.3"/>
          <ellipse cx="70" cy="28" rx="18" ry="8" transform="rotate(32 70 28)" fill="none" stroke="#68C3F5" stroke-width="1.3"/>
          <circle cx="70" cy="28" r="4" fill="#FFE082"/>
        </g>
        <text x="32" y="14" font-size="7.5" font-weight="800" fill="#FFB3AE" font-family="'Inter','DejaVu Sans',sans-serif">$60K → ~$41K FLOOR</text>
        <text x="194" y="14" font-size="7.2" font-weight="800" fill="#9BD7FA" font-family="'Inter','DejaVu Sans',sans-serif">POST-QUANTUM ALERT</text>
      </svg>`;

    default:
      return "";
  }
}

export function renderFeatureScene(key) {
  switch (key) {
    case "gambia":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="52" fill="#F3E5CA"/>
        <rect width="194" height="3" fill="#CE1126"/>
        <rect y="3" width="194" height="2.5" fill="#0C1C8C"/>
        <rect y="5.5" width="194" height="2.5" fill="#3A7728"/>
        <rect y="40" width="194" height="12" fill="#B68B59"/>
        <!-- 3 Ballot Drums -->
        <rect x="26" y="21" width="42" height="22" rx="3" fill="#2A7B76" stroke="#184C49" stroke-width="1"/>
        <rect x="31" y="27" width="32" height="10" rx="1.5" fill="#FFFDF8"/>
        <text x="47" y="34.5" text-anchor="middle" font-size="6.4" font-weight="800" fill="#184C49" font-family="'Barlow Condensed',sans-serif">BARROW</text>
        <rect x="76" y="21" width="42" height="22" rx="3" fill="#D48B22" stroke="#85510C" stroke-width="1"/>
        <rect x="81" y="27" width="32" height="10" rx="1.5" fill="#FFFDF8"/>
        <text x="97" y="34.5" text-anchor="middle" font-size="6.4" font-weight="800" fill="#85510C" font-family="'Barlow Condensed',sans-serif">DARBOE</text>
        <circle cx="97" cy="14" r="3.4" fill="#1F6FA8" stroke="#FFFFFF" stroke-width="0.8"/>
        <rect x="126" y="21" width="42" height="22" rx="3" fill="#6B3E7E" stroke="#3F214C" stroke-width="1"/>
        <rect x="131" y="27" width="32" height="10" rx="1.5" fill="#FFFDF8"/>
        <text x="147" y="34.5" text-anchor="middle" font-size="6.4" font-weight="800" fill="#3F214C" font-family="'Barlow Condensed',sans-serif">5 RIVALS</text>
      </svg>`;

    case "wallstreet":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="wsF" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#0E223A"/><stop offset="60%" stop-color="#1A426E"/><stop offset="100%" stop-color="#E29E44"/>
          </linearGradient>
        </defs>
        <rect width="194" height="52" fill="url(#wsF)"/>
        <!-- Classical NYSE columns -->
        <g fill="#EBF2FA" opacity="0.92">
          <polygon points="22,22 48,12 74,22"/>
          <rect x="24" y="22" width="48" height="3"/>
          <rect x="27" y="25" width="4" height="21"/><rect x="37" y="25" width="4" height="21"/>
          <rect x="47" y="25" width="4" height="21"/><rect x="57" y="25" width="4" height="21"/>
          <rect x="66" y="25" width="4" height="21"/>
          <rect x="20" y="46" width="56" height="6" fill="#C4D4E5"/>
        </g>
        <!-- Glowing 23/5 dial -->
        <circle cx="106" cy="26" r="16" fill="#0D1F35" stroke="#F4C95D" stroke-width="1.8"/>
        <path d="M106 10 A16 16 0 1 1 97 13" fill="none" stroke="#39C59A" stroke-width="2.4" stroke-linecap="round"/>
        <text x="106" y="26" text-anchor="middle" font-size="9.5" font-weight="900" fill="#FFFFFF" font-family="'Barlow Condensed',sans-serif">23/5</text>
        <text x="106" y="34" text-anchor="middle" font-size="5.3" font-weight="700" fill="#F4C95D" font-family="'Inter',sans-serif">9 PM ET</text>
        <!-- Rising Asian dawn line -->
        <polyline points="130,42 144,34 156,37 170,22 186,15" fill="none" stroke="#FFE17D" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="186" cy="15" r="2.8" fill="#39C59A" stroke="#FFFFFF" stroke-width="0.9"/>
      </svg>`;

    case "israel":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="52" fill="#F0F4F8"/>
        <text x="30" y="13" font-size="7.3" font-weight="800" fill="#17385C" font-family="'Inter','DejaVu Sans',sans-serif">KNESSET LARGEST FACTIONS</text>
        <text x="10" y="29" font-size="8.2" font-weight="800" fill="#132A46" font-family="'Barlow Condensed',sans-serif">LIKUD</text>
        <rect x="50" y="20" width="112" height="11" rx="2" fill="#1D4E89"/>
        <text x="167" y="29" font-size="9.5" font-weight="900" fill="#1D4E89" font-family="'Inter',sans-serif">27</text>
        <text x="10" y="44" font-size="8.2" font-weight="800" fill="#0F6B5E" font-family="'Barlow Condensed',sans-serif">YASHAR</text>
        <rect x="50" y="35" width="112" height="11" rx="2" fill="#0F7A6A"/>
        <rect x="134" y="35" width="28" height="11" rx="2" fill="#2CB59B"/>
        <text x="148" y="43" text-anchor="middle" font-size="6.8" font-weight="800" fill="#FFFFFF" font-family="'Inter',sans-serif">+6</text>
        <text x="167" y="44" font-size="9.5" font-weight="900" fill="#0F6B5E" font-family="'Inter',sans-serif">27</text>
      </svg>`;

    case "gaza":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gzSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#36485C"/><stop offset="100%" stop-color="#6B7F94"/>
          </linearGradient>
        </defs>
        <rect width="194" height="38" fill="url(#gzSky)"/>
        <g fill="#2A394A">
          <circle cx="32" cy="7" r="13"/><circle cx="58" cy="5" r="15"/><circle cx="92" cy="8" r="14"/>
          <circle cx="128" cy="6" r="15"/><circle cx="164" cy="8" r="13"/>
        </g>
        <g stroke="#C6DCF0" stroke-width="1" opacity="0.65">
          <line x1="22" y1="13" x2="14" y2="33"/><line x1="48" y1="11" x2="40" y2="31"/>
          <line x1="76" y1="14" x2="68" y2="34"/><line x1="104" y1="11" x2="96" y2="31"/>
          <line x1="134" y1="13" x2="126" y2="33"/><line x1="164" y1="11" x2="156" y2="31"/>
        </g>
        <polygon points="16,38 36,22 56,38" fill="#DCD4C4" stroke="#6E6658" stroke-width="0.9"/>
        <polygon points="64,38 88,19 112,38" fill="#E6DFD2" stroke="#6E6658" stroke-width="0.9"/>
        <polygon points="122,38 144,22 166,38" fill="#D8CFC0" stroke="#6E6658" stroke-width="0.9"/>
        <rect y="37" width="194" height="15" fill="#1F4E73"/>
        <path d="M0 42 Q24 39 48 42 T96 42 T144 42 T194 42" fill="none" stroke="#85B6D9" stroke-width="1.2"/>
        <path d="M12 47 Q42 44 72 47 T132 47 T188 47" fill="none" stroke="#6CA2C9" stroke-width="1"/>
      </svg>`;

    case "f1":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="52" fill="#112035"/>
        <rect y="33" width="194" height="19" fill="#2A3442"/>
        <rect y="32" width="194" height="3" fill="#28A9E0"/>
        <g>
          <rect x="164" y="4" width="6" height="6" fill="#FFFFFF"/><rect x="170" y="4" width="6" height="6" fill="#111"/>
          <rect x="176" y="4" width="6" height="6" fill="#FFFFFF"/><rect x="182" y="4" width="6" height="6" fill="#111"/>
          <rect x="164" y="10" width="6" height="6" fill="#111"/><rect x="170" y="10" width="6" height="6" fill="#FFFFFF"/>
          <rect x="176" y="10" width="6" height="6" fill="#111"/><rect x="182" y="10" width="6" height="6" fill="#FFFFFF"/>
        </g>
        <line x1="8" y1="35" x2="36" y2="35" stroke="#F4C95D" stroke-width="1.5"/>
        <line x1="16" y1="41" x2="42" y2="41" stroke="#E63946" stroke-width="1.4"/>
        <g>
          <path d="M46 40 L68 30 L118 30 L148 37 L158 40 L152 44 L46 44 Z" fill="#1E3C72"/>
          <path d="M74 30 L96 25 L110 30 Z" fill="#E63946"/>
          <rect x="44" y="27" width="12" height="4" fill="#F4C95D"/>
          <rect x="48" y="31" width="3" height="8" fill="#E63946"/>
          <rect x="148" y="40" width="14" height="3" fill="#F4C95D"/>
          <circle cx="66" cy="43" r="6.8" fill="#111" stroke="#6E7B8B" stroke-width="1.4"/>
          <circle cx="66" cy="43" r="2.6" fill="#E63946"/>
          <circle cx="136" cy="43" r="6.8" fill="#111" stroke="#6E7B8B" stroke-width="1.4"/>
          <circle cx="136" cy="43" r="2.6" fill="#E63946"/>
        </g>
        <text x="28" y="14" font-size="8.4" font-weight="900" fill="#F4C95D" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.4">P1 HADJAR · 1:23.956</text>
      </svg>`;

    case "chess":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="52" fill="#EFE7D6"/>
        <g>
          <rect x="10" y="33" width="22" height="14" fill="#8C6239"/><rect x="32" y="33" width="22" height="14" fill="#F8F3E8"/>
          <rect x="54" y="33" width="22" height="14" fill="#8C6239"/><rect x="76" y="33" width="22" height="14" fill="#F8F3E8"/>
          <rect x="98" y="33" width="22" height="14" fill="#8C6239"/>
          <rect x="10" y="21" width="22" height="12" fill="#F8F3E8"/><rect x="32" y="21" width="22" height="12" fill="#8C6239"/>
          <rect x="54" y="21" width="22" height="12" fill="#F8F3E8"/><rect x="76" y="21" width="22" height="12" fill="#8C6239"/>
          <rect x="98" y="21" width="22" height="12" fill="#F8F3E8"/>
        </g>
        <g transform="translate(36, 4)">
          <rect x="5" y="0" width="2.6" height="7" fill="#FFFFFF" stroke="#2D2926" stroke-width="0.9"/>
          <rect x="2.8" y="2" width="7" height="2.4" fill="#FFFFFF" stroke="#2D2926" stroke-width="0.9"/>
          <path d="M2 10 L10.6 10 L9 24 L3.6 24 Z" fill="#FFFFFF" stroke="#2D2926" stroke-width="1"/>
          <rect x="0.5" y="24" width="11.6" height="4" rx="1" fill="#FFFFFF" stroke="#2D2926" stroke-width="1"/>
        </g>
        <g transform="translate(80, 6)">
          <rect x="1" y="2" width="11" height="4" fill="#232B38"/>
          <path d="M2.5 6 L10.5 6 L9.5 22 L3.5 22 Z" fill="#232B38"/>
          <rect x="0.5" y="22" width="12" height="4" rx="1" fill="#232B38"/>
        </g>
        <rect x="128" y="9" width="58" height="34" rx="3" fill="#1B2A3F"/>
        <text x="157" y="23" text-anchor="middle" font-size="11.5" font-weight="900" fill="#F4C95D" font-family="'Barlow Condensed',sans-serif">5½ – 3½</text>
        <text x="157" y="35" text-anchor="middle" font-size="6.8" font-weight="700" fill="#DCE6F2" font-family="'Inter',sans-serif">GAME 10 TODAY</text>
      </svg>`;

    case "australia":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="auSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D9481A"/><stop offset="60%" stop-color="#F28C28"/><stop offset="100%" stop-color="#FBD06D"/>
          </linearGradient>
        </defs>
        <rect width="194" height="52" fill="url(#auSky)"/>
        <circle cx="148" cy="23" r="14" fill="#FFF3B0" opacity="0.92"/>
        <circle cx="148" cy="23" r="20" fill="#FFE066" opacity="0.28"/>
        <path d="M0 52 L0 37 Q38 28 78 36 T156 33 L194 38 L194 52 Z" fill="#6E2414"/>
        <path d="M0 52 L0 42 Q55 35 110 43 T194 41 L194 52 Z" fill="#47160C"/>
        <g transform="translate(28, 6)">
          <rect x="3" y="2" width="7" height="26" rx="3.5" fill="#FFFDF8" stroke="#47160C" stroke-width="1"/>
          <circle cx="6.5" cy="30" r="5.8" fill="#C9221E" stroke="#47160C" stroke-width="1"/>
          <rect x="4.8" y="6" width="3.4" height="22" fill="#C9221E"/>
        </g>
        <text x="48" y="26" font-size="17.5" font-weight="900" fill="#FFFFFF" font-family="'Barlow Condensed',sans-serif">44°C+</text>
        <text x="48" y="37" font-size="6.8" font-weight="800" fill="#FFF3D1" font-family="'Inter',sans-serif">TOTAL FIRE BANS</text>
      </svg>`;

    case "doha":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="52" fill="#EFE4D4"/>
        <rect x="24" y="5" width="146" height="21" rx="3" fill="#6F1D3A"/>
        <text x="97" y="18" text-anchor="middle" font-size="8.6" font-weight="800" fill="#F8E7C8" font-family="'Barlow Condensed',sans-serif" letter-spacing="1">DOHA FORUM · DAY 2</text>
        <g fill="#2A394C">
          <circle cx="48" cy="32" r="3.8"/><path d="M41 42 Q48 35 55 42 Z"/>
          <circle cx="72" cy="32" r="3.8"/><path d="M65 42 Q72 35 79 42 Z"/>
          <circle cx="97" cy="31" r="4.3" fill="#142A44"/><path d="M89 42 Q97 35 105 42 Z" fill="#142A44"/>
          <circle cx="122" cy="32" r="3.8"/><path d="M115 42 Q122 35 129 42 Z"/>
          <circle cx="146" cy="32" r="3.8"/><path d="M139 42 Q146 35 153 42 Z"/>
        </g>
        <rect x="20" y="40" width="154" height="12" fill="#9E7348"/>
        <rect x="20" y="40" width="154" height="2.2" fill="#C9A26B"/>
        <text x="97" y="49" text-anchor="middle" font-size="6.7" font-weight="800" fill="#FFF9EE" font-family="'Inter',sans-serif">126 NATIONS · 6,750 DELEGATES</text>
      </svg>`;

    case "drc":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="52" fill="#E7E1D3"/>
        <path d="M110 0 Q124 22 118 52 L136 52 Q142 22 132 0 Z" fill="#7FAFD0"/>
        <path d="M0 0 L110 0 Q124 22 118 52 L0 52 Z" fill="#D5CCB7"/>
        <path d="M132 0 L194 0 L194 52 L136 52 Q142 22 132 0 Z" fill="#C8BEA7"/>
        <circle cx="118" cy="23" r="13" fill="#B82126" opacity="0.16"/>
        <circle cx="118" cy="23" r="7.5" fill="#B82126" opacity="0.32"/>
        <circle cx="118" cy="23" r="3.5" fill="#B82126" stroke="#FFFFFF" stroke-width="1"/>
        <path d="M108 6 L114 16" stroke="#B82126" stroke-width="2" stroke-linecap="round"/>
        <text x="142" y="21" font-size="8.6" font-weight="900" fill="#7D1418" font-family="'Barlow Condensed',sans-serif">UVIRA</text>
        <text x="142" y="31" font-size="6.9" font-weight="800" fill="#3B4248" font-family="'Inter',sans-serif">EAST DRC</text>
        <rect x="24" y="16" width="16" height="16" rx="3" fill="#FFFFFF" stroke="#B82126" stroke-width="1"/>
        <rect x="30" y="19" width="4" height="10" fill="#B82126"/>
        <rect x="27" y="22" width="10" height="4" fill="#B82126"/>
        <text x="44" y="23" font-size="6.7" font-weight="800" fill="#374151" font-family="'Inter',sans-serif">EBOLA AID</text>
        <text x="44" y="31.5" font-size="6.4" font-weight="700" fill="#7D1418" font-family="'Inter',sans-serif">DISRUPTED</text>
      </svg>`;

    case "storms":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="52" fill="#182534"/>
        <circle cx="97" cy="28" r="33" fill="none" stroke="#35506D" stroke-width="0.8"/>
        <circle cx="97" cy="28" r="21" fill="none" stroke="#35506D" stroke-width="0.8"/>
        <circle cx="97" cy="28" r="10" fill="none" stroke="#35506D" stroke-width="0.8"/>
        <path d="M36 43 Q74 13 134 25 Q152 29 144 41 Q100 31 54 47 Z" fill="#2A9D5C" opacity="0.85"/>
        <path d="M54 39 Q84 17 128 27 Q134 33 118 38 Q86 29 66 42 Z" fill="#F4C93B" opacity="0.9"/>
        <path d="M74 34 Q94 21 118 28 Q116 34 96 35 Z" fill="#E86A1E" opacity="0.95"/>
        <ellipse cx="100" cy="29" rx="10" ry="4.4" fill="#D92027"/>
        <rect x="128" y="5" width="58" height="14" rx="2" fill="#D96B16"/>
        <text x="157" y="14.5" text-anchor="middle" font-size="7.3" font-weight="900" fill="#FFFFFF" font-family="'Barlow Condensed',sans-serif">LVL 3 ENHANCED</text>
        <text x="25" y="14" font-size="6.9" font-weight="800" fill="#B7D0E8" font-family="'Inter',sans-serif">AR · MS · TN · AL</text>
      </svg>`;

    default:
      return "";
  }
}
