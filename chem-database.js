// Расширенная выверенная база тривиальных названий по химии с уровнями сложности:
// level: 'oge' | 'ege' | 'olymp'
// section: 'inorganic' | 'organic-hydrocarbons' | 'organic-oxygen' | 'organic-nitrogen'
// Все связи к бензольному кольцу выходят строго из вершин (углов) шестиугольника!

const CHEM_SVG = {
  // Бензол (C6H6) — острые углы слева/справа
  benzene: `<svg viewBox="0 0 80 60" width="66" height="50" class="chem-svg" aria-label="Бензол">
    <polygon points="62,30 51,49 29,49 18,30 29,11 51,11" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="40" cy="30" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
  </svg>`,

  // Толуол (метилбензол) — связь строго из правого угла (58,30)
  toluene: `<svg viewBox="0 0 132 60" width="110" height="50" class="chem-svg" aria-label="Толуол">
    <polygon points="58,30 47,49 25,49 14,30 25,11 47,11" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="36" cy="30" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="58" y1="30" x2="78" y2="30" stroke="currentColor" stroke-width="2"/>
    <text x="82" y="35" font-size="14" font-weight="700" fill="currentColor">CH<tspan dy="4" font-size="10">3</tspan></text>
  </svg>`,

  // Стирол (винилбензол) — связь строго из правого угла (56,30)
  styrene: `<svg viewBox="0 0 176 60" width="148" height="50" class="chem-svg" aria-label="Стирол">
    <polygon points="56,30 45,49 23,49 12,30 23,11 45,11" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="34" cy="30" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="56" y1="30" x2="74" y2="30" stroke="currentColor" stroke-width="2"/>
    <text x="78" y="35" font-size="14" font-weight="700" fill="currentColor">CH=CH<tspan dy="4" font-size="10">2</tspan></text>
  </svg>`,

  // Кумол (изопропилбензол) — связь строго из правого угла (56,41)
  cumene: `<svg viewBox="0 0 166 82" width="140" height="68" class="chem-svg" aria-label="Кумол">
    <polygon points="56,41 45,60 23,60 12,41 23,22 45,22" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="34" cy="41" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="56" y1="41" x2="76" y2="41" stroke="currentColor" stroke-width="2"/>
    <text x="79" y="46" font-size="14" font-weight="700" fill="currentColor">CH</text>
    <line x1="103" y1="34" x2="119" y2="21" stroke="currentColor" stroke-width="2"/>
    <line x1="103" y1="48" x2="119" y2="61" stroke="currentColor" stroke-width="2"/>
    <text x="122" y="24" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <text x="122" y="66" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
  </svg>`,

  // орто-Ксилол (1,2-диметилбензол) — связи из верхнего и правого верхнего углов
  oXylene: `<svg viewBox="0 0 132 80" width="110" height="66" class="chem-svg" aria-label="орто-Ксилол">
    <polygon points="38,20 59,32 59,56 38,68 17,56 17,32" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="38" cy="44" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="38" y1="20" x2="38" y2="7" stroke="currentColor" stroke-width="2"/>
    <text x="42" y="13" font-size="12" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="59" y1="32" x2="77" y2="24" stroke="currentColor" stroke-width="2"/>
    <text x="80" y="28" font-size="12" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
  </svg>`,

  // мета-Ксилол (1,3-диметилбензол) — связи из верхнего и правого нижнего углов
  mXylene: `<svg viewBox="0 0 132 80" width="110" height="66" class="chem-svg" aria-label="мета-Ксилол">
    <polygon points="38,20 59,32 59,56 38,68 17,56 17,32" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="38" cy="44" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="38" y1="20" x2="38" y2="7" stroke="currentColor" stroke-width="2"/>
    <text x="42" y="13" font-size="12" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="59" y1="56" x2="77" y2="64" stroke="currentColor" stroke-width="2"/>
    <text x="80" y="70" font-size="12" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
  </svg>`,

  // пара-Ксилол (1,4-диметилбензол) — связи строго из левого (56,30) и правого (100,30) углов
  pXylene: `<svg viewBox="0 0 162 60" width="138" height="50" class="chem-svg" aria-label="пара-Ксилол">
    <text x="4" y="35" font-size="13" font-weight="700" fill="currentColor">H<tspan dy="3" font-size="9">3</tspan><tspan dy="-3">C</tspan></text>
    <line x1="36" y1="30" x2="56" y2="30" stroke="currentColor" stroke-width="2"/>
    <polygon points="100,30 89,49 67,49 56,30 67,11 89,11" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="78" cy="30" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="100" y1="30" x2="120" y2="30" stroke="currentColor" stroke-width="2"/>
    <text x="124" y="35" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
  </svg>`,

  // Мезитилен (1,3,5-триметилбензол) — связи из углов 1, 3, 5
  mesitylene: `<svg viewBox="0 0 156 94" width="132" height="78" class="chem-svg" aria-label="Мезитилен">
    <polygon points="78,24 98,36 98,60 78,72 58,60 58,36" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="78" cy="48" r="12" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <line x1="78" y1="24" x2="78" y2="12" stroke="currentColor" stroke-width="1.8"/>
    <text x="78" y="10" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">CH<tspan dy="2.5" font-size="8.5">3</tspan></text>
    <line x1="98" y1="60" x2="112" y2="68" stroke="currentColor" stroke-width="1.8"/>
    <text x="115" y="74" font-size="11.5" font-weight="700" fill="currentColor">CH<tspan dy="2.5" font-size="8.5">3</tspan></text>
    <line x1="58" y1="60" x2="44" y2="68" stroke="currentColor" stroke-width="1.8"/>
    <text x="41" y="74" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">H<tspan dy="2.5" font-size="8.5">3</tspan><tspan dy="-2.5">C</tspan></text>
  </svg>`,

  // Нафталин (C10H8)
  naphthalene: `<svg viewBox="0 0 120 64" width="102" height="52" class="chem-svg" aria-label="Нафталин">
    <polygon points="38,8 59,20 59,44 38,56 17,44 17,20" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="38" cy="32" r="12" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <polygon points="80,8 101,20 101,44 80,56 59,44 59,20" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="80" cy="32" r="12" fill="none" stroke="currentColor" stroke-width="1.7"/>
  </svg>`,

  // Антрацен (C14H10)
  anthracene: `<svg viewBox="0 0 156 60" width="134" height="50" class="chem-svg" aria-label="Антрацен">
    <polygon points="36,8 55,19 55,41 36,52 17,41 17,19" fill="none" stroke="currentColor" stroke-width="1.9"/>
    <circle cx="36" cy="30" r="11" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <polygon points="74,8 93,19 93,41 74,52 55,41 55,19" fill="none" stroke="currentColor" stroke-width="1.9"/>
    <circle cx="74" cy="30" r="11" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <polygon points="112,8 131,19 131,41 112,52 93,41 93,19" fill="none" stroke="currentColor" stroke-width="1.9"/>
    <circle cx="112" cy="30" r="11" fill="none" stroke="currentColor" stroke-width="1.6"/>
  </svg>`,

  // Метан
  methane: `<svg viewBox="0 0 92 78" width="76" height="64" class="chem-svg" aria-label="Метан">
    <text x="46" y="14" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">H</text>
    <line x1="46" y1="18" x2="46" y2="29" stroke="currentColor" stroke-width="1.8"/>
    <text x="16" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">H</text>
    <line x1="23" y1="39" x2="36" y2="39" stroke="currentColor" stroke-width="1.8"/>
    <text x="46" y="44" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="56" y1="39" x2="69" y2="39" stroke="currentColor" stroke-width="1.8"/>
    <text x="76" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">H</text>
    <line x1="46" y1="48" x2="46" y2="59" stroke="currentColor" stroke-width="1.8"/>
    <text x="46" y="73" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">H</text>
  </svg>`,

  // Изобутан
  isobutane: `<svg viewBox="0 0 156 66" width="136" height="58" class="chem-svg" aria-label="Изобутан">
    <text x="24" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="42" y1="20" x2="60" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="76" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH</text>
    <line x1="92" y1="20" x2="110" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="128" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="76" y1="29" x2="76" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="76" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
  </svg>`,

  // Изопентан
  isopentane: `<svg viewBox="0 0 206 66" width="178" height="58" class="chem-svg" aria-label="Изопентан">
    <text x="22" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="40" y1="20" x2="56" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="72" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH</text>
    <line x1="88" y1="20" x2="104" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="124" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">2</tspan></text>
    <line x1="144" y1="20" x2="160" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="180" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="72" y1="29" x2="72" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="72" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
  </svg>`,

  // Неопентан
  neopentane: `<svg viewBox="0 0 156 82" width="134" height="70" class="chem-svg" aria-label="Неопентан">
    <text x="78" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="78" y1="20" x2="78" y2="32" stroke="currentColor" stroke-width="1.8"/>
    <text x="26" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">H<tspan dy="3" font-size="9">3</tspan><tspan dy="-3">C</tspan></text>
    <line x1="45" y1="42" x2="67" y2="42" stroke="currentColor" stroke-width="1.8"/>
    <text x="78" y="46" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="89" y1="42" x2="111" y2="42" stroke="currentColor" stroke-width="1.8"/>
    <text x="130" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="78" y1="51" x2="78" y2="63" stroke="currentColor" stroke-width="1.8"/>
    <text x="78" y="77" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
  </svg>`,

  // Изобутилен
  isobutylene: `<svg viewBox="0 0 156 66" width="136" height="58" class="chem-svg" aria-label="Изобутилен">
    <text x="24" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">2</tspan></text>
    <line x1="43" y1="17" x2="64" y2="17" stroke="currentColor" stroke-width="1.7"/>
    <line x1="43" y1="22" x2="64" y2="22" stroke="currentColor" stroke-width="1.7"/>
    <text x="76" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="88" y1="20" x2="108" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="128" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="76" y1="29" x2="76" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="76" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
  </svg>`,

  // Изопрен
  isoprene: `<svg viewBox="0 0 212 66" width="182" height="58" class="chem-svg" aria-label="Изопрен">
    <text x="22" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">2</tspan></text>
    <line x1="41" y1="17" x2="60" y2="17" stroke="currentColor" stroke-width="1.7"/>
    <line x1="41" y1="22" x2="60" y2="22" stroke="currentColor" stroke-width="1.7"/>
    <text x="72" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="84" y1="20" x2="102" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="118" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH</text>
    <line x1="135" y1="17" x2="154" y2="17" stroke="currentColor" stroke-width="1.7"/>
    <line x1="135" y1="22" x2="154" y2="22" stroke="currentColor" stroke-width="1.7"/>
    <text x="176" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">2</tspan></text>
    <line x1="72" y1="29" x2="72" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="72" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
  </svg>`,

  // Изопропиловый спирт
  isopropanol: `<svg viewBox="0 0 156 66" width="136" height="58" class="chem-svg" aria-label="Изопропанол">
    <text x="24" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="42" y1="20" x2="60" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="76" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH</text>
    <line x1="92" y1="20" x2="110" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="128" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="76" y1="29" x2="76" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="76" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">OH</text>
  </svg>`,

  // Глицерин
  glycerin: `<svg viewBox="0 0 164 66" width="144" height="58" class="chem-svg" aria-label="Глицерин">
    <text x="26" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">2</tspan></text>
    <line x1="45" y1="20" x2="65" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="82" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH</text>
    <line x1="99" y1="20" x2="119" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="138" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">2</tspan></text>
    <line x1="26" y1="29" x2="26" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <line x1="82" y1="29" x2="82" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <line x1="138" y1="29" x2="138" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="26" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">OH</text>
    <text x="82" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">OH</text>
    <text x="138" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">OH</text>
  </svg>`,

  // Фенол — связь строго из правого угла (58,30)
  phenol: `<svg viewBox="0 0 124 60" width="104" height="50" class="chem-svg" aria-label="Фенол">
    <polygon points="58,30 47,49 25,49 14,30 25,11 47,11" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="36" cy="30" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="58" y1="30" x2="78" y2="30" stroke="currentColor" stroke-width="2"/>
    <text x="82" y="35" font-size="14" font-weight="700" fill="currentColor">OH</text>
  </svg>`,

  // Гидрохинон (бензолдиол-1,4) — связи строго из левого (56,30) и правого (100,30) углов
  hydroquinone: `<svg viewBox="0 0 156 60" width="132" height="50" class="chem-svg" aria-label="Гидрохинон">
    <text x="10" y="35" font-size="13.5" font-weight="700" fill="currentColor">HO</text>
    <line x1="36" y1="30" x2="56" y2="30" stroke="currentColor" stroke-width="2"/>
    <polygon points="100,30 89,49 67,49 56,30 67,11 89,11" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="78" cy="30" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="100" y1="30" x2="120" y2="30" stroke="currentColor" stroke-width="2"/>
    <text x="124" y="35" font-size="13.5" font-weight="700" fill="currentColor">OH</text>
  </svg>`,

  // Пирокатехин (бензолдиол-1,2) — связи из верхнего и правого верхнего углов
  catechol: `<svg viewBox="0 0 132 80" width="110" height="66" class="chem-svg" aria-label="Пирокатехин">
    <polygon points="38,20 59,32 59,56 38,68 17,56 17,32" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="38" cy="44" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="38" y1="20" x2="38" y2="7" stroke="currentColor" stroke-width="2"/>
    <text x="42" y="13" font-size="12" font-weight="700" fill="currentColor">OH</text>
    <line x1="59" y1="32" x2="77" y2="24" stroke="currentColor" stroke-width="2"/>
    <text x="80" y="28" font-size="12" font-weight="700" fill="currentColor">OH</text>
  </svg>`,

  // Формальдегид
  formaldehyde: `<svg viewBox="0 0 120 64" width="104" height="54" class="chem-svg" aria-label="Формальдегид">
    <text x="60" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O</text>
    <line x1="57" y1="19" x2="57" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <line x1="63" y1="19" x2="63" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <text x="24" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">H</text>
    <line x1="33" y1="43" x2="49" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="60" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="71" y1="43" x2="87" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="96" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">H</text>
  </svg>`,

  // Ацетальдегид
  acetaldehyde: `<svg viewBox="0 0 144 64" width="124" height="54" class="chem-svg" aria-label="Ацетальдегид">
    <text x="80" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O</text>
    <line x1="77" y1="19" x2="77" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <line x1="83" y1="19" x2="83" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <text x="28" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9.5">3</tspan></text>
    <line x1="48" y1="43" x2="68" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="80" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="92" y1="43" x2="110" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="120" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">H</text>
  </svg>`,

  // Акролеин
  acrolein: `<svg viewBox="0 0 192 64" width="166" height="54" class="chem-svg" aria-label="Акролеин">
    <text x="132" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O</text>
    <line x1="129" y1="19" x2="129" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <line x1="135" y1="19" x2="135" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <text x="24" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">2</tspan></text>
    <line x1="43" y1="41" x2="61" y2="41" stroke="currentColor" stroke-width="1.7"/>
    <line x1="43" y1="46" x2="61" y2="46" stroke="currentColor" stroke-width="1.7"/>
    <text x="78" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH</text>
    <line x1="95" y1="43" x2="119" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="132" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="144" y1="43" x2="162" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="172" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">H</text>
  </svg>`,

  // Глиоксаль (этандиаль)
  glyoxal: `<svg viewBox="0 0 156 64" width="136" height="54" class="chem-svg" aria-label="Глиоксаль">
    <text x="54" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O</text>
    <line x1="51" y1="19" x2="51" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <line x1="57" y1="19" x2="57" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <text x="102" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O</text>
    <line x1="99" y1="19" x2="99" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <line x1="105" y1="19" x2="105" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <text x="20" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">H</text>
    <line x1="29" y1="43" x2="43" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="54" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="65" y1="43" x2="91" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="102" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="113" y1="43" x2="127" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="136" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">H</text>
  </svg>`,

  // Ацетон
  acetone: `<svg viewBox="0 0 160 64" width="138" height="54" class="chem-svg" aria-label="Ацетон">
    <text x="80" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O</text>
    <line x1="77" y1="19" x2="77" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <line x1="83" y1="19" x2="83" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <text x="26" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9.5">3</tspan></text>
    <line x1="46" y1="43" x2="68" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="80" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="92" y1="43" x2="114" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="134" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9.5">3</tspan></text>
  </svg>`,

  // Муравьиная кислота
  formicAcid: `<svg viewBox="0 0 136 64" width="118" height="54" class="chem-svg" aria-label="Муравьиная кислота">
    <text x="62" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O</text>
    <line x1="59" y1="19" x2="59" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <line x1="65" y1="19" x2="65" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <text x="24" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">H</text>
    <line x1="34" y1="43" x2="51" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="62" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="73" y1="43" x2="91" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="108" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">OH</text>
  </svg>`,

  // Уксусная кислота
  aceticAcid: `<svg viewBox="0 0 162 64" width="140" height="54" class="chem-svg" aria-label="Уксусная кислота">
    <text x="82" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O</text>
    <line x1="79" y1="19" x2="79" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <line x1="85" y1="19" x2="85" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <text x="28" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9.5">3</tspan></text>
    <line x1="48" y1="43" x2="70" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="82" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="94" y1="43" x2="114" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="132" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">OH</text>
  </svg>`,

  // Молочная кислота
  lacticAcid: `<svg viewBox="0 0 184 66" width="158" height="58" class="chem-svg" aria-label="Молочная кислота">
    <text x="24" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="43" y1="20" x2="61" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="77" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH</text>
    <line x1="93" y1="20" x2="111" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="142" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">COOH</text>
    <line x1="77" y1="29" x2="77" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="77" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">OH</text>
  </svg>`,

  // Пировиноградная кислота (2-оксопропановая)
  pyruvicAcid: `<svg viewBox="0 0 184 64" width="158" height="54" class="chem-svg" aria-label="Пировиноградная кислота">
    <text x="77" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O</text>
    <line x1="74" y1="19" x2="74" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <line x1="80" y1="19" x2="80" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <text x="24" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="43" y1="43" x2="65" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="77" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="89" y1="43" x2="111" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="142" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">COOH</text>
  </svg>`,

  // Бензойная кислота — связь строго из правого угла (56,30)
  benzoicAcid: `<svg viewBox="0 0 152 60" width="130" height="50" class="chem-svg" aria-label="Бензойная кислота">
    <polygon points="56,30 45,49 23,49 12,30 23,11 45,11" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="34" cy="30" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="56" y1="30" x2="76" y2="30" stroke="currentColor" stroke-width="2"/>
    <text x="80" y="35" font-size="14" font-weight="700" fill="currentColor">COOH</text>
  </svg>`,

  // Терефталевая кислота — связи строго из левого (66,30) и правого (110,30) углов
  terephthalicAcid: `<svg viewBox="0 0 186 60" width="160" height="50" class="chem-svg" aria-label="Терефталевая кислота">
    <text x="4" y="35" font-size="12.5" font-weight="700" fill="currentColor">HOOC</text>
    <line x1="48" y1="30" x2="66" y2="30" stroke="currentColor" stroke-width="2"/>
    <polygon points="110,30 99,49 77,49 66,30 77,11 99,11" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="88" cy="30" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="110" y1="30" x2="128" y2="30" stroke="currentColor" stroke-width="2"/>
    <text x="131" y="35" font-size="12.5" font-weight="700" fill="currentColor">COOH</text>
  </svg>`,

  // Салициловая кислота — связи из верхнего и правого верхнего углов
  salicylicAcid: `<svg viewBox="0 0 152 82" width="128" height="68" class="chem-svg" aria-label="Салициловая кислота">
    <polygon points="38,22 59,34 59,58 38,70 17,58 17,34" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="38" cy="46" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="38" y1="22" x2="38" y2="9" stroke="currentColor" stroke-width="2"/>
    <text x="42" y="14" font-size="12" font-weight="700" fill="currentColor">COOH</text>
    <line x1="59" y1="34" x2="77" y2="26" stroke="currentColor" stroke-width="2"/>
    <text x="80" y="30" font-size="12" font-weight="700" fill="currentColor">OH</text>
  </svg>`,

  // Анилин — связь строго из правого угла (58,30)
  aniline: `<svg viewBox="0 0 132 60" width="110" height="50" class="chem-svg" aria-label="Анилин">
    <polygon points="58,30 47,49 25,49 14,30 25,11 47,11" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="36" cy="30" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="58" y1="30" x2="78" y2="30" stroke="currentColor" stroke-width="2"/>
    <text x="82" y="35" font-size="14" font-weight="700" fill="currentColor">NH<tspan dy="4" font-size="10">2</tspan></text>
  </svg>`,

  // Триметиламин
  trimethylamine: `<svg viewBox="0 0 156 66" width="136" height="58" class="chem-svg" aria-label="Триметиламин">
    <text x="26" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">H<tspan dy="3" font-size="9">3</tspan><tspan dy="-3">C</tspan></text>
    <line x1="45" y1="20" x2="66" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="78" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">N</text>
    <line x1="90" y1="20" x2="111" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="130" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="78" y1="29" x2="78" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="78" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
  </svg>`,

  // Нитробензол — связь строго из правого угла (58,30)
  nitrobenzene: `<svg viewBox="0 0 132 60" width="110" height="50" class="chem-svg" aria-label="Нитробензол">
    <polygon points="58,30 47,49 25,49 14,30 25,11 47,11" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="36" cy="30" r="13" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <line x1="58" y1="30" x2="78" y2="30" stroke="currentColor" stroke-width="2"/>
    <text x="82" y="35" font-size="14" font-weight="700" fill="currentColor">NO<tspan dy="4" font-size="10">2</tspan></text>
  </svg>`,

  // Тротил (2,4,6-тринитротолуол) — связи из углов 1, 2, 4, 6
  tnt: `<svg viewBox="0 0 156 96" width="132" height="80" class="chem-svg" aria-label="2,4,6-Тринитротолуол">
    <polygon points="78,24 98,36 98,60 78,72 58,60 58,36" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="78" cy="48" r="12" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <line x1="78" y1="24" x2="78" y2="13" stroke="currentColor" stroke-width="1.8"/>
    <text x="78" y="11" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">CH<tspan dy="2.5" font-size="8.5">3</tspan></text>
    <line x1="98" y1="36" x2="112" y2="29" stroke="currentColor" stroke-width="1.8"/>
    <text x="114" y="33" font-size="11.5" font-weight="700" fill="currentColor">NO<tspan dy="2.5" font-size="8.5">2</tspan></text>
    <line x1="58" y1="36" x2="44" y2="29" stroke="currentColor" stroke-width="1.8"/>
    <text x="42" y="33" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">O<tspan dy="2.5" font-size="8.5">2</tspan><tspan dy="-2.5">N</tspan></text>
    <line x1="78" y1="72" x2="78" y2="83" stroke="currentColor" stroke-width="1.8"/>
    <text x="78" y="93" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">NO<tspan dy="2.5" font-size="8.5">2</tspan></text>
  </svg>`,

  // Пикриновая кислота (2,4,6-тринитрофенол)
  picricAcid: `<svg viewBox="0 0 156 96" width="132" height="80" class="chem-svg" aria-label="2,4,6-Тринитрофенол">
    <polygon points="78,24 98,36 98,60 78,72 58,60 58,36" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="78" cy="48" r="12" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <line x1="78" y1="24" x2="78" y2="13" stroke="currentColor" stroke-width="1.8"/>
    <text x="78" y="11" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">OH</text>
    <line x1="98" y1="36" x2="112" y2="29" stroke="currentColor" stroke-width="1.8"/>
    <text x="114" y="33" font-size="11.5" font-weight="700" fill="currentColor">NO<tspan dy="2.5" font-size="8.5">2</tspan></text>
    <line x1="58" y1="36" x2="44" y2="29" stroke="currentColor" stroke-width="1.8"/>
    <text x="42" y="33" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">O<tspan dy="2.5" font-size="8.5">2</tspan><tspan dy="-2.5">N</tspan></text>
    <line x1="78" y1="72" x2="78" y2="83" stroke="currentColor" stroke-width="1.8"/>
    <text x="78" y="93" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">NO<tspan dy="2.5" font-size="8.5">2</tspan></text>
  </svg>`,

  // Пиридин
  pyridine: `<svg viewBox="0 0 80 68" width="68" height="58" class="chem-svg" aria-label="Пиридин">
    <polyline points="31,52 19,44 19,20 40,8 61,20 61,44 49,52" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="24" y1="22" x2="24" y2="41" stroke="currentColor" stroke-width="1.6"/>
    <line x1="40" y1="14" x2="56" y2="23" stroke="currentColor" stroke-width="1.6"/>
    <line x1="56" y1="41" x2="45" y2="48" stroke="currentColor" stroke-width="1.6"/>
    <text x="40" y="60" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">N</text>
  </svg>`,

  // Пиррол
  pyrrole: `<svg viewBox="0 0 84 68" width="72" height="58" class="chem-svg" aria-label="Пиррол">
    <polyline points="29,52 17,34 26,12 58,12 67,34 55,52" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="23" y1="33" x2="30" y2="17" stroke="currentColor" stroke-width="1.6"/>
    <line x1="61" y1="33" x2="54" y2="17" stroke="currentColor" stroke-width="1.6"/>
    <text x="42" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">NH</text>
  </svg>`,

  // Имидазол (C3H4N2)
  imidazole: `<svg viewBox="0 0 88 68" width="74" height="58" class="chem-svg" aria-label="Имидазол">
    <polyline points="30,52 18,34 27,13 55,13" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="65" y1="28" x2="57" y2="50" stroke="currentColor" stroke-width="2"/>
    <line x1="24" y1="33" x2="31" y2="18" stroke="currentColor" stroke-width="1.6"/>
    <line x1="59" y1="30" x2="53" y2="46" stroke="currentColor" stroke-width="1.6"/>
    <text x="64" y="23" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">N</text>
    <text x="44" y="60" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">NH</text>
  </svg>`,

  // Индол (C8H7N)
  indole: `<svg viewBox="0 0 120 68" width="102" height="58" class="chem-svg" aria-label="Индол">
    <polygon points="36,10 56,21 56,43 36,54 16,43 16,21" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="36" cy="32" r="11.5" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <polyline points="56,21 82,14 97,32 86,47" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="56" y1="43" x2="67" y2="48" stroke="currentColor" stroke-width="2"/>
    <line x1="80" y1="19" x2="91" y2="32" stroke="currentColor" stroke-width="1.6"/>
    <text x="79" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">NH</text>
  </svg>`,

  // Хинолин (C9H7N)
  quinoline: `<svg viewBox="0 0 120 66" width="102" height="56" class="chem-svg" aria-label="Хинолин">
    <polygon points="36,8 57,20 57,44 36,56 15,44 15,20" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="36" cy="32" r="12" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <polyline points="57,20 78,8 99,20 99,44 87,51" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="57" y1="44" x2="69" y2="51" stroke="currentColor" stroke-width="2"/>
    <line x1="78" y1="14" x2="94" y2="23" stroke="currentColor" stroke-width="1.6"/>
    <line x1="94" y1="41" x2="84" y2="47" stroke="currentColor" stroke-width="1.6"/>
    <text x="78" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">N</text>
  </svg>`,

  // Мочевина
  urea: `<svg viewBox="0 0 164 64" width="142" height="54" class="chem-svg" aria-label="Мочевина">
    <text x="82" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O</text>
    <line x1="79" y1="19" x2="79" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <line x1="85" y1="19" x2="85" y2="33" stroke="currentColor" stroke-width="1.7"/>
    <text x="28" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">H<tspan dy="3" font-size="9.5">2</tspan><tspan dy="-3">N</tspan></text>
    <line x1="48" y1="43" x2="70" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="82" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">C</text>
    <line x1="94" y1="43" x2="116" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="136" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">NH<tspan dy="3" font-size="9.5">2</tspan></text>
  </svg>`,

  // Аланин
  alanine: `<svg viewBox="0 0 184 66" width="158" height="58" class="chem-svg" aria-label="Аланин">
    <text x="24" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="9">3</tspan></text>
    <line x1="43" y1="20" x2="61" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="77" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CH</text>
    <line x1="93" y1="20" x2="111" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="142" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">COOH</text>
    <line x1="77" y1="29" x2="77" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="77" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">NH<tspan dy="3" font-size="9">2</tspan></text>
  </svg>`,

  // Валин
  valine: `<svg viewBox="0 0 226 66" width="194" height="58" class="chem-svg" aria-label="Валин">
    <text x="22" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="8.5">3</tspan></text>
    <line x1="39" y1="20" x2="55" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="70" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">CH</text>
    <line x1="85" y1="20" x2="103" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="118" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">CH</text>
    <line x1="133" y1="20" x2="151" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="182" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">COOH</text>
    <line x1="70" y1="29" x2="70" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="70" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="8.5">3</tspan></text>
    <line x1="118" y1="29" x2="118" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="118" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">NH<tspan dy="3" font-size="8.5">2</tspan></text>
  </svg>`,

  // Серин
  serine: `<svg viewBox="0 0 218 66" width="188" height="58" class="chem-svg" aria-label="Серин">
    <text x="20" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">HO</text>
    <line x1="34" y1="20" x2="48" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="66" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="8.5">2</tspan></text>
    <line x1="84" y1="20" x2="100" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="115" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">CH</text>
    <line x1="130" y1="20" x2="146" y2="20" stroke="currentColor" stroke-width="1.8"/>
    <text x="176" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">COOH</text>
    <line x1="115" y1="29" x2="115" y2="43" stroke="currentColor" stroke-width="1.8"/>
    <text x="115" y="57" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">NH<tspan dy="3" font-size="8.5">2</tspan></text>
  </svg>`,

  // Фенилаланин — связь строго из правого угла (50,34)
  phenylalanine: `<svg viewBox="0 0 238 74" width="202" height="62" class="chem-svg" aria-label="Фенилаланин">
    <polygon points="50,34 40,51 20,51 10,34 20,17 40,17" fill="none" stroke="currentColor" stroke-width="1.9"/>
    <circle cx="30" cy="34" r="11" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <line x1="50" y1="34" x2="64" y2="34" stroke="currentColor" stroke-width="1.8"/>
    <text x="82" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">CH<tspan dy="3" font-size="8.5">2</tspan></text>
    <line x1="100" y1="34" x2="116" y2="34" stroke="currentColor" stroke-width="1.8"/>
    <text x="131" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">CH</text>
    <line x1="146" y1="34" x2="162" y2="34" stroke="currentColor" stroke-width="1.8"/>
    <text x="192" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">COOH</text>
    <line x1="131" y1="43" x2="131" y2="56" stroke="currentColor" stroke-width="1.8"/>
    <text x="131" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">NH<tspan dy="3" font-size="8.5">2</tspan></text>
  </svg>`
};

