export const EDITION = {
  mastheadTitle: "THE SUNDAY DISPATCH",
  mastheadSub: "All the world's verified news on one page  ·  25 dated stories  ·  All 6 inhabited continents  ·  11 fields",
  dateTop: "SUNDAY",
  dateBottom: "6 DECEMBER 2026",
  bannerTeaser:
    "Wall Street opens 23/5 trading  ·  The Gambia counts marbles  ·  Iran claims 5 tankers ablaze  ·  Israel coalition deadline  ·  F1 finale & Chess Game 10",
  kpis: [
    { val: "23/5", sup: "1", label: "US stock trading hours launch Sun 9 PM ET" },
    { val: "1.15M", sup: "2", label: "Voters in The Gambia marble tally" },
    { val: "5", sup: "3", label: "Hormuz tankers ablaze (IRGC claim)" },
    { val: "28 days", sup: "4", label: "Israel coalition mandate expires" },
    { val: "600k+", sup: "6", label: "Russian war dead (MI6 estimate)" },
    { val: "44°C+", sup: "7", label: "Australia extreme heat & fire bans" },
  ],
  timeline: [
    { t: "00:00 UTC", txt: "Australia fire bans" },
    { t: "12:00 UTC", txt: "Chengdu table tennis" },
    { t: "13:00 UTC", txt: "F1 Abu Dhabi finale" },
    { t: "14:00 UTC", txt: "Chess G10 & Tyne-Wear" },
    { t: "16:30 UTC", txt: "Spurs v Arsenal" },
    { t: "9 PM ET", txt: "US 23/5 trading" },
  ],
  dateCheck:
    "F-16 crash off Oman (Thu 4 Dec) · Fujian tunnel fire, 26 dead (Fri 4 Dec) · Mercosur rift (Thu 4 Dec) · UAE Sudan Quad exit (Tue 2 Dec) · Guinea-Bissau vote (delayed to 2028) · Sri Lanka 2026 budget (2025)",
  provenance:
    "SOURCES: AP · Reuters · UN · BOM · IEC Gambia · IAEA · WMO · WHO · FIA · FIDE · Nasdaq · Guardian. Claims explicitly marked unverified. All 25 items occurred, continue, or broke Sun 6 Dec 2026 (any time zone).",
};

export const LEADS = [
  {
    id: 1,
    region: "AMERICAS · FINANCE",
    status: "TODAY",
    accent: "#0E6B74",
    headline: "Wall Street opens 23/5 overnight stock trading",
    summary:
      "Nasdaq, NYSE Arca, Cboe EDGX, MEMX & 24X launch 9 PM–4 AM ET Sunday sessions (1-hr daily pause), linking US equities directly to Asia's daytime hours.",
    why: "Biggest structural expansion of US stock-exchange hours in decades.",
    source: "Nasdaq · NYSE · Sidley",
    lat: 40.7,
    lon: -74.0,
    sceneKey: "wallstreet",
  },
  {
    id: 2,
    region: "AFRICA · ELECTIONS",
    status: "OFFICIAL",
    accent: "#1F704B",
    headline: "Marbles decide: Gambia counts, result tonight",
    summary:
      "Electoral commission tallies 53 districts (>1.15M voters) after Saturday's marble-in-drum vote as Pres. Barrow faces six rivals.",
    why: "Simple-plurality marble ballot with no runoff decides West African leadership.",
    source: "IEC Gambia · AP",
    lat: 13.5,
    lon: -16.6,
    sceneKey: "gambia",
  },
  {
    id: 3,
    region: "MIDDLE EAST · HORMUZ",
    status: "CLAIM",
    accent: "#B8252A",
    headline: "Iran: five oil tankers ablaze in the strait",
    summary:
      "IRGC navy claims five unauthorized oil ships exploded east of Hormuz; independent monitors and AP have not verified the account.",
    why: "Heightens maritime risk in the world's top oil chokepoint amid US-Iran conflict.",
    source: "IRGC · Al Jazeera · AP",
    lat: 26.2,
    lon: 56.2,
    sceneKey: "hormuz",
  },
];

