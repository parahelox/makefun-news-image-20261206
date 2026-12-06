// Edition 9: 13 ultra-crisp flat-color editorial SVG vignettes
// 3 hero scenes (328x80) + 10 feature scenes (194x52) — sharp edges, zero visual muddiness.

export function renderHeroScene(key) {
  switch (key) {
    case "hormuz":
      return `
      <svg viewBox="0 0 328 80" width="328" height="80" xmlns="http://www.w3.org/2000/svg">
        <!-- Layered flat twilight sky bands -->
        <rect width="328" height="22" fill="#1C314A"/>
        <rect y="22" width="328" height="17" fill="#464E63"/>
        <rect y="39" width="328" height="15" fill="#C47849"/>
        <rect y="54" width="328" height="26" fill="#1E4263"/>
        <!-- Musandam strait mountains -->
        <path d="M0 54 L30 37 L64 45 L98 34 L138 47 L176 41 L210 54 Z" fill="#2A3548"/>
        <!-- Riyadh skyline & radar intercept on right -->
        <rect x="260" y="32" width="12" height="22" fill="#162538"/>
        <polygon points="280,54 288,16 296,54" fill="#162538"/>
        <circle cx="288" cy="27" r="3" fill="#F4C95D"/>
        <rect x="302" y="36" width="14" height="18" fill="#162538"/>
        <path d="M218 24 Q252 7 284 16" fill="none" stroke="#F4D37E" stroke-width="1.5" stroke-dasharray="3 2.5"/>
        <circle cx="266" cy="13" r="6" fill="none" stroke="#E84A3A" stroke-width="1.4"/>
        <circle cx="266" cy="13" r="2.5" fill="#FFE082"/>
        <!-- Flat bold smoke clouds -->
        <g fill="#2C303A">
          <circle cx="48" cy="29" r="8"/><circle cx="57" cy="21" r="10"/><circle cx="68" cy="16" r="10"/>
          <circle cx="114" cy="25" r="9"/><circle cx="126" cy="17" r="11"/><circle cx="139" cy="12" r="9"/>
          <circle cx="182" cy="30" r="8"/><circle cx="192" cy="22" r="9"/>
        </g>
        <!-- 5 Tankers across channel -->
        <path d="M18 63 L76 63 L82 56 L22 56 Z" fill="#131E2B"/>
        <rect x="26" y="50" width="10" height="6" fill="#2D4258"/>
        <path d="M44 56 Q49 38 56 47 Q61 36 65 56 Z" fill="#E84A27"/>
        <path d="M48 56 Q52 44 56 50 Q59 43 62 56 Z" fill="#FFD166"/>

        <path d="M88 65 L156 65 L163 57 L93 57 Z" fill="#0F1824"/>
        <rect x="98" y="49" width="13" height="8" fill="#2F465E"/>
        <path d="M116 57 Q122 35 131 45 Q138 32 144 57 Z" fill="#E84A27"/>
        <path d="M121 57 Q126 42 131 49 Q136 41 140 57 Z" fill="#FFE07D"/>

        <path d="M166 61 L214 61 L218 55 L170 55 Z" fill="#1A293B"/>
        <rect x="172" y="50" width="8" height="5" fill="#324A63"/>
        <path d="M185 55 Q190 42 196 48 Q200 40 203 55 Z" fill="#F05A28"/>
        <path d="M189 55 Q192 46 196 50 Q198 45 200 55 Z" fill="#FFD166"/>

        <path d="M68 54 L95 54 L97 50 L70 50 Z" fill="#233447"/>
        <path d="M77 50 Q81 42 85 50 Z" fill="#F27A3A"/>
        <path d="M222 58 L252 58 L255 53 L225 53 Z" fill="#233447"/>
        <path d="M232 53 Q236 45 240 53 Z" fill="#F27A3A"/>
        <!-- Tag top right-center -->
        <rect x="148" y="4" width="82" height="14" rx="2" fill="#B82126"/>
        <text x="189" y="13.5" text-anchor="middle" font-size="7.6" font-weight="900" fill="#FFFFFF" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.5">5 TANKERS? · RIYADH</text>
      </svg>`;

    case "gambia":
      return `
      <svg viewBox="0 0 328 80" width="328" height="80" xmlns="http://www.w3.org/2000/svg">
        <rect width="328" height="80" fill="#F4E7CF"/>
        <!-- Gambian flag top trim -->
        <rect width="328" height="4" fill="#CE1126"/>
        <rect y="4" width="328" height="1.5" fill="#FFFFFF"/>
        <rect y="5.5" width="328" height="3.5" fill="#0C1C8C"/>
        <rect y="9" width="328" height="1.5" fill="#FFFFFF"/>
        <rect y="10.5" width="328" height="3.5" fill="#3A7728"/>
        <!-- Polling booth table -->
        <rect y="62" width="328" height="18" fill="#B68B59"/>
        <rect y="62" width="328" height="2.5" fill="#8C6239"/>
        <!-- Left drum: BARROW -->
        <rect x="34" y="30" width="68" height="35" rx="4" fill="#2A7B76" stroke="#164A47" stroke-width="1.2"/>
        <ellipse cx="68" cy="30" rx="34" ry="4.8" fill="#3E9E98" stroke="#164A47" stroke-width="1"/>
        <rect x="63" y="21" width="10" height="9" fill="#CBD1D6" stroke="#535D66" stroke-width="0.9"/>
        <rect x="42" y="40" width="52" height="16" rx="2" fill="#FFFFFF"/>
        <text x="68" y="51" text-anchor="middle" font-size="8.4" font-weight="800" fill="#164A47" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.4">BARROW</text>
        <!-- Center drum: DARBOE + falling marble -->
        <rect x="130" y="30" width="68" height="35" rx="4" fill="#D48B22" stroke="#85510C" stroke-width="1.2"/>
        <ellipse cx="164" cy="30" rx="34" ry="4.8" fill="#EDA638" stroke="#85510C" stroke-width="1"/>
        <rect x="159" y="21" width="10" height="9" fill="#CBD1D6" stroke="#535D66" stroke-width="0.9"/>
        <rect x="138" y="40" width="52" height="16" rx="2" fill="#FFFFFF"/>
        <text x="164" y="51" text-anchor="middle" font-size="8.4" font-weight="800" fill="#85510C" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.4">DARBOE</text>
        <circle cx="164" cy="17" r="4.5" fill="#1F6FA8" stroke="#FFFFFF" stroke-width="1"/>
        <!-- Right drum: 5 RIVALS -->
        <rect x="226" y="30" width="68" height="35" rx="4" fill="#6B3E7E" stroke="#3F214C" stroke-width="1.2"/>
        <ellipse cx="260" cy="30" rx="34" ry="4.8" fill="#86529C" stroke="#3F214C" stroke-width="1"/>
        <rect x="255" y="21" width="10" height="9" fill="#CBD1D6" stroke="#535D66" stroke-width="0.9"/>
        <rect x="234" y="40" width="52" height="16" rx="2" fill="#FFFFFF"/>
        <text x="260" y="51" text-anchor="middle" font-size="8.4" font-weight="800" fill="#3F214C" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.4">5 RIVALS</text>
        <text x="164" y="74.5" text-anchor="middle" font-size="8" font-weight="800" fill="#FFF9EE" font-family="'Inter',sans-serif">1 MARBLE IN DRUM = 1 VOTE · 53 DISTRICTS</text>
      </svg>`;

    case "wallstreet":
      return `
      <svg viewBox="0 0 328 80" width="328" height="80" xmlns="http://www.w3.org/2000/svg">
        <!-- Clean flat split day-night panels -->
        <rect width="164" height="80" fill="#132B47"/>
        <rect x="164" width="164" height="80" fill="#D99B43"/>
        <rect x="164" width="164" height="22" fill="#E8B868"/>
        <!-- Classical NYSE pediment & columns on left -->
        <g fill="#EDF3FA">
          <polygon points="20,36 68,18 116,36"/>
          <rect x="22" y="36" width="92" height="5"/>
          <rect x="27" y="41" width="7" height="31"/><rect x="42" y="41" width="7" height="31"/>
          <rect x="57" y="41" width="7" height="31"/><rect x="72" y="41" width="7" height="31"/>
          <rect x="87" y="41" width="7" height="31"/><rect x="102" y="41" width="7" height="31"/>
          <rect x="16" y="72" width="104" height="8" fill="#C4D4E5"/>
        </g>
        <!-- Asian dawn skyline on right -->
        <g fill="#22354D">
          <rect x="218" y="42" width="14" height="38"/><rect x="236" y="30" width="16" height="50"/>
          <rect x="256" y="23" width="12" height="57"/><polygon points="262,11 258,23 266,23"/>
          <rect x="274" y="36" width="18" height="44"/><rect x="296" y="44" width="16" height="36"/>
        </g>
        <!-- Rising chart polyline -->
        <polyline points="196,63 214,53 230,57 248,40 264,44 282,27 298,32 316,16" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="316" cy="16" r="3.4" fill="#127A5A" stroke="#FFFFFF" stroke-width="1"/>
        <!-- Central 23/5 clock medallion -->
        <circle cx="164" cy="41" r="24" fill="#0D1E35" stroke="#F4C95D" stroke-width="2.2"/>
        <path d="M164 17 A24 24 0 1 1 151 21" fill="none" stroke="#39C59A" stroke-width="3" stroke-linecap="round"/>
        <text x="164" y="40" text-anchor="middle" font-size="13.5" font-weight="900" fill="#FFFFFF" font-family="'Barlow Condensed',sans-serif">23/5</text>
        <text x="164" y="51" text-anchor="middle" font-size="6.8" font-weight="700" fill="#F4C95D" font-family="'Inter',sans-serif">9 PM ET</text>
        <text x="30" y="13" font-size="7.2" font-weight="800" fill="#B7D2F0" font-family="'Inter',sans-serif">NEW YORK</text>
        <text x="316" y="13" text-anchor="end" font-size="7.2" font-weight="800" fill="#18273A" font-family="'Inter',sans-serif">TOKYO · ASIA</text>
      </svg>`;

    default:
      return "";
  }
}