const CHEM_DATA_V2 = [
  // =========================================================================
  // УРОВЕНЬ 1: ОГЭ (18 веществ — только неорганическая химия)
  // Номера из исходного списка: 1,2,4,5,7,8,9,13,16,19,20-22,25,27,28,30,31
  // =========================================================================
  { id: 'inorg-1', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Питьевая сода', formulaHtml: 'NaHCO<sub>3</sub>', formulaPlain: 'NaHCO3', iupac: 'Гидрокарбонат натрия', note: 'Кислая соль, применяется в кулинарии и медицине' },
  { id: 'inorg-2', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Кальцинированная сода', formulaHtml: 'Na<sub>2</sub>CO<sub>3</sub>', formulaPlain: 'Na2CO3', iupac: 'Карбонат натрия', note: 'Применяется в производстве стекла и моющих средств' },
  { id: 'inorg-4', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Едкий натр (каустическая сода)', formulaHtml: 'NaOH', formulaPlain: 'NaOH', iupac: 'Гидроксид натрия', note: 'Сильная щёлочь, гигроскопичные белые гранулы' },
  { id: 'inorg-5', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Едкое кали', formulaHtml: 'KOH', formulaPlain: 'KOH', iupac: 'Гидроксид калия', note: 'Сильная щёлочь, используется в производстве жидкого мыла' },
  { id: 'inorg-7', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Негашёная известь', formulaHtml: 'CaO', formulaPlain: 'CaO', iupac: 'Оксид кальция', note: 'Основный оксид, бурно реагирует с водой' },
  { id: 'inorg-8', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Гашёная известь', formulaHtml: 'Ca(OH)<sub>2</sub>', formulaPlain: 'Ca(OH)2', iupac: 'Гидроксид кальция', note: 'Водный раствор — известковая вода (реактив на CO₂)' },
  { id: 'inorg-9', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Мел, мрамор, известняк', formulaHtml: 'CaCO<sub>3</sub>', formulaPlain: 'CaCO3', iupac: 'Карбонат кальция', note: 'Нерастворимая в воде соль, основа горных пород' },
  { id: 'inorg-13', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Медный купорос', formulaHtml: 'CuSO<sub>4</sub>·5H<sub>2</sub>O', formulaPlain: 'CuSO4*5H2O', iupac: 'Пентагидрат сульфата меди(II)', note: 'Ярко-синие кристаллы; безводный CuSO₄ — белый' },
  { id: 'inorg-16', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Поваренная (каменная) соль', formulaHtml: 'NaCl', formulaPlain: 'NaCl', iupac: 'Хлорид натрия', note: 'Главная соль морской воды, галит' },
  { id: 'inorg-19', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Нашатырный спирт', formulaHtml: 'NH<sub>3</sub>·H<sub>2</sub>O', formulaPlain: 'NH3*H2O', iupac: 'Гидрат аммиака (водный раствор)', note: 'Раствор аммиака в воде, слабая щёлочь с резким запахом' },
  { id: 'inorg-20', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Калийная (индийская) селитра', formulaHtml: 'KNO<sub>3</sub>', formulaPlain: 'KNO3', iupac: 'Нитрат калия', note: 'Компонент чёрного пороха и минеральное удобрение' },
  { id: 'inorg-21', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Натриевая (чилийская) селитра', formulaHtml: 'NaNO<sub>3</sub>', formulaPlain: 'NaNO3', iupac: 'Нитрат натрия', note: 'Азотное удобрение, окислитель' },
  { id: 'inorg-22', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Аммиачная селитра', formulaHtml: 'NH<sub>4</sub>NO<sub>3</sub>', formulaPlain: 'NH4NO3', iupac: 'Нитрат аммония', note: 'Одно из самых распространённых азотных удобрений' },
  { id: 'inorg-25', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Марганцовка', formulaHtml: 'KMnO<sub>4</sub>', formulaPlain: 'KMnO4', iupac: 'Перманганат калия', note: 'Тёмно-фиолетовые кристаллы, сильный окислитель' },
  { id: 'inorg-27', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Угарный газ', formulaHtml: 'CO', formulaPlain: 'CO', iupac: 'Оксид углерода(II)', note: 'Несолеобразующий оксид, ядовитый газ без запаха' },
  { id: 'inorg-28', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Углекислый газ (сухой лёд)', formulaHtml: 'CO<sub>2</sub>', formulaPlain: 'CO2', iupac: 'Оксид углерода(IV)', note: 'Кислотный оксид, тяжелее воздуха' },
  { id: 'inorg-30', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Бурый газ («лисий хвост»)', formulaHtml: 'NO<sub>2</sub>', formulaPlain: 'NO2', iupac: 'Оксид азота(IV)', note: 'Ядовитый кислотный оксид красно-бурого цвета' },
  { id: 'inorg-31', level: 'oge', section: 'inorganic', group: 'inorganic', trivial: 'Сернистый газ', formulaHtml: 'SO<sub>2</sub>', formulaPlain: 'SO2', iupac: 'Оксид серы(IV)', note: 'Газ с запахом горящей спички, кислотный оксид' },

  // =========================================================================
  // УРОВЕНЬ 2: ЕГЭ — НЕОРГАНИКА (дополнение к ОГЭ — 14 веществ; всего в ЕГЭ 32 неорг.)
  // =========================================================================
  { id: 'inorg-3', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Кристаллическая сода', formulaHtml: 'Na<sub>2</sub>CO<sub>3</sub>·10H<sub>2</sub>O', formulaPlain: 'Na2CO3*10H2O', iupac: 'Декагидрат карбоната натрия', note: 'Кристаллогидрат карбоната натрия' },
  { id: 'inorg-6', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Поташ', formulaHtml: 'K<sub>2</sub>CO<sub>3</sub>', formulaPlain: 'K2CO3', iupac: 'Карбонат калия', note: 'Содержится в древесной золе, калийное удобрение' },
  { id: 'inorg-11', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Природный гипс', formulaHtml: 'CaSO<sub>4</sub>·2H<sub>2</sub>O', formulaPlain: 'CaSO4*2H2O', iupac: 'Дигидрат сульфата кальция', note: 'Кристаллогидрат, применяется в строительстве' },
  { id: 'inorg-14', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Железный купорос', formulaHtml: 'FeSO<sub>4</sub>·7H<sub>2</sub>O', formulaPlain: 'FeSO4*7H2O', iupac: 'Гептагидрат сульфата железа(II)', note: 'Светло-зелёные кристаллы, применяется в садоводстве' },
  { id: 'inorg-15', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Глауберова соль', formulaHtml: 'Na<sub>2</sub>SO<sub>4</sub>·10H<sub>2</sub>O', formulaPlain: 'Na2SO4*10H2O', iupac: 'Декагидрат сульфата натрия', note: 'Прозрачные кристаллы, открыта И. Глаубером' },
  { id: 'inorg-18', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Нашатырь', formulaHtml: 'NH<sub>4</sub>Cl', formulaPlain: 'NH4Cl', iupac: 'Хлорид аммония', note: 'Белая соль, возгоняется при нагревании, используется при пайке' },
  { id: 'inorg-23', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Кальциевая (норвежская) селитра', formulaHtml: 'Ca(NO<sub>3</sub>)<sub>2</sub>', formulaPlain: 'Ca(NO3)2', iupac: 'Нитрат кальция', note: 'Гигроскопичное азотное удобрение' },
  { id: 'inorg-24', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Бертолетова соль', formulaHtml: 'KClO<sub>3</sub>', formulaPlain: 'KClO3', iupac: 'Хлорат калия', note: 'Сильный окислитель, входит в состав спичечных головок' },
  { id: 'inorg-29', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Веселящий газ', formulaHtml: 'N<sub>2</sub>O', formulaPlain: 'N2O', iupac: 'Оксид азота(I)', note: 'Несолеобразующий оксид, применяется в медицине' },
  { id: 'inorg-32', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Кварц, кремнезём', formulaHtml: 'SiO<sub>2</sub>', formulaPlain: 'SiO2', iupac: 'Оксид кремния(IV)', note: 'Атомная кристаллическая решётка, основа речного песка' },
  { id: 'inorg-33', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Корунд (рубин, сапфир)', formulaHtml: 'Al<sub>2</sub>O<sub>3</sub>', formulaPlain: 'Al2O3', iupac: 'Оксид алюминия', note: 'Амфотерный оксид высокой твёрдости' },
  { id: 'inorg-34', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Пирит (серный колчедан)', formulaHtml: 'FeS<sub>2</sub>', formulaPlain: 'FeS2', iupac: 'Дисульфид железа(II)', note: 'Минерал «золото дураков», сырьё для получения H₂SO₄' },
  { id: 'inorg-35', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Магнитный железняк (магнетит)', formulaHtml: 'Fe<sub>3</sub>O<sub>4</sub>', formulaPlain: 'Fe3O4', iupac: 'Смешанный оксид железа(II, III)', note: 'Железная окалина (FeO·Fe₂O₃), обладает магнитными свойствами' },
  { id: 'inorg-36', level: 'ege', section: 'inorganic', group: 'inorganic', trivial: 'Малахит', formulaHtml: '(CuOH)<sub>2</sub>CO<sub>3</sub>', formulaPlain: '(CuOH)2CO3', iupac: 'Гидроксокарбонат меди(II)', note: 'Зелёный поделочный камень, основная соль меди' },

  // =========================================================================
  // УРОВЕНЬ 2: ЕГЭ — ОРГАНИКА: УГЛЕВОДОРОДЫ (17 веществ)
  // =========================================================================
  { id: 'hc-2', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Изобутан', formulaHtml: CHEM_SVG.isobutane, formulaPlain: 'CH3-CH(CH3)-CH3', iupac: '2-метилпропан', note: 'Структурный изомер н-бутана (C₄H₁₀)' },
  { id: 'hc-3', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Изопентан', formulaHtml: CHEM_SVG.isopentane, formulaPlain: 'CH3-CH(CH3)-CH2-CH3', iupac: '2-метилбутан', note: 'Разветвлённый изомер пентана (C₅H₁₂)' },
  { id: 'hc-4', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Неопентан', formulaHtml: CHEM_SVG.neopentane, formulaPlain: 'C(CH3)4', iupac: '2,2-диметилпропан', note: 'Симметричный изомер пентана с четвертичным атомом углерода' },
  { id: 'hc-5', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Этилен', formulaHtml: 'CH<sub>2</sub>=CH<sub>2</sub>', formulaPlain: 'CH2=CH2', iupac: 'Этен', note: 'Простейший алкен, сырьё для полиэтилена' },
  { id: 'hc-6', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Пропилен', formulaHtml: 'CH<sub>2</sub>=CH–CH<sub>3</sub>', formulaPlain: 'CH2=CH-CH3', iupac: 'Пропен', note: 'Мономер полипропилена' },
  { id: 'hc-7', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Изобутилен', formulaHtml: CHEM_SVG.isobutylene, formulaPlain: 'CH2=C(CH3)-CH3', iupac: '2-метилпропен', note: 'Разветвлённый алкен (C₄H₈)' },
  { id: 'hc-8', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Ацетилен', formulaHtml: 'CH≡CH', formulaPlain: 'CH#CH', iupac: 'Этин', note: 'Простейший алкин, применяется для газовой сварки' },
  { id: 'hc-9', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Дивинил', formulaHtml: 'CH<sub>2</sub>=CH–CH=CH<sub>2</sub>', formulaPlain: 'CH2=CH-CH=CH2', iupac: 'Бутадиен-1,3', note: 'Сопряжённый алкадиен, сырьё для синтетического каучука (метод Лебедева)' },
  { id: 'hc-10', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Изопрен', formulaHtml: CHEM_SVG.isoprene, formulaPlain: 'CH2=C(CH3)-CH=CH2', iupac: '2-метилбутадиен-1,3', note: 'Мономер натурального каучука' },
  { id: 'hc-11', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Бензол', formulaHtml: CHEM_SVG.benzene, formulaPlain: 'C6H6', iupac: 'Бензол', note: 'Простейший ароматический углеводород (арен)' },
  { id: 'hc-12', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Толуол', formulaHtml: CHEM_SVG.toluene, formulaPlain: 'C6H5-CH3', iupac: 'Метилбензол', note: 'Ближайший гомолог бензола, окисляется до бензойной кислоты' },
  { id: 'hc-13', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Стирол', formulaHtml: CHEM_SVG.styrene, formulaPlain: 'C6H5-CH=CH2', iupac: 'Винилбензол', note: 'Мономер полистирола и пенопласта' },
  { id: 'hc-14', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Кумол', formulaHtml: CHEM_SVG.cumene, formulaPlain: 'C6H5-CH(CH3)2', iupac: 'Изопропилбензол', note: 'Сырьё для кумольного способа получения фенола и ацетона' },
  { id: 'hc-15', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'орто-Ксилол', formulaHtml: CHEM_SVG.oXylene, formulaPlain: '1,2-(CH3)2C6H4', iupac: '1,2-диметилбензол', note: 'Заместители у соседних атомов углерода кольца' },
  { id: 'hc-16', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'мета-Ксилол', formulaHtml: CHEM_SVG.mXylene, formulaPlain: '1,3-(CH3)2C6H4', iupac: '1,3-диметилбензол', note: 'Заместители через один атом углерода в кольце' },
  { id: 'hc-17', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'пара-Ксилол', formulaHtml: CHEM_SVG.pXylene, formulaPlain: '1,4-(CH3)2C6H4', iupac: '1,4-диметилбензол', note: 'Заместители напротив друг друга, сырьё для лавсана' },
  { id: 'hc-18', level: 'ege', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Нафталин', formulaHtml: CHEM_SVG.naphthalene, formulaPlain: 'C10H8', iupac: 'Нафталин', note: 'Ароматический углеводород с двумя конденсированными кольцами' },

  // =========================================================================
  // УРОВЕНЬ 2: ЕГЭ — ОРГАНИКА: КИСЛОРОДСОДЕРЖАЩИЕ + УГЛЕВОДЫ (26 веществ)
  // =========================================================================
  { id: 'ox-3', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Изопропиловый спирт', formulaHtml: CHEM_SVG.isopropanol, formulaPlain: 'CH3-CH(OH)-CH3', iupac: 'Пропанол-2', note: 'Вторичный спирт, антисептик и растворитель' },
  { id: 'ox-4', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Этиленгликоль', formulaHtml: 'HO–CH<sub>2</sub>–CH<sub>2</sub>–OH', formulaPlain: 'HO-CH2-CH2-OH', iupac: 'Этандиол-1,2', note: 'Двухатомный спирт, основа автомобильных антифризов' },
  { id: 'ox-5', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Глицерин', formulaHtml: CHEM_SVG.glycerin, formulaPlain: 'CH2(OH)-CH(OH)-CH2(OH)', iupac: 'Пропантриол-1,2,3', note: 'Трёхатомный спирт, входит в состав жиров' },
  { id: 'ox-6', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Карболовая кислота (фенол)', formulaHtml: CHEM_SVG.phenol, formulaPlain: 'C6H5-OH', iupac: 'Фенол (гидроксибензол)', note: 'Реакция с FeCl₃ — фиолетовое окрашивание; с Br₂(водн.) — белый осадок' },
  { id: 'ox-8', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Формальдегид', formulaHtml: CHEM_SVG.formaldehyde, formulaPlain: 'H-CH=O', iupac: 'Метаналь', note: 'Простейший альдегид; 40%-й водный раствор — формалин' },
  { id: 'ox-9', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Ацетальдегид', formulaHtml: CHEM_SVG.acetaldehyde, formulaPlain: 'CH3-CH=O', iupac: 'Этаналь', note: 'Получают гидратацией ацетилена (реакция Кучерова)' },
  { id: 'ox-11', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Ацетон', formulaHtml: CHEM_SVG.acetone, formulaPlain: 'CH3-C(=O)-CH3', iupac: 'Пропанон', note: 'Простейший кетон, органический растворитель' },
  { id: 'ox-12', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Муравьиная кислота', formulaHtml: CHEM_SVG.formicAcid, formulaPlain: 'H-COOH', iupac: 'Метановая кислота', note: 'Даёт реакцию «серебряного зеркала» за счёт альдегидной группы' },
  { id: 'ox-13', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Уксусная кислота', formulaHtml: CHEM_SVG.aceticAcid, formulaPlain: 'CH3-COOH', iupac: 'Этановая кислота', note: 'Водный раствор — столовый уксус; безводная — «ледяная»' },
  { id: 'ox-14', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Пропионовая кислота', formulaHtml: 'CH<sub>3</sub>–CH<sub>2</sub>–COOH', formulaPlain: 'CH3-CH2-COOH', iupac: 'Пропановая кислота', note: 'Одноосновная предельная карбоновая кислота (C₃)' },
  { id: 'ox-15', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Масляная кислота', formulaHtml: 'CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–COOH', formulaPlain: 'CH3-CH2-CH2-COOH', iupac: 'Бутановая кислота', note: 'Обусловливает запах прогорклого сливочного масла' },
  { id: 'ox-16', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Валериановая кислота', formulaHtml: 'CH<sub>3</sub>–(CH<sub>2</sub>)<sub>3</sub>–COOH', formulaPlain: 'CH3-(CH2)3-COOH', iupac: 'Пентановая кислота', note: 'Содержится в корне валерианы (C₅)' },
  { id: 'ox-17', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Акриловая кислота', formulaHtml: 'CH<sub>2</sub>=CH–COOH', formulaPlain: 'CH2=CH-COOH', iupac: 'Пропеновая кислота', note: 'Простейшая непредельная карбоновая кислота' },
  { id: 'ox-18', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Щавелевая кислота', formulaHtml: 'HOOC–COOH', formulaPlain: 'HOOC-COOH', iupac: 'Этандиовая кислота', note: 'Простейшая двухосновная карбоновая кислота (в щавеле)' },
  { id: 'ox-22', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Бензойная кислота', formulaHtml: CHEM_SVG.benzoicAcid, formulaPlain: 'C6H5-COOH', iupac: 'Бензойная кислота', note: 'Простейшая ароматическая карбоновая кислота, консервант' },
  { id: 'ox-23', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Салициловая кислота', formulaHtml: CHEM_SVG.salicylicAcid, formulaPlain: 'o-HO-C6H4-COOH', iupac: '2-гидроксибензойная кислота', note: 'Сырьё для получения аспирина (ацетилсалициловой кислоты)' },
  { id: 'ox-24', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Пальмитиновая кислота', formulaHtml: 'C<sub>15</sub>H<sub>31</sub>COOH', formulaPlain: 'C15H31COOH', iupac: 'Гексадекановая кислота', note: 'Высшая предельная карбоновая кислота, входит в состав твёрдых жиров' },
  { id: 'ox-25', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Стеариновая кислота', formulaHtml: 'C<sub>17</sub>H<sub>35</sub>COOH', formulaPlain: 'C17H35COOH', iupac: 'Октадекановая кислота', note: 'Высшая предельная карбоновая кислота, основа мыла и свечей' },
  { id: 'ox-26', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Олеиновая кислота', formulaHtml: 'C<sub>17</sub>H<sub>33</sub>COOH', formulaPlain: 'C17H33COOH', iupac: 'цис-Октадецен-9-овая кислота', note: 'Высшая непредельная карбоновая кислота (1 двойная связь), в растительных маслах' },
  // Углеводы (ЕГЭ)
  { id: 'carb-1', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Глюкоза (виноградный сахар)', formulaHtml: 'HOCH<sub>2</sub>–(CHOH)<sub>4</sub>–CHO', formulaPlain: 'C6H12O6 (HOCH2-(CHOH)4-CHO)', iupac: 'Глюкоза (альдогексоза, C₆H₁₂O₆)', note: 'Моносахарид, альдегидоспирт; даёт реакцию «серебряного зеркала»' },
  { id: 'carb-2', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Фруктоза (фруктовый сахар)', formulaHtml: 'HOCH<sub>2</sub>–(CHOH)<sub>3</sub>–CO–CH<sub>2</sub>OH', formulaPlain: 'C6H12O6 (HOCH2-(CHOH)3-CO-CH2OH)', iupac: 'Фруктоза (кетогексоза, C₆H₁₂O₆)', note: 'Изомер глюкозы, кетоспирт; содержится в мёде и фруктах' },
  { id: 'carb-3', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Рибоза', formulaHtml: 'HOCH<sub>2</sub>–(CHOH)<sub>3</sub>–CHO', formulaPlain: 'C5H10O5 (HOCH2-(CHOH)3-CHO)', iupac: 'Рибоза (альдопентоза, C₅H₁₀O₅)', note: 'Моносахарид (пентоза), входит в состав РНК и АТФ' },
  { id: 'carb-4', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Сахароза (тростниковый сахар)', formulaHtml: 'C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> <span class="sub-hint">(глюкоза + фруктоза)</span>', formulaPlain: 'C12H22O11 (saccharose)', iupac: 'Сахароза (дисахарид)', note: 'Невосстанавливающий дисахарид, обычный пищевой сахар' },
  { id: 'carb-5', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Лактоза (молочный сахар)', formulaHtml: 'C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> <span class="sub-hint">(галактоза + глюкоза)</span>', formulaPlain: 'C12H22O11 (lactose)', iupac: 'Лактоза (дисахарид)', note: 'Восстанавливающий дисахарид, содержится в молоке' },
  { id: 'carb-6', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Крахмал', formulaHtml: '(C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> <span class="sub-hint">(α-глюкоза)</span>', formulaPlain: '(C6H10O5)n (starch)', iupac: 'Крахмал (полисахарид)', note: 'Запасной полисахарид растений; качественная реакция с йодом — синее окрашивание' },
  { id: 'carb-7', level: 'ege', section: 'organic-oxygen', group: 'organic', trivial: 'Целлюлоза (клетчатка)', formulaHtml: '[C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OH)<sub>3</sub>]<sub>n</sub> <span class="sub-hint">(β-глюкоза)</span>', formulaPlain: '[C6H7O2(OH)3]n', iupac: 'Целлюлоза (полисахарид)', note: 'Линейный полисахарид клеточных стенок растений, даёт нитро- и ацетилцеллюлозу' },

  // =========================================================================
  // УРОВЕНЬ 2: ЕГЭ — ОРГАНИКА: АЗОТСОДЕРЖАЩИЕ (12 веществ)
  // =========================================================================
  { id: 'n-1', level: 'ege', section: 'organic-nitrogen', group: 'organic', trivial: 'Анилин', formulaHtml: CHEM_SVG.aniline, formulaPlain: 'C6H5-NH2', iupac: 'Фениламин', note: 'Ароматический амин, получают по реакции Зинина' },
  { id: 'n-2', level: 'ege', section: 'organic-nitrogen', group: 'organic', trivial: 'Метиламин', formulaHtml: 'CH<sub>3</sub>–NH<sub>2</sub>', formulaPlain: 'CH3-NH2', iupac: 'Метанамин', note: 'Первичный алифатический амин, более сильное основание, чем NH₃' },
  { id: 'n-3', level: 'ege', section: 'organic-nitrogen', group: 'organic', trivial: 'Диметиламин', formulaHtml: 'CH<sub>3</sub>–NH–CH<sub>3</sub>', formulaPlain: 'CH3-NH-CH3', iupac: 'N-метилметанамин', note: 'Вторичный алифатический амин' },
  { id: 'n-4', level: 'ege', section: 'organic-nitrogen', group: 'organic', trivial: 'Триметиламин', formulaHtml: CHEM_SVG.trimethylamine, formulaPlain: '(CH3)3N', iupac: 'N,N-диметилметанамин', note: 'Третичный алифатический амин' },
  { id: 'n-5', level: 'ege', section: 'organic-nitrogen', group: 'organic', trivial: 'Нитробензол', formulaHtml: CHEM_SVG.nitrobenzene, formulaPlain: 'C6H5-NO2', iupac: 'Нитробензол', note: 'Жёлтая маслянистая жидкость с запахом горького миндаля' },
  { id: 'n-6', level: 'ege', section: 'organic-nitrogen', group: 'organic', trivial: 'Тротил (ТНТ)', formulaHtml: CHEM_SVG.tnt, formulaPlain: '2,4,6-(NO2)3C6H2-CH3', iupac: '2,4,6-тринитротолуол', note: 'Продукт нитрования толуола нитрующей смесью' },
  { id: 'n-7', level: 'ege', section: 'organic-nitrogen', group: 'organic', trivial: 'Пикриновая кислота', formulaHtml: CHEM_SVG.picricAcid, formulaPlain: '2,4,6-(NO2)3C6H2-OH', iupac: '2,4,6-тринитрофенол', note: 'Ярко-жёлтые кристаллы, проявляет сильные кислотные свойства' },
  { id: 'n-11', level: 'ege', section: 'organic-nitrogen', group: 'organic', trivial: 'Глицин', formulaHtml: 'H<sub>2</sub>N–CH<sub>2</sub>–COOH', formulaPlain: 'H2N-CH2-COOH', iupac: '2-аминоэтановая кислота', note: 'Простейшая α-аминокислота, проявляет амфотерные свойства' },
  { id: 'n-12', level: 'ege', section: 'organic-nitrogen', group: 'organic', trivial: 'Аланин (α-аланин)', formulaHtml: CHEM_SVG.alanine, formulaPlain: 'CH3-CH(NH2)-COOH', iupac: '2-аминопропановая кислота', note: 'Заменимая α-аминокислота, входит в состав белков' },
  { id: 'n-13', level: 'ege', section: 'organic-nitrogen', group: 'organic', trivial: 'Валин', formulaHtml: CHEM_SVG.valine, formulaPlain: 'CH3-CH(CH3)-CH(NH2)-COOH', iupac: '2-амино-3-метилбутановая кислота', note: 'Незаменимая α-аминокислота с разветвлённым радикалом' },
  { id: 'n-14', level: 'ege', section: 'organic-nitrogen', group: 'organic', trivial: 'Серин', formulaHtml: CHEM_SVG.serine, formulaPlain: 'HO-CH2-CH(NH2)-COOH', iupac: '2-амино-3-гидроксипропановая кислота', note: 'α-Аминокислота, содержащая спиртовую группу –OH' },
  { id: 'n-15', level: 'ege', section: 'organic-nitrogen', group: 'organic', trivial: 'Фенилаланин', formulaHtml: CHEM_SVG.phenylalanine, formulaPlain: 'C6H5-CH2-CH(NH2)-COOH', iupac: '2-амино-3-фенилпропановая кислота', note: 'Ароматическая незаменимая α-аминокислота' },

  // =========================================================================
  // УРОВЕНЬ 3: ОЛИМПИАДНЫЙ — НЕОРГАНИКА (18 веществ: 4 исключённых из ЕГЭ + 14 олимпиадных)
  // =========================================================================
  { id: 'inorg-10', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Доломит', formulaHtml: 'CaCO<sub>3</sub>·MgCO<sub>3</sub>', formulaPlain: 'CaCO3*MgCO3', iupac: 'Карбонат кальция-магния', note: 'Природный минерал, двойная соль' },
  { id: 'inorg-12', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Алебастр (жжёный гипс)', formulaHtml: 'CaSO<sub>4</sub>·0,5H<sub>2</sub>O', formulaPlain: 'CaSO4*0.5H2O', iupac: 'Полугидрат сульфата кальция', note: 'Получают прокаливанием гипса (также пишут 2CaSO₄·H₂O)' },
  { id: 'inorg-17', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Сильвинит', formulaHtml: 'NaCl·KCl', formulaPlain: 'NaCl*KCl', iupac: 'Хлорид натрия-калия (минерал)', note: 'Природное сырьё для получения калийных удобрений' },
  { id: 'inorg-26', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Хлорная (белильная) известь', formulaHtml: 'Ca(ClO)Cl', formulaPlain: 'Ca(ClO)Cl', iupac: 'Хлорид-гипохлорит кальция', note: 'Смешанная соль, сильный окислитель и дезинфектор' },
  { id: 'ol-inorg-1', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Криолит', formulaHtml: 'Na<sub>3</sub>[AlF<sub>6</sub>]', formulaPlain: 'Na3[AlF6]', iupac: 'Гексафтороалюминат натрия', note: 'ВсОШ/МОШ: расплав для электролитического получения алюминия' },
  { id: 'ol-inorg-2', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Красная кровяная соль', formulaHtml: 'K<sub>3</sub>[Fe(CN)<sub>6</sub>]', formulaPlain: 'K3[Fe(CN)6]', iupac: 'Гексацианоферрат(III) калия', note: 'Реактив на ионы Fe²⁺ (образует турнбуллеву синь)' },
  { id: 'ol-inorg-3', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Жёлтая кровяная соль', formulaHtml: 'K<sub>4</sub>[Fe(CN)<sub>6</sub>]', formulaPlain: 'K4[Fe(CN)6]', iupac: 'Гексацианоферрат(II) калия', note: 'Реактив на ионы Fe³⁺ (образует берлинскую лазурь)' },
  { id: 'ol-inorg-4', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Соль Мора', formulaHtml: '(NH<sub>4</sub>)<sub>2</sub>Fe(SO<sub>4</sub>)<sub>2</sub>·6H<sub>2</sub>O', formulaPlain: '(NH4)2Fe(SO4)2*6H2O', iupac: 'Гексагидрат сульфата железа(II)-аммония', note: 'Двойная соль, устойчивый источник Fe²⁺ в аналитической химии' },
  { id: 'ol-inorg-5', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Пиролюзит', formulaHtml: 'MnO<sub>2</sub>', formulaPlain: 'MnO2', iupac: 'Оксид марганца(IV)', note: 'Главный минерал марганца, окислитель и катализатор' },
  { id: 'ol-inorg-6', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Свинцовый сурик', formulaHtml: 'Pb<sub>3</sub>O<sub>4</sub>', formulaPlain: 'Pb3O4', iupac: 'Смешанный оксид свинца(II, IV)', note: 'Ярко-оранжевый пигмент (2PbO·PbO₂), сильный окислитель' },
  { id: 'ol-inorg-7', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Киноварь', formulaHtml: 'HgS', formulaPlain: 'HgS', iupac: 'Сульфид ртути(II)', note: 'Красный минерал, главная ртутная руда' },
  { id: 'ol-inorg-8', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Сулема', formulaHtml: 'HgCl<sub>2</sub>', formulaPlain: 'HgCl2', iupac: 'Хлорид ртути(II)', note: 'Слабый электролит, чрезвычайно ядовитая соль' },
  { id: 'ol-inorg-9', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Каломель', formulaHtml: 'Hg<sub>2</sub>Cl<sub>2</sub>', formulaPlain: 'Hg2Cl2', iupac: 'Хлорид ртути(I)', note: 'Нерастворимый белый порошок, содержит связь Hg–Hg' },
  { id: 'ol-inorg-10', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Бура (тинкал)', formulaHtml: 'Na<sub>2</sub>B<sub>4</sub>O<sub>7</sub>·10H<sub>2</sub>O', formulaPlain: 'Na2B4O7*10H2O', iupac: 'Декагидрат тетрабората натрия', note: 'Частый реагент в олимпиадных задачах по химии бора' },
  { id: 'ol-inorg-11', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Карборунд', formulaHtml: 'SiC', formulaPlain: 'SiC', iupac: 'Карбид кремния', note: 'Сверхтвёрдый материал с алмазоподобной атомной решёткой' },
  { id: 'ol-inorg-12', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Ляпис', formulaHtml: 'AgNO<sub>3</sub>', formulaPlain: 'AgNO3', iupac: 'Нитрат серебра(I)', note: 'Качественный реактив на галогенид-ионы, разлагается на свету' },
  { id: 'ol-inorg-13', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Азурит', formulaHtml: 'Cu<sub>3</sub>(OH)<sub>2</sub>(CO<sub>3</sub>)<sub>2</sub>', formulaPlain: 'Cu3(OH)2(CO3)2', iupac: 'Дигидроксодикарбонат меди(II)', note: 'Ярко-синий минерал меди, часто встречается в задачах ВсОШ вместе с малахитом' },
  { id: 'ol-inorg-14', level: 'olymp', section: 'inorganic', group: 'inorganic', trivial: 'Фосген', formulaHtml: 'COCl<sub>2</sub>', formulaPlain: 'COCl2', iupac: 'Дихлорид карбонила', note: 'Ядовитый газ с запахом прелого сена, хлорангидрид угольной кислоты' },

  // =========================================================================
  // УРОВЕНЬ 3: ОЛИМПИАДНЫЙ — УГЛЕВОДОРОДЫ (4 вещества)
  // =========================================================================
  { id: 'hc-1', level: 'olymp', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Болотный газ (метан)', formulaHtml: CHEM_SVG.methane, formulaPlain: 'CH4', iupac: 'Метан', note: 'Простейший алкан, главный компонент природного газа' },
  { id: 'ol-hc-1', level: 'olymp', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Мезитилен', formulaHtml: CHEM_SVG.mesitylene, formulaPlain: '1,3,5-(CH3)3C6H3', iupac: '1,3,5-триметилбензол', note: 'Продукт тримеризации ацетона в присутствии H₂SO₄' },
  { id: 'ol-hc-2', level: 'olymp', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Антрацен', formulaHtml: CHEM_SVG.anthracene, formulaPlain: 'C14H10', iupac: 'Антрацен', note: 'Трициклический арен с тремя линейно конденсированными кольцами' },
  { id: 'ol-hc-3', level: 'olymp', section: 'organic-hydrocarbons', group: 'organic', trivial: 'Аллен', formulaHtml: 'CH<sub>2</sub>=C=CH<sub>2</sub>', formulaPlain: 'CH2=C=CH2', iupac: 'Пропадиен', note: 'Простейший кумулированный алкадиен (sp-гибридизация центрального C)' },

  // =========================================================================
  // УРОВЕНЬ 3: ОЛИМПИАДНЫЙ — КИСЛОРОДСОДЕРЖАЩИЕ (13 веществ)
  // =========================================================================
  { id: 'ox-1', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Древесный спирт', formulaHtml: 'CH<sub>3</sub>–OH', formulaPlain: 'CH3-OH', iupac: 'Метанол', note: 'Простейший одноатомный спирт, сильный яд' },
  { id: 'ox-2', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Винный спирт', formulaHtml: 'CH<sub>3</sub>–CH<sub>2</sub>–OH', formulaPlain: 'CH3-CH2-OH', iupac: 'Этанол', note: 'Образуется при спиртовом брожении глюкозы' },
  { id: 'ox-7', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Диэтиловый (серный) эфир', formulaHtml: 'CH<sub>3</sub>–CH<sub>2</sub>–O–CH<sub>2</sub>–CH<sub>3</sub>', formulaPlain: 'CH3-CH2-O-CH2-CH3', iupac: 'Этоксиэтан', note: 'Простой эфир, продукт межмолекулярной дегидратации этанола' },
  { id: 'ox-10', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Акролеин', formulaHtml: CHEM_SVG.acrolein, formulaPlain: 'CH2=CH-CH=O', iupac: 'Пропеналь', note: 'Непредельный альдегид с резким запахом (дегидратация глицерина)' },
  { id: 'ox-19', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Малоновая кислота', formulaHtml: 'HOOC–CH<sub>2</sub>–COOH', formulaPlain: 'HOOC-CH2-COOH', iupac: 'Пропандиовая кислота', note: 'Двухосновная кислота (C₃), при нагревании декарбоксилируется до уксусной' },
  { id: 'ox-20', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Янтарная кислота', formulaHtml: 'HOOC–CH<sub>2</sub>–CH<sub>2</sub>–COOH', formulaPlain: 'HOOC-CH2-CH2-COOH', iupac: 'Бутандиовая кислота', note: 'Двухосновная кислота (C₄), при нагревании даёт циклический ангидрид' },
  { id: 'ox-21', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Молочная кислота', formulaHtml: CHEM_SVG.lacticAcid, formulaPlain: 'CH3-CH(OH)-COOH', iupac: '2-гидроксипропановая кислота', note: 'Образуется при молочнокислом брожении глюкозы' },
  { id: 'ol-ox-1', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Пировиноградная кислота', formulaHtml: CHEM_SVG.pyruvicAcid, formulaPlain: 'CH3-C(=O)-COOH', iupac: '2-оксопропановая кислота', note: 'Ключевой метаболит гликолиза, частый участник олимпиадных цепочек' },
  { id: 'ol-ox-2', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Глиоксаль', formulaHtml: CHEM_SVG.glyoxal, formulaPlain: 'O=CH-CH=O', iupac: 'Этандиаль', note: 'Простейший диальдегид, продукт окисления этиленгликоля' },
  { id: 'ol-ox-3', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Адипиновая кислота', formulaHtml: 'HOOC–(CH<sub>2</sub>)<sub>4</sub>–COOH', formulaPlain: 'HOOC-(CH2)4-COOH', iupac: 'Гександиовая кислота', note: 'Мономер для производства нейлона-6,6' },
  { id: 'ol-ox-4', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Гидрохинон', formulaHtml: CHEM_SVG.hydroquinone, formulaPlain: '1,4-(HO)2C6H4', iupac: 'Бензолдиол-1,4', note: 'Двухатомный фенол, сильный восстановитель (проявитель в фотографии)' },
  { id: 'ol-ox-5', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Пирокатехин', formulaHtml: CHEM_SVG.catechol, formulaPlain: '1,2-(HO)2C6H4', iupac: 'Бензолдиол-1,2', note: 'Двухатомный орто-фенол, даёт зелёное окрашивание с FeCl₃' },
  { id: 'ol-ox-6', level: 'olymp', section: 'organic-oxygen', group: 'organic', trivial: 'Терефталевая кислота', formulaHtml: CHEM_SVG.terephthalicAcid, formulaPlain: '1,4-(HOOC)2C6H4', iupac: 'Бензол-1,4-дикарбоновая кислота', note: 'Продукт окисления пара-ксилола, мономер для ПЭТФ (лавсана)' },

  // =========================================================================
  // УРОВЕНЬ 3: ОЛИМПИАДНЫЙ — АЗОТСОДЕРЖАЩИЕ (7 веществ)
  // =========================================================================
  { id: 'n-8', level: 'olymp', section: 'organic-nitrogen', group: 'organic', trivial: 'Пиридин', formulaHtml: CHEM_SVG.pyridine, formulaPlain: 'C5H5N', iupac: 'Пиридин', note: 'Шестичленный ароматический гетероцикл с одним атомом N' },
  { id: 'n-9', level: 'olymp', section: 'organic-nitrogen', group: 'organic', trivial: 'Пиррол', formulaHtml: CHEM_SVG.pyrrole, formulaPlain: 'C4H5N', iupac: 'Пиррол', note: 'Пятичленный ароматический гетероцикл, фрагмент гемоглобина и хлорофилла' },
  { id: 'n-10', level: 'olymp', section: 'organic-nitrogen', group: 'organic', trivial: 'Мочевина (карбамид)', formulaHtml: CHEM_SVG.urea, formulaPlain: 'H2N-C(=O)-NH2', iupac: 'Диамид угольной кислоты', note: 'Первое органическое вещество, синтезированное из неорганического (Вёлер, 1828)' },
  { id: 'ol-n-1', level: 'olymp', section: 'organic-nitrogen', group: 'organic', trivial: 'Уротропин', formulaHtml: '(CH<sub>2</sub>)<sub>6</sub>N<sub>4</sub>', formulaPlain: '(CH2)6N4', iupac: 'Гексаметилентетрамин', note: 'Продукт конденсации формальдегида с аммиаком (сухое горючее)' },
  { id: 'ol-n-2', level: 'olymp', section: 'organic-nitrogen', group: 'organic', trivial: 'Имидазол', formulaHtml: CHEM_SVG.imidazole, formulaPlain: 'C3H4N2', iupac: '1,3-диазол', note: 'Пятичленный гетероцикл с двумя атомами N, входит в состав гистидина' },
  { id: 'ol-n-3', level: 'olymp', section: 'organic-nitrogen', group: 'organic', trivial: 'Индол', formulaHtml: CHEM_SVG.indole, formulaPlain: 'C8H7N', iupac: '2,3-бензопиррол', note: 'Ароматический гетероцикл, входит в состав триптофана и серотонина' },
  { id: 'ol-n-4', level: 'olymp', section: 'organic-nitrogen', group: 'organic', trivial: 'Хинолин', formulaHtml: CHEM_SVG.quinoline, formulaPlain: 'C9H7N', iupac: '2,3-бензопиридин', note: 'Конденсированный гетероцикл (бензол + пиридин), реакция Скраупа' }
];
