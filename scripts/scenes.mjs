// 13 bespoke editorial SVG vignettes for Edition 7:
// 3 hero scenes (328x86) + 10 feature scenes (194x54), crisp daylight & twilight palettes.

export function renderHeroScene(key) {
  switch (key) {
    case "hormuz":
      return `
      <svg viewBox="0 0 328 86" width="328" height="86" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="hzSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1A2C44"/>
            <stop offset="55%" stop-color="#4A4552"/>
            <stop offset="100%" stop-color="#C87547"/>
          </linearGradient>
          <linearGradient id="hzSea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1E3B56"/>
            <stop offset="100%" stop-color="#0E2034"/>
          </linearGradient>
        </defs>
        <rect width="328" height="58" fill="url(#hzSky)"/>
        <rect y="58" width="328" height="28" fill="url(#hzSea)"/>
        <!-- Distant Musandam & Iranian coast mountains -->
        <path d="M0 58 L26 42 L58 49 L92 38 L132 50 L168 44 L208 58 Z" fill="#2A3244" opacity="0.72"/>
        <!-- Riyadh skyline & radar intercept arc on right -->
        <g opacity="0.92">
          <rect x="262" y="34" width="12" height="24" fill="#18273A"/>
          <path d="M282 58 L289 19 L296 58 Z" fill="#18273A"/>
          <circle cx="289" cy="30" r="3" fill="#F6C86E"/>
          <rect x="302" y="38" width="14" height="20" fill="#18273A"/>
          <path d="M220 26 Q254 8 286 18" fill="none" stroke="#F4D37E" stroke-width="1.4" stroke-dasharray="3 2.5"/>
          <circle cx="268" cy="14" r="6" fill="none" stroke="#F45D48" stroke-width="1.3"/>
          <circle cx="268" cy="14" r="2.6" fill="#FFE082"/>
          <line x1="261" y1="14" x2="275" y2="14" stroke="#F45D48" stroke-width="1"/>
          <line x1="268" y1="7" x2="268" y2="21" stroke="#F45D48" stroke-width="1"/>
        </g>
        <!-- Billowing smoke plumes -->
        <g fill="#262830" opacity="0.72">
          <circle cx="48" cy="32" r="9"/><circle cx="57" cy="24" r="11"/><circle cx="68" cy="18" r="12"/>
          <circle cx="112" cy="28" r="10"/><circle cx="124" cy="20" r="12"/><circle cx="138" cy="14" r="11"/>
          <circle cx="182" cy="33" r="8"/><circle cx="192" cy="25" r="10"/>
        </g>
        <!-- 5 tanker silhouettes across Hormuz channel -->
        <g>
          <!-- Tanker 1 (front left) -->
          <path d="M18 66 L76 66 L82 59 L22 59 Z" fill="#162230"/>
          <rect x="26" y="53" width="10" height="6" fill="#2A3A4E"/>
          <path d="M44 59 Q49 42 56 51 Q61 39 65 59 Z" fill="#E84A27"/>
          <path d="M48 59 Q52 47 56 54 Q59 46 62 59 Z" fill="#FFD166"/>
          <!-- Tanker 2 (center main) -->
          <path d="M88 68 L156 68 L163 60 L93 60 Z" fill="#121C29"/>
          <rect x="98" y="52" width="13" height="8" fill="#2B3E54"/>
          <path d="M116 60 Q122 38 131 49 Q138 35 144 60 Z" fill="#E84A27"/>
          <path d="M121 60 Q126 45 131 53 Q136 44 140 60 Z" fill="#FFE07D"/>
          <!-- Tanker 3 (mid right) -->
          <path d="M166 64 L214 64 L218 58 L170 58 Z" fill="#1D2B3D"/>
          <rect x="172" y="53" width="8" height="5" fill="#32465C"/>
          <path d="M185 58 Q190 45 196 51 Q200 43 203 58 Z" fill="#F05A28"/>
          <path d="M189 58 Q192 49 196 53 Q198 48 200 58 Z" fill="#FFD166"/>
          <!-- Tankers 4 & 5 (distant horizon) -->
          <path d="M68 58 L95 58 L97 54 L70 54 Z" fill="#253447"/>
          <path d="M77 54 Q81 46 85 54 Z" fill="#F27A3A"/>
          <path d="M222 61 L252 61 L255 56 L225 56 Z" fill="#253447"/>
          <path d="M232 56 Q236 48 240 56 Z" fill="#F27A3A"/>
        </g>
        <!-- Water reflections -->
        <g stroke="#E89E54" stroke-width="1.3" opacity="0.65">
          <line x1="42" y1="71" x2="66" y2="71"/><line x1="112" y1="73" x2="146" y2="73"/>
          <line x1="180" y1="69" x2="206" y2="69"/><line x1="120" y1="78" x2="138" y2="78"/>
        </g>
      </svg>`;

    case "gambia":
      return `
      <svg viewBox="0 0 328 86" width="328" height="86" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gmSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F7EBD2"/>
            <stop offset="100%" stop-color="#E6D2AE"/>
          </linearGradient>
        </defs>
        <rect width="328" height="86" fill="url(#gmSky)"/>
        <!-- Subtle Gambian flag ribbon along top -->
        <rect x="0" y="0" width="328" height="4" fill="#CE1126"/>
        <rect x="0" y="4" width="328" height="1.5" fill="#FFFFFF"/>
        <rect x="0" y="5.5" width="328" height="3.5" fill="#0C1C8C"/>
        <rect x="0" y="9" width="328" height="1.5" fill="#FFFFFF"/>
        <rect x="0" y="10.5" width="328" height="3.5" fill="#3A7728"/>
        <!-- Polling hall table -->
        <rect x="0" y="66" width="328" height="20" fill="#B68B59"/>
        <rect x="0" y="66" width="328" height="2.5" fill="#8C6239"/>
        <!-- Left Drum: BARROW (slate-gray/teal) -->
        <g>
          <rect x="36" y="34" width="68" height="36" rx="4" fill="#2A7B76" stroke="#184C49" stroke-width="1.2"/>
          <ellipse cx="70" cy="34" rx="34" ry="5" fill="#3C9A94" stroke="#184C49" stroke-width="1"/>
          <rect x="65" y="25" width="10" height="9" fill="#C4C9CE" stroke="#535D66" stroke-width="0.9"/>
          <ellipse cx="70" cy="25" rx="7" ry="2.2" fill="#222C36"/>
          <rect x="44" y="44" width="52" height="16" rx="2" fill="#FFFDF8"/>
          <text x="70" y="55" text-anchor="middle" font-size="8.2" font-weight="800" fill="#184C49" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.4">BARROW</text>
        </g>
        <!-- Center Drum: DARBOE (gold/amber) with falling glass marble -->
        <g>
          <rect x="130" y="34" width="68" height="36" rx="4" fill="#D48B22" stroke="#85510C" stroke-width="1.2"/>
          <ellipse cx="164" cy="34" rx="34" ry="5" fill="#EDA638" stroke="#85510C" stroke-width="1"/>
          <rect x="159" y="25" width="10" height="9" fill="#C4C9CE" stroke="#535D66" stroke-width="0.9"/>
          <ellipse cx="164" cy="25" rx="7" ry="2.2" fill="#222C36"/>
          <rect x="138" y="44" width="52" height="16" rx="2" fill="#FFFDF8"/>
          <text x="164" y="55" text-anchor="middle" font-size="8.2" font-weight="800" fill="#85510C" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.4">DARBOE</text>
          <!-- Dropping marble + motion lines -->
          <line x1="164" y1="12" x2="164" y2="16" stroke="#1E354D" stroke-width="1" stroke-dasharray="1.5 1.5"/>
          <circle cx="164" cy="19.5" r="4.5" fill="#1F6FA8" stroke="#FFFFFF" stroke-width="0.9"/>
          <circle cx="162.5" cy="18" r="1.4" fill="#BCE3FF"/>
        </g>
        <!-- Right Drum: RIVALS (plum/indigo) -->
        <g>
          <rect x="224" y="34" width="68" height="36" rx="4" fill="#6B3E7E" stroke="#3F214C" stroke-width="1.2"/>
          <ellipse cx="258" cy="34" rx="34" ry="5" fill="#85519B" stroke="#3F214C" stroke-width="1"/>
          <rect x="253" y="25" width="10" height="9" fill="#C4C9CE" stroke="#535D66" stroke-width="0.9"/>
          <ellipse cx="258" cy="25" rx="7" ry="2.2" fill="#222C36"/>
          <rect x="232" y="44" width="52" height="16" rx="2" fill="#FFFDF8"/>
          <text x="258" y="55" text-anchor="middle" font-size="8.2" font-weight="800" fill="#3F214C" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.4">5 RIVALS</text>
        </g>
        <!-- Scattered glass marbles & tally caption -->
        <circle cx="114" cy="75" r="3.4" fill="#2A7B76"/><circle cx="123" cy="77" r="3.4" fill="#D48B22"/>
        <circle cx="206" cy="76" r="3.4" fill="#6B3E7E"/><circle cx="215" cy="74" r="3.4" fill="#1F6FA8"/>
        <text x="164" y="80" text-anchor="middle" font-size="8" font-weight="800" fill="#FFF8EC" font-family="'Inter','DejaVu Sans',sans-serif" letter-spacing="0.3">1 MARBLE IN DRUM = 1 VOTE · 53 DISTRICTS</text>
      </svg>`;

    case "wallstreet":
      return `
      <svg viewBox="0 0 328 86" width="328" height="86" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="wsBg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#0E223A"/>
            <stop offset="52%" stop-color="#1A426E"/>
            <stop offset="100%" stop-color="#E6A146"/>
          </linearGradient>
        </defs>
        <rect width="328" height="86" fill="url(#wsBg)"/>
        <!-- Faint market grid lines -->
        <g stroke="#FFFFFF" stroke-opacity="0.13" stroke-width="0.7">
          <line x1="0" y1="22" x2="328" y2="22"/><line x1="0" y1="44" x2="328" y2="44"/><line x1="0" y1="66" x2="328" y2="66"/>
          <line x1="82" y1="0" x2="82" y2="86"/><line x1="164" y1="0" x2="164" y2="86"/><line x1="246" y1="0" x2="246" y2="86"/>
        </g>
        <!-- Left: Classical NYSE pediment & columns -->
        <g fill="#EBF2FA" opacity="0.95">
          <polygon points="18,38 68,20 118,38"/>
          <rect x="20" y="38" width="96" height="5"/>
          <rect x="25" y="43" width="7" height="33"/><rect x="41" y="43" width="7" height="33"/>
          <rect x="57" y="43" width="7" height="33"/><rect x="73" y="43" width="7" height="33"/>
          <rect x="89" y="43" width="7" height="33"/><rect x="104" y="43" width="7" height="33"/>
          <rect x="14" y="76" width="108" height="10" fill="#C7D7E8"/>
        </g>
        <!-- Center: Glowing 23/5 clock dial -->
        <g>
          <circle cx="164" cy="43" r="24" fill="#0D1F35" stroke="#F4C95D" stroke-width="2.2"/>
          <path d="M164 19 A24 24 0 1 1 151 23" fill="none" stroke="#39C59A" stroke-width="3.2" stroke-linecap="round"/>
          <text x="164" y="42" text-anchor="middle" font-size="13.5" font-weight="900" fill="#FFFFFF" font-family="'Barlow Condensed','DejaVu Sans',sans-serif">23/5</text>
          <text x="164" y="53" text-anchor="middle" font-size="6.8" font-weight="700" fill="#F4C95D" font-family="'Inter','DejaVu Sans',sans-serif">1 HR PAUSE</text>
        </g>
        <!-- Right: Asian dawn skyline & rising candlestick chart -->
        <g fill="#1B2E46" opacity="0.72">
          <rect x="220" y="44" width="14" height="42"/><rect x="238" y="32" width="16" height="54"/>
          <rect x="258" y="24" width="12" height="62"/><polygon points="264,12 260,24 268,24"/>
          <rect x="275" y="38" width="18" height="48"/><rect x="297" y="46" width="16" height="40"/>
        </g>
        <!-- Rising illuminated ticker polyline -->
        <polyline points="196,65 212,56 226,60 242,44 258,48 274,30 292,35 314,18" fill="none" stroke="#FFE17D" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="314" cy="18" r="3.4" fill="#39C59A" stroke="#FFFFFF" stroke-width="1"/>
        <!-- Corner labels (clear of top-left pin badge) -->
        <text x="30" y="14" font-size="7.2" font-weight="800" fill="#B7D2F0" font-family="'Inter','DejaVu Sans',sans-serif">NEW YORK · 9 PM ET</text>
        <text x="316" y="14" text-anchor="end" font-size="7.2" font-weight="800" fill="#18273A" font-family="'Inter','DejaVu Sans',sans-serif">TOKYO · 11 AM JST</text>
      </svg>`;

    default:
      return "";
  }
}