export const CARDS = [
  {
    id: 4,
    region: "ISRAEL · POLITICS",
    status: "TODAY",
    accent: "#1C4B82",
    headline: "Israel coalition deadline hits tonight",
    summary:
      "Eisenkot's 28-day Knesset mandate expires Sunday; vows no extension amid final UTJ talks to unseat Netanyahu.",
    source: "Times of Israel · Guardian",
    lat: 31.8,
    lon: 35.2,
  },
  {
    id: 5,
    region: "PAKISTAN · SECURITY",
    status: "OFFICIAL",
    accent: "#6B3FA0",
    headline: "Reko Diq mine siege ends: 8 killed",
    summary:
      "Forces evacuate 1,000+ workers after separatist raid kills 1 Australian, 2 South Africans & 5 locals; Barrick halts site.",
    source: "Al Jazeera · Barrick",
    lat: 29.1,
    lon: 62.0,
  },
  {
    id: 6,
    region: "EUROPE · UKRAINE",
    status: "REPORTED",
    accent: "#205493",
    headline: "MI6: 600,000 Russian war dead",
    summary:
      "UK spy chief cites 1.6M total Russian casualties & AI war risks; five EU states resist Germany's uncapped Kyiv aid.",
    source: "UK Gov · EU · LA Times",
    lat: 50.4,
    lon: 24.0,
  },
  {
    id: 7,
    region: "AUSTRALIA · CLIMATE",
    status: "OFFICIAL",
    accent: "#C84B1C",
    headline: "44°C+ heatwave & total fire bans",
    summary:
      "Mid-40s °C in northern South Australia and 39°C Western Sydney trigger BoM extreme heatwave alerts across SE Australia.",
    source: "BOM · Guardian",
    lat: -34.2,
    lon: 145.5,
  },
  {
    id: 8,
    region: "ABU DHABI · F1",
    status: "TODAY",
    accent: "#A41E24",
    headline: "F1 finale: Hadjar on maiden pole",
    summary:
      "Red Bull rookie leads 2026 champion Kimi Antonelli by 0.117s at Yas Marina; Red Bull & McLaren tied for 3rd.",
    source: "Formula 1 · FIA",
    lat: 24.5,
    lon: 54.4,
  },
  {
    id: 9,
    region: "GENEVA · CHESS",
    status: "TODAY",
    accent: "#533A7B",
    headline: "Game 10: Gukesh trails 5½–3½",
    summary:
      "Defending champion D. Gukesh has White vs. Javokhir Sindarov with five classical games left in the 14-game match.",
    source: "FIDE · Guardian",
    lat: 46.2,
    lon: 6.1,
  },
  {
    id: 10,
    region: "US SOUTH · WEATHER",
    status: "OFFICIAL",
    accent: "#B85D14",
    headline: "Level-3 storm & tornado risk today",
    summary:
      "NWS/SPC warns of 70+ mph winds, flood watches & possible strong tornadoes from Arkansas across the Tennessee Valley.",
    source: "NWS · TEMA",
    lat: 36.1,
    lon: -86.8,
  },
  {
    id: 11,
    region: "DOHA · DIPLOMACY",
    status: "OFFICIAL",
    accent: "#7A4B1E",
    headline: "Doha Forum wraps; UN chief warns",
    summary:
      "6,750 delegates from 126 nations close Day 2 mediation & AI talks as Guterres calls the UN Security Council 'paralysed.'",
    source: "Doha Forum · UN",
    lat: 25.3,
    lon: 51.5,
  },
];

export const ALSO_LEFT = [
  { id: 12, place: "SOUTH CHINA SEA", text: "Manila & Beijing trade blame after China Coast Guard water-cannon clash with Philippine ship off Luzon." },
  { id: 13, place: "CRYPTO MARKETS", text: "Bitcoin tumbles into low-$40k range Sunday after US security warnings to speed post-quantum encryption." },
  { id: 14, place: "UKRAINE · IAEA", text: "Zaporizhzhia nuclear plant reconnected to 330 kV backup power line after IAEA-brokered truce repairs." },
  { id: 15, place: "FORT HOOD · US", text: "Global reaction after firing-squad execution of Nidal Hasan (Sat 19:17 UTC / Sun Asia), 1st since 1961." },
  { id: 16, place: "INDIA", text: "PM Modi closes 61st All-India Police Chiefs summit at IISER Tirupati focused on cyber & AI policing." },
  { id: 17, place: "CHENGDU · CHINA", text: "China faces Japan at 20:00 local time in the 2026 ITTF Mixed Team World Cup table tennis final." },
  { id: 18, place: "ENGLAND · DERBIES", text: "Premier League derby Sunday: Newcastle host Sunderland (14:00 GMT) & Spurs face Arsenal (16:30 GMT)." },
];

export const ALSO_RIGHT = [
  { id: 19, place: "LATIN AMERICA", text: "WMO warns record El Niño runs into 2027 as heavy rains & coastal floods threaten Ecuador and Peru." },
  { id: 20, place: "GERMANY", text: "Bundesliga Revierderby sees Schalke 04 host Dortmund (15:30 CET); Europe's largest Hanukkah menorah lit." },
  { id: 21, place: "DR CONGO · WHO", text: "Bundibugyo Ebola emergency monitored in Ituri & Nord Kivu: 12,550 confirmed cases and 6,209 deaths." },
  { id: 22, place: "LEBANON", text: "Hezbollah's Naim Qassem vows indefinite protests over Beirut cabinet referral of seized explosives case." },
  { id: 23, place: "FINLAND & SPAIN", text: "Finland marks 109th Independence Day (Pori parade & Helsinki torches); Spain observes Constitution Day." },
  { id: 24, place: "CUBA & BRAZIL", text: "Havana probes political leaflet drop; Brazil's Supreme Court weighs sentence rules amid Bolsonaro trial." },
  { id: 25, place: "UNITED KINGDOM", text: "UK awards major quantum-computing contract to Quantinuum as leaders push urgent national AI safeguards." },
];