export function renderFeatureScene(key) {
  switch (key) {
    case "rekodiq":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="52" fill="#E9DAC0"/>
        <circle cx="168" cy="13" r="7" fill="#FFF2B2"/>
        <path d="M0 38 L34 20 L74 31 L114 15 L158 29 L194 21 L194 52 L0 52 Z" fill="#C49A6E"/>
        <path d="M0 44 L44 30 L96 40 L144 27 L194 38 L194 52 L0 52 Z" fill="#8F613C"/>
        <polygon points="34,42 40,18 46,42" fill="#2A2421"/>
        <rect x="49" y="31" width="18" height="11" fill="#2A2421"/>
        <!-- Rescue helicopter -->
        <g transform="translate(102, 10)" fill="#1A2C40">
          <rect x="2" y="0" width="30" height="1.8" rx="1"/>
          <rect x="16" y="1.8" width="2.2" height="3.5"/>
          <path d="M9 5 Q20 4 27 8 Q27 12 20 13 L8 13 Q5 10 9 5 Z"/>
          <rect x="25" y="7" width="14" height="2.2"/>
          <rect x="38" y="4" width="2" height="6.5"/>
        </g>
        <rect x="128" y="34" width="58" height="13" rx="2" fill="#8C3B14"/>
        <text x="157" y="43" text-anchor="middle" font-size="7.2" font-weight="900" fill="#FFFFFF" font-family="'Barlow Condensed',sans-serif">8 DEAD · 1,000+</text>
      </svg>`;

    case "bitcoin":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="52" fill="#182436"/>
        <rect x="28" y="16" width="10" height="8" fill="#D94B43"/>
        <rect x="42" y="20" width="10" height="10" fill="#C82829"/>
        <rect x="56" y="25" width="10" height="12" fill="#B81D24"/>
        <rect x="70" y="31" width="10" height="12" fill="#A0161C"/>
        <rect x="84" y="36" width="10" height="9" fill="#E06D3B"/>
        <rect x="98" y="34" width="10" height="8" fill="#39B58A"/>
        <polyline points="24,16 33,20 47,25 61,32 75,38 89,41 103,37 118,38" fill="none" stroke="#FFD166" stroke-width="1.8"/>
        <!-- Vector Bitcoin coin -->
        <circle cx="152" cy="26" r="17" fill="#F29E23" stroke="#FFE08A" stroke-width="1.6"/>
        <line x1="150" y1="16" x2="150" y2="36" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="154.5" y1="16" x2="154.5" y2="36" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        <text x="152" y="32" text-anchor="middle" font-size="17" font-weight="900" fill="#FFFFFF" font-family="'Inter',sans-serif">B</text>
        <text x="26" y="12" font-size="7.4" font-weight="800" fill="#FFB3AE" font-family="'Inter',sans-serif">$60K → ~$41K</text>
      </svg>`;

    case "israel":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="52" fill="#F0F4F8"/>
        <text x="30" y="13" font-size="7.3" font-weight="800" fill="#17385C" font-family="'Inter',sans-serif">KNESSET LARGEST FACTIONS</text>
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
        <rect width="194" height="37" fill="#5A6F85"/>
        <g fill="#2F3F52">
          <circle cx="32" cy="7" r="13"/><circle cx="58" cy="5" r="15"/><circle cx="92" cy="8" r="14"/>
          <circle cx="128" cy="6" r="15"/><circle cx="164" cy="8" r="13"/>
        </g>
        <g stroke="#CFE2F5" stroke-width="1">
          <line x1="22" y1="13" x2="14" y2="33"/><line x1="48" y1="11" x2="40" y2="31"/>
          <line x1="76" y1="14" x2="68" y2="34"/><line x1="104" y1="11" x2="96" y2="31"/>
          <line x1="134" y1="13" x2="126" y2="33"/><line x1="164" y1="11" x2="156" y2="31"/>
        </g>
        <polygon points="16,38 36,22 56,38" fill="#DCD4C4" stroke="#6E6658" stroke-width="0.9"/>
        <polygon points="64,38 88,19 112,38" fill="#EAE3D6" stroke="#6E6658" stroke-width="0.9"/>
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
        <path d="M46 40 L68 30 L118 30 L148 37 L158 40 L152 44 L46 44 Z" fill="#1E3C72"/>
        <path d="M74 30 L96 25 L110 30 Z" fill="#E63946"/>
        <rect x="44" y="27" width="12" height="4" fill="#F4C95D"/>
        <rect x="48" y="31" width="3" height="8" fill="#E63946"/>
        <rect x="148" y="40" width="14" height="3" fill="#F4C95D"/>
        <circle cx="66" cy="43" r="6.8" fill="#111" stroke="#6E7B8B" stroke-width="1.4"/>
        <circle cx="66" cy="43" r="2.6" fill="#E63946"/>
        <circle cx="136" cy="43" r="6.8" fill="#111" stroke="#6E7B8B" stroke-width="1.4"/>
        <circle cx="136" cy="43" r="2.6" fill="#E63946"/>
        <text x="28" y="14" font-size="8.4" font-weight="900" fill="#F4C95D" font-family="'Barlow Condensed',sans-serif" letter-spacing="0.4">P1 HADJAR · 1:23.956</text>
      </svg>`;

    case "chess":
      return `
      <svg viewBox="0 0 194 52" width="194" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="194" height="52" fill="#EFE7D6"/>
        <rect x="10" y="33" width="22" height="14" fill="#8C6239"/><rect x="32" y="33" width="22" height="14" fill="#F8F3E8"/>
        <rect x="54" y="33" width="22" height="14" fill="#8C6239"/><rect x="76" y="33" width="22" height="14" fill="#F8F3E8"/>
        <rect x="98" y="33" width="22" height="14" fill="#8C6239"/>
        <rect x="10" y="21" width="22" height="12" fill="#F8F3E8"/><rect x="32" y="21" width="22" height="12" fill="#8C6239"/>
        <rect x="54" y="21" width="22" height="12" fill="#F8F3E8"/><rect x="76" y="21" width="22" height="12" fill="#8C6239"/>
        <rect x="98" y="21" width="22" height="12" fill="#F8F3E8"/>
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
        <rect width="194" height="20" fill="#D9481A"/>
        <rect y="20" width="194" height="17" fill="#EE8326"/>
        <rect y="37" width="194" height="15" fill="#F8C862"/>
        <circle cx="148" cy="23" r="14" fill="#FFF3B0"/>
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
        <circle cx="118" cy="23" r="13" fill="#D99B9D"/>
        <circle cx="118" cy="23" r="7.5" fill="#C85A5F"/>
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
        <path d="M36 43 Q74 13 134 25 Q152 29 144 41 Q100 31 54 47 Z" fill="#2A9D5C"/>
        <path d="M54 39 Q84 17 128 27 Q134 33 118 38 Q86 29 66 42 Z" fill="#F4C93B"/>
        <path d="M74 34 Q94 21 118 28 Q116 34 96 35 Z" fill="#E86A1E"/>
        <ellipse cx="100" cy="29" rx="10" ry="4.4" fill="#D92027"/>
        <rect x="128" y="5" width="58" height="14" rx="2" fill="#D96B16"/>
        <text x="157" y="14.5" text-anchor="middle" font-size="7.3" font-weight="900" fill="#FFFFFF" font-family="'Barlow Condensed',sans-serif">LVL 3 ENHANCED</text>
        <text x="25" y="14" font-size="6.9" font-weight="800" fill="#B7D0E8" font-family="'Inter',sans-serif">AR · MS · TN · AL</text>
      </svg>`;

    default:
      return "";
  }
}