export function renderFeatureScene(key) {
  switch (key) {
    case "israel":
      return `
      <svg viewBox="0 0 194 54" width="194" height="54" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="54" fill="#F0F4F8"/>
        <!-- Clean legislative seat comparison bars -->
        <text x="30" y="14" font-size="7.4" font-weight="800" fill="#17385C" font-family="'Inter','DejaVu Sans',sans-serif">KNESSET LARGEST FACTIONS</text>
        <!-- Likud bar -->
        <text x="10" y="30" font-size="8.2" font-weight="800" fill="#132A46" font-family="'Barlow Condensed','DejaVu Sans',sans-serif">LIKUD</text>
        <rect x="50" y="21" width="112" height="11" rx="2" fill="#1D4E89"/>
        <text x="167" y="30" font-size="9.5" font-weight="900" fill="#1D4E89" font-family="'Inter','DejaVu Sans',sans-serif">27</text>
        <!-- Yashar bar -->
        <text x="10" y="46" font-size="8.2" font-weight="800" fill="#0F6B5E" font-family="'Barlow Condensed','DejaVu Sans',sans-serif">YASHAR</text>
        <rect x="50" y="37" width="112" height="11" rx="2" fill="#0F7A6A"/>
        <rect x="134" y="37" width="28" height="11" rx="2" fill="#2CB59B"/>
        <text x="148" y="45" text-anchor="middle" font-size="6.8" font-weight="800" fill="#FFFFFF" font-family="'Inter','DejaVu Sans',sans-serif">+6</text>
        <text x="167" y="46" font-size="9.5" font-weight="900" fill="#0F6B5E" font-family="'Inter','DejaVu Sans',sans-serif">27</text>
      </svg>`;

    case "gaza":
      return `
      <svg viewBox="0 0 194 54" width="194" height="54" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gzSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#36485C"/><stop offset="100%" stop-color="#6B7F94"/>
          </linearGradient>
        </defs>
        <rect width="194" height="39" fill="url(#gzSky)"/>
        <!-- Heavy storm clouds -->
        <g fill="#2A394A">
          <circle cx="32" cy="8" r="14"/><circle cx="58" cy="6" r="16"/><circle cx="92" cy="9" r="15"/>
          <circle cx="128" cy="7" r="16"/><circle cx="164" cy="9" r="14"/>
        </g>
        <!-- Diagonal rain streaks -->
        <g stroke="#C6DCF0" stroke-width="1" opacity="0.65">
          <line x1="22" y1="14" x2="14" y2="34"/><line x1="48" y1="12" x2="40" y2="32"/>
          <line x1="76" y1="15" x2="68" y2="35"/><line x1="104" y1="12" x2="96" y2="32"/>
          <line x1="134" y1="14" x2="126" y2="34"/><line x1="164" y1="12" x2="156" y2="32"/>
          <line x1="184" y1="15" x2="176" y2="35"/>
        </g>
        <!-- Tents -->
        <polygon points="16,40 36,24 56,40" fill="#DCD4C4" stroke="#6E6658" stroke-width="0.9"/>
        <polygon points="36,24 44,40 56,40" fill="#BEB5A4"/>
        <polygon points="64,40 88,21 112,40" fill="#E6DFD2" stroke="#6E6658" stroke-width="0.9"/>
        <polygon points="88,21 97,40 112,40" fill="#C2B9A8"/>
        <polygon points="122,40 144,24 166,40" fill="#D8CFC0" stroke="#6E6658" stroke-width="0.9"/>
        <polygon points="144,24 152,40 166,40" fill="#B8AEA0"/>
        <!-- Floodwater pooling across camp -->
        <rect y="39" width="194" height="15" fill="#1F4E73"/>
        <path d="M0 44 Q24 41 48 44 T96 44 T144 44 T194 44" fill="none" stroke="#85B6D9" stroke-width="1.2"/>
        <path d="M12 49 Q42 46 72 49 T132 49 T188 49" fill="none" stroke="#6CA2C9" stroke-width="1"/>
      </svg>`;

    case "f1":
      return `
      <svg viewBox="0 0 194 54" width="194" height="54" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="54" fill="#112035"/>
        <!-- Yas Marina sunset glow & circuit curb -->
        <rect y="34" width="194" height="20" fill="#2A3442"/>
        <rect y="33" width="194" height="3" fill="#28A9E0"/>
        <!-- Checkered flag strip on right -->
        <g>
          <rect x="164" y="4" width="6" height="6" fill="#FFFFFF"/><rect x="170" y="4" width="6" height="6" fill="#111"/>
          <rect x="176" y="4" width="6" height="6" fill="#FFFFFF"/><rect x="182" y="4" width="6" height="6" fill="#111"/>
          <rect x="164" y="10" width="6" height="6" fill="#111"/><rect x="170" y="10" width="6" height="6" fill="#FFFFFF"/>
          <rect x="176" y="10" width="6" height="6" fill="#111"/><rect x="182" y="10" width="6" height="6" fill="#FFFFFF"/>
        </g>
        <!-- Speed streaks -->
        <line x1="8" y1="36" x2="36" y2="36" stroke="#F4C95D" stroke-width="1.5"/>
        <line x1="16" y1="42" x2="42" y2="42" stroke="#E63946" stroke-width="1.4"/>
        <!-- Stylized F1 car silhouette (Red Bull livery navy/crimson/gold) -->
        <g>
          <path d="M46 42 L68 32 L118 32 L148 39 L158 42 L152 46 L46 46 Z" fill="#1E3C72"/>
          <path d="M74 32 L96 27 L110 32 Z" fill="#E63946"/>
          <rect x="44" y="29" width="12" height="4" fill="#F4C95D"/>
          <rect x="48" y="33" width="3" height="8" fill="#E63946"/>
          <rect x="148" y="42" width="14" height="3" fill="#F4C95D"/>
          <circle cx="66" cy="45" r="7" fill="#111" stroke="#6E7B8B" stroke-width="1.5"/>
          <circle cx="66" cy="45" r="2.8" fill="#E63946"/>
          <circle cx="136" cy="45" r="7" fill="#111" stroke="#6E7B8B" stroke-width="1.5"/>
          <circle cx="136" cy="45" r="2.8" fill="#E63946"/>
        </g>
        <text x="30" y="15" font-size="8.6" font-weight="900" fill="#F4C95D" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.5">P1 HADJAR · 0.117s</text>
      </svg>`;

    case "chess":
      return `
      <svg viewBox="0 0 194 54" width="194" height="54" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="54" fill="#EFE7D6"/>
        <!-- Chessboard perspective grid -->
        <g>
          <rect x="10" y="34" width="22" height="14" fill="#8C6239"/><rect x="32" y="34" width="22" height="14" fill="#F8F3E8"/>
          <rect x="54" y="34" width="22" height="14" fill="#8C6239"/><rect x="76" y="34" width="22" height="14" fill="#F8F3E8"/>
          <rect x="98" y="34" width="22" height="14" fill="#8C6239"/>
          <rect x="10" y="22" width="22" height="12" fill="#F8F3E8"/><rect x="32" y="22" width="22" height="12" fill="#8C6239"/>
          <rect x="54" y="22" width="22" height="12" fill="#F8F3E8"/><rect x="76" y="22" width="22" height="12" fill="#8C6239"/>
          <rect x="98" y="22" width="22" height="12" fill="#F8F3E8"/>
        </g>
        <!-- White King silhouette -->
        <g transform="translate(36, 5)">
          <rect x="5" y="0" width="2.6" height="7" fill="#FFFFFF" stroke="#2D2926" stroke-width="0.9"/>
          <rect x="2.8" y="2" width="7" height="2.4" fill="#FFFFFF" stroke="#2D2926" stroke-width="0.9"/>
          <path d="M2 10 L10.6 10 L9 24 L3.6 24 Z" fill="#FFFFFF" stroke="#2D2926" stroke-width="1"/>
          <rect x="0.5" y="24" width="11.6" height="4" rx="1" fill="#FFFFFF" stroke="#2D2926" stroke-width="1"/>
        </g>
        <!-- Dark Rook/King challenger piece -->
        <g transform="translate(80, 7)">
          <rect x="1" y="2" width="11" height="4" fill="#232B38"/>
          <path d="M2.5 6 L10.5 6 L9.5 22 L3.5 22 Z" fill="#232B38"/>
          <rect x="0.5" y="22" width="12" height="4" rx="1" fill="#232B38"/>
        </g>
        <!-- Score box on right -->
        <rect x="128" y="10" width="58" height="34" rx="3" fill="#1B2A3F"/>
        <text x="157" y="24" text-anchor="middle" font-size="11.5" font-weight="900" fill="#F4C95D" font-family="'Barlow Condensed','DejaVu Sans',sans-serif">5½ – 3½</text>
        <text x="157" y="36" text-anchor="middle" font-size="6.8" font-weight="700" fill="#DCE6F2" font-family="'Inter','DejaVu Sans',sans-serif">GAME 10 TODAY</text>
      </svg>`;

    case "australia":
      return `
      <svg viewBox="0 0 194 54" width="194" height="54" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="auSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D9481A"/><stop offset="60%" stop-color="#F28C28"/><stop offset="100%" stop-color="#FBD06D"/>
          </linearGradient>
        </defs>
        <rect width="194" height="54" fill="url(#auSky)"/>
        <!-- Blazing outback sun -->
        <circle cx="148" cy="24" r="15" fill="#FFF3B0" opacity="0.92"/>
        <circle cx="148" cy="24" r="21" fill="#FFE066" opacity="0.28"/>
        <!-- Outback ridge silhouette -->
        <path d="M0 54 L0 39 Q38 30 78 38 T156 35 L194 40 L194 54 Z" fill="#6E2414"/>
        <path d="M0 54 L0 44 Q55 37 110 45 T194 43 L194 54 Z" fill="#47160C"/>
        <!-- Thermometer gauge -->
        <g transform="translate(28, 7)">
          <rect x="3" y="2" width="7" height="27" rx="3.5" fill="#FFFDF8" stroke="#47160C" stroke-width="1"/>
          <circle cx="6.5" cy="31" r="6" fill="#C9221E" stroke="#47160C" stroke-width="1"/>
          <rect x="4.8" y="6" width="3.4" height="23" fill="#C9221E"/>
        </g>
        <text x="48" y="27" font-size="18" font-weight="900" fill="#FFFFFF" font-family="'Barlow Condensed','DejaVu Sans',sans-serif">44°C+</text>
        <text x="48" y="38" font-size="6.9" font-weight="800" fill="#FFF3D1" font-family="'Inter','DejaVu Sans',sans-serif">TOTAL FIRE BANS</text>
      </svg>`;

    case "doha":
      return `
      <svg viewBox="0 0 194 54" width="194" height="54" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="54" fill="#EFE4D4"/>
        <!-- Conference backdrop arch -->
        <rect x="24" y="6" width="146" height="22" rx="3" fill="#6F1D3A"/>
        <text x="97" y="19" text-anchor="middle" font-size="8.8" font-weight="800" fill="#F8E7C8" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="1">DOHA FORUM · DAY 2</text>
        <!-- Delegate silhouettes & podium table -->
        <g fill="#2A394C">
          <circle cx="48" cy="34" r="4"/><path d="M41 44 Q48 37 55 44 Z"/>
          <circle cx="72" cy="34" r="4"/><path d="M65 44 Q72 37 79 44 Z"/>
          <circle cx="97" cy="33" r="4.5" fill="#142A44"/><path d="M89 44 Q97 37 105 44 Z" fill="#142A44"/>
          <circle cx="122" cy="34" r="4"/><path d="M115 44 Q122 37 129 44 Z"/>
          <circle cx="146" cy="34" r="4"/><path d="M139 44 Q146 37 153 44 Z"/>
        </g>
        <rect x="20" y="42" width="154" height="12" fill="#9E7348"/>
        <rect x="20" y="42" width="154" height="2.5" fill="#C9A26B"/>
        <text x="97" y="51" text-anchor="middle" font-size="6.8" font-weight="800" fill="#FFF9EE" font-family="'Inter','DejaVu Sans',sans-serif">126 NATIONS · 6,750 DELEGATES</text>
      </svg>`;

    case "drc":
      return `
      <svg viewBox="0 0 194 54" width="194" height="54" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="54" fill="#E7E1D3"/>
        <!-- Lake Tanganyika & eastern DRC terrain -->
        <path d="M110 0 Q124 22 118 54 L136 54 Q142 22 132 0 Z" fill="#7FAFD0"/>
        <path d="M0 0 L110 0 Q124 22 118 54 L0 54 Z" fill="#D5CCB7"/>
        <path d="M132 0 L194 0 L194 54 L136 54 Q142 22 132 0 Z" fill="#C8BEA7"/>
        <!-- Red alert rings on Uvira -->
        <circle cx="118" cy="24" r="14" fill="#B82126" opacity="0.16"/>
        <circle cx="118" cy="24" r="8" fill="#B82126" opacity="0.32"/>
        <circle cx="118" cy="24" r="3.6" fill="#B82126" stroke="#FFFFFF" stroke-width="1"/>
        <!-- Advance arrow from north -->
        <path d="M108 6 L114 17" stroke="#B82126" stroke-width="2" stroke-linecap="round"/>
        <text x="142" y="21" font-size="8.6" font-weight="900" fill="#7D1418" font-family="'Barlow Condensed','DejaVu Sans',sans-serif">UVIRA</text>
        <text x="142" y="32" font-size="7.0" font-weight="800" fill="#3B4248" font-family="'Inter','DejaVu Sans',sans-serif">EAST DRC</text>
        <!-- Medical Ebola aid badge -->
        <rect x="24" y="17" width="16" height="16" rx="3" fill="#FFFFFF" stroke="#B82126" stroke-width="1"/>
        <rect x="30" y="20" width="4" height="10" fill="#B82126"/>
        <rect x="27" y="23" width="10" height="4" fill="#B82126"/>
        <text x="44" y="24" font-size="6.7" font-weight="800" fill="#374151" font-family="'Inter','DejaVu Sans',sans-serif">EBOLA AID</text>
        <text x="44" y="32.5" font-size="6.4" font-weight="700" fill="#7D1418" font-family="'Inter','DejaVu Sans',sans-serif">DISRUPTED</text>
      </svg>`;

    case "storms":
      return `
      <svg viewBox="0 0 194 54" width="194" height="54" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="54" fill="#182534"/>
        <!-- Radar sweep rings -->
        <circle cx="97" cy="29" r="34" fill="none" stroke="#35506D" stroke-width="0.8"/>
        <circle cx="97" cy="29" r="22" fill="none" stroke="#35506D" stroke-width="0.8"/>
        <circle cx="97" cy="29" r="11" fill="none" stroke="#35506D" stroke-width="0.8"/>
        <!-- Weather radar reflectivity bands (green -> yellow -> orange -> red) -->
        <path d="M36 44 Q74 14 134 26 Q152 30 144 42 Q100 32 54 48 Z" fill="#2A9D5C" opacity="0.85"/>
        <path d="M54 40 Q84 18 128 28 Q134 34 118 39 Q86 30 66 43 Z" fill="#F4C93B" opacity="0.9"/>
        <path d="M74 35 Q94 22 118 29 Q116 35 96 36 Z" fill="#E86A1E" opacity="0.95"/>
        <ellipse cx="100" cy="30" rx="10" ry="4.5" fill="#D92027"/>
        <!-- Labels (clear of top-left pin badge) -->
        <rect x="128" y="6" width="58" height="14" rx="2" fill="#D96B16"/>
        <text x="157" y="15.5" text-anchor="middle" font-size="7.4" font-weight="900" fill="#FFFFFF" font-family="'Barlow Condensed','DejaVu Sans',sans-serif">LVL 3 ENHANCED</text>
        <text x="25" y="15" font-size="7" font-weight="800" fill="#B7D0E8" font-family="'Inter','DejaVu Sans',sans-serif">AR · MS · TN · AL</text>
      </svg>`;

    case "finland":
      return `
      <svg viewBox="0 0 194 54" width="194" height="54" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="54" fill="#152B49"/>
        <!-- Crisp Finnish Nordic cross flag on left (clear of pin badge) -->
        <g transform="translate(23, 12)">
          <rect width="54" height="32" fill="#FFFFFF" stroke="#9EB4CF" stroke-width="0.8"/>
          <rect x="15" y="0" width="9" height="32" fill="#003580"/>
          <rect x="0" y="11" width="54" height="9" fill="#003580"/>
        </g>
        <!-- Glowing blue & white independence candles on right -->
        <g>
          <!-- Candle 1 -->
          <rect x="96" y="28" width="8" height="20" fill="#FFFFFF"/><rect x="96" y="36" width="8" height="5" fill="#003580"/>
          <ellipse cx="100" cy="21" rx="3.4" ry="5.5" fill="#FFB703"/><ellipse cx="100" cy="22" rx="1.6" ry="3" fill="#FFF3B0"/>
          <!-- Candle 2 -->
          <rect x="116" y="25" width="8" height="23" fill="#FFFFFF"/><rect x="116" y="35" width="8" height="5" fill="#003580"/>
          <ellipse cx="120" cy="18" rx="3.4" ry="5.5" fill="#FFB703"/><ellipse cx="120" cy="19" rx="1.6" ry="3" fill="#FFF3B0"/>
          <!-- Candle 3 -->
          <rect x="136" y="28" width="8" height="20" fill="#FFFFFF"/><rect x="136" y="36" width="8" height="5" fill="#003580"/>
          <ellipse cx="140" cy="21" rx="3.4" ry="5.5" fill="#FFB703"/><ellipse cx="140" cy="22" rx="1.6" ry="3" fill="#FFF3B0"/>
          <!-- Candle 4 -->
          <rect x="156" y="25" width="8" height="23" fill="#FFFFFF"/><rect x="156" y="35" width="8" height="5" fill="#003580"/>
          <ellipse cx="160" cy="18" rx="3.4" ry="5.5" fill="#FFB703"/><ellipse cx="160" cy="19" rx="1.6" ry="3" fill="#FFF3B0"/>
        </g>
        <rect x="86" y="48" width="94" height="6" fill="#2A4468"/>
      </svg>`;

    case "singapore":
      return `
      <svg viewBox="0 0 194 54" width="194" height="54" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="54" fill="#EEF3F7"/>
        <!-- Subtle Marina Bay silhouette behind -->
        <g fill="#CBD7E3">
          <rect x="122" y="22" width="8" height="32"/><rect x="134" y="22" width="8" height="32"/><rect x="146" y="22" width="8" height="32"/>
          <path d="M116 20 L162 18 L160 23 L118 23 Z"/>
        </g>
        <!-- Mobile banking screen with offline cross -->
        <rect x="26" y="6" width="46" height="44" rx="5" fill="#1D2F45"/>
        <rect x="30" y="10" width="38" height="34" rx="2" fill="#FFFFFF"/>
        <circle cx="49" cy="25" r="9.5" fill="#FDE8E8" stroke="#C81E1E" stroke-width="1.6"/>
        <line x1="44.5" y1="20.5" x2="53.5" y2="29.5" stroke="#C81E1E" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="53.5" y1="20.5" x2="44.5" y2="29.5" stroke="#C81E1E" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Status banner (well padded) -->
        <rect x="78" y="13" width="108" height="26" rx="3" fill="#B82126"/>
        <text x="132" y="25.5" text-anchor="middle" font-size="8.8" font-weight="900" fill="#FFFFFF" font-family="'Barlow Condensed','DejaVu Sans',sans-serif" letter-spacing="0.5">APP &amp; WEB OFFLINE</text>
        <text x="132" y="34.5" text-anchor="middle" font-size="6.4" font-weight="700" fill="#FFE0E0" font-family="'Inter','DejaVu Sans',sans-serif">SUN MORNING OUTAGE</text>
      </svg>`;

    default:
      return "";
  }
}
