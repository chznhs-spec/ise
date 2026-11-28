function svgText(x, y, text, velikost = 12) {
  return `<text x="${x}" y="${y}" font-size="${velikost}" fill="#111" stroke="none" font-family="Arial, sans-serif">${text}</text>`;
}

function svgUzel(x, y) {
  return `<circle cx="${x}" cy="${y}" r="3.5" fill="#111" stroke="none"/>`;
}

function svgDioda(x1, y1, x2, y2) {
  const stredX = (x1 + x2) / 2;
  const stredY = (y1 + y2) / 2;
  const uhel = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

  return `
    <path d="M${x1} ${y1} L${x2} ${y2}"/>
    <g transform="translate(${stredX} ${stredY}) rotate(${uhel})">
      <path d="M-8 -9 L8 0 L-8 9 Z" fill="#fff"/>
      <path d="M8 -9 V9"/>
    </g>
  `;
}

function svgCivka(x, smerOblouku) {
  let cesta = `M${x} 110`;
  for (let i = 0; i < 4; i++) {
    cesta += ` a17.5 17.5 0 0 ${smerOblouku} 0 35`;
  }
  return `<path d="${cesta}"/>`;
}

// Značka země (GND), x a y jsou horní bod, kam se přivádí vodič
function svgZem(x, y) {
  return `<path d="M${x} ${y} V${y + 8} M${x - 12} ${y + 8} H${x + 12} M${x - 8} ${y + 14} H${x + 8} M${x - 4} ${y + 20} H${x + 4}"/>`;
}

// Blok zdrojového kódu (text se escapuje, takže tam můžete psát < > & bez obav)
function kodBlok(text) {
  const bezpecny = text
    .trim()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return `<pre style="background:#f4f4f4;border:1px solid #ccc;padding:10px 12px;overflow-x:auto;font-size:14px;line-height:1.4;margin:0"><code>${bezpecny}</code></pre>`;
}

const schemaLampa = `
  <svg viewBox="0 0 400 220" width="400">
    <g stroke="#111" stroke-width="2.5" fill="none">
      <path d="M60 80 H100" stroke-width="3"/>
      <path d="M72 96 H88" stroke-width="6"/>
      <path d="M80 80 V40 H260 V88"/>
      <circle cx="260" cy="110" r="22"/>
      <path d="M244 94 l32 32 M276 94 l-32 32"/>
      <path d="M260 132 V190 H30 V40 H80"/>
      <path d="M80 96 V140"/>
    </g>
    ${svgUzel(80, 40)}
    ${svgText(88, 70, '+', 18)}
    ${svgText(88, 126, '−', 20)}
    ${svgText(110, 92, 'baterie 1,5 V', 12)}
    ${svgText(275, 150, 'žárovka', 12)}
  </svg>
`;

const schemaRC = `
  <svg viewBox="0 0 400 190" width="400">
    <g stroke="#111" stroke-width="2.2" fill="none">
      <circle cx="30" cy="70" r="4"/>
      <circle cx="30" cy="150" r="4"/>
      <circle cx="360" cy="70" r="4"/>
      <circle cx="360" cy="150" r="4"/>
      <path d="M34 70 H110"/>
      <rect x="110" y="62" width="60" height="16"/>
      <path d="M170 70 H356"/>
      <path d="M250 70 V100 M234 100 H266 M234 112 H266 M250 112 V150"/>
      <path d="M34 150 H356"/>
    </g>
    ${svgUzel(250, 70)} ${svgUzel(250, 150)}
    ${svgText(8, 52, 'U<tspan font-size="9" dy="3">vst</tspan>', 14)}
    ${svgText(336, 52, 'U<tspan font-size="9" dy="3">výst</tspan>', 14)}
    ${svgText(112, 52, 'R 10 kΩ', 12)}
    ${svgText(276, 110, 'C 100 nF', 12)}
  </svg>
`;

const schemaRele = `
  <svg viewBox="0 0 420 290" width="420">
    <g stroke="#111" stroke-width="2.2" fill="none">
      <path d="M190 30 H330"/>
      <path d="M240 30 V60"/>
      <rect x="228" y="60" width="24" height="60"/>
      <path d="M240 120 V165"/>
      <path d="M240 140 H300"/>
      ${svgDioda(300, 140, 300, 30)}
      <path d="M240 165 L215 182"/>
      <path d="M215 208 L240 225 V260"/>
      <path d="M215 172 V218" stroke-width="4"/>
      <path d="M215 195 H120"/>
      <rect x="60" y="187" width="60" height="16"/>
      <path d="M34 195 H60"/>
      <circle cx="30" cy="195" r="4"/>
      ${svgZem(240, 260)}
    </g>
    <polygon points="238,224 227.5,221.7 231.9,215.1" fill="#111" stroke="none"/>
    ${svgUzel(240, 30)} ${svgUzel(300, 30)} ${svgUzel(240, 140)}
    ${svgText(336, 35, '+12 V', 13)}
    ${svgText(150, 88, 'K1', 12)}
    ${svgText(150, 102, 'cívka relé', 11)}
    ${svgText(312, 92, 'D1', 12)}
    ${svgText(62, 178, 'R1 1 kΩ', 12)}
    ${svgText(6, 218, 'vstup z Arduina', 11)}
    ${svgText(256, 200, 'T1 (NPN)', 11)}
  </svg>
`;

const schemaOpAmp = `
  <svg viewBox="0 0 440 250" width="440">
    <g stroke="#111" stroke-width="2.2" fill="none">
      <circle cx="30" cy="95" r="4"/>
      <path d="M34 95 H60"/>
      <rect x="60" y="87" width="60" height="16"/>
      <path d="M120 95 H200"/>
      <path d="M160 95 V40 H210"/>
      <rect x="210" y="32" width="80" height="16"/>
      <path d="M290 40 H350 V120"/>
      <path d="M200 70 V170 L310 120 Z"/>
      <path d="M310 120 H396"/>
      <circle cx="400" cy="120" r="4"/>
      <path d="M200 145 H170 V190"/>
      ${svgZem(170, 190)}
    </g>
    ${svgUzel(160, 95)} ${svgUzel(350, 120)}
    ${svgText(206, 100, '−', 16)}
    ${svgText(206, 150, '+', 16)}
    ${svgText(8, 78, 'U<tspan font-size="9" dy="3">vst</tspan>', 14)}
    ${svgText(372, 104, 'U<tspan font-size="9" dy="3">výst</tspan>', 14)}
    ${svgText(62, 78, 'R1 10 kΩ', 12)}
    ${svgText(214, 24, 'Rf 100 kΩ', 12)}
    ${svgText(30, 240, 'Všechna napětí jsou měřena proti zemi (GND).', 11)}
  </svg>
`;

const schemaZdroj = `
  <svg viewBox="0 0 820 330" width="820">
    <g stroke="#111" stroke-width="2" fill="none">
      <circle cx="40" cy="180" r="18"/>
      <path d="M31 180 q4.5 -8 9 0 t9 0"/>
      <path d="M40 162 V80 H60 M100 80 H140 M40 198 V280 H140"/>
      <rect x="60" y="72" width="40" height="16"/>
      <path d="M110 80 V130 M110 230 V280"/>
      <rect x="104" y="130" width="12" height="100"/>
      <path d="M104 225 L116 135"/>
      <path d="M140 80 V110 M140 250 V280"/>
      ${svgCivka(140, 1)}
      <path d="M165 105 V255 M175 105 V255"/>
      ${svgCivka(200, 0)}
      <path d="M200 110 H230 V180 H280 M200 250 H430 V180 H380"/>
      ${svgDioda(280, 180, 330, 130)}
      ${svgDioda(380, 180, 330, 130)}
      ${svgDioda(330, 230, 280, 180)}
      ${svgDioda(330, 230, 380, 180)}
      <path d="M330 130 V100 H520 M330 230 V290 H760"/>
      <path d="M450 100 V160 M436 160 H464 M436 174 Q450 168 464 174 M450 174 V290"/>
      <rect x="520" y="80" width="80" height="70"/>
      <path d="M560 150 V290 M600 100 H760"/>
      <path d="M680 100 V160 M666 160 H694 M666 174 Q680 168 694 174 M680 174 V290"/>
      <path d="M760 100 V120 M760 170 V190 M760 240 V290 M760 290 V300 M744 300 H776 M750 308 H770 M756 316 H764"/>
      <rect x="752" y="120" width="16" height="50"/>
      ${svgDioda(760, 190, 760, 240)}
      <path d="M772 205 l10 -10 M779 213 l10 -10"/>
    </g>
    ${svgUzel(110, 80)} ${svgUzel(110, 280)}
    ${svgUzel(450, 100)} ${svgUzel(680, 100)}
    ${svgUzel(450, 290)} ${svgUzel(560, 290)} ${svgUzel(680, 290)}
    ${svgText(8, 222, '230 V ~')}
    ${svgText(72, 66, 'F1')}
    ${svgText(68, 185, 'RV1')}
    ${svgText(150, 97, 'TR1')}
    ${svgText(272, 152, 'D1')}
    ${svgText(366, 152, 'D2')}
    ${svgText(272, 214, 'D3')}
    ${svgText(366, 214, 'D4')}
    ${svgText(462, 150, '+', 16)}
    ${svgText(466, 210, 'C1 2200 µF')}
    ${svgText(466, 226, '25 V')}
    ${svgText(528, 72, 'U1 7805')}
    ${svgText(524, 98, 'IN', 10)}
    ${svgText(574, 98, 'OUT', 10)}
    ${svgText(543, 142, 'GND', 10)}
    ${svgText(686, 150, '+', 16)}
    ${svgText(700, 210, 'C2 100 µF')}
    ${svgText(778, 150, 'R1 330 Ω')}
    ${svgText(778, 222, 'LED1')}
  </svg>
`;

const kodTlacitko = kodBlok(`
const int LED = 13;
const int TLACITKO = 2;

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(TLACITKO, INPUT_PULLUP);
}

void loop() {
  if (digitalRead(TLACITKO) == LOW) {
    digitalWrite(LED, HIGH);
  } else {
    digitalWrite(LED, LOW);
  }
}
`);

const kodPotenciometr = kodBlok(`
void setup() {
  pinMode(9, OUTPUT);
}

void loop() {
  int hodnota = analogRead(A0);
  analogWrite(9, hodnota / 4);
}
`);

const kodChyba = kodBlok(`
void setup() {
  pinMode(2, INPUT);
  pinMode(13, OUTPUT);
}

void loop() {
  int stav = digitalRead(2);
  if (stav = HIGH) {
    digitalWrite(13, HIGH);
  } else {
    digitalWrite(13, LOW);
  }
}
`);

const otazky = [
  // 1
  {
    zadani: 'Jaký odpor má rezistor, jímž při napětí 12 V protéká proud 3 A?',
    moznosti: ['0,25 Ω', '36 Ω', '4 Ω', '9 Ω'],
    spravnaIndex: 2,
    vysvetleni: 'R = U / I = 12 / 3 = 4 Ω.'
  },
  // 2
  {
    zadani: 'V jakých jednotkách se udává kapacita kondenzátoru?',
    moznosti: ['Henry', 'Tesla', 'Weber', 'Farad'],
    spravnaIndex: 3,
    vysvetleni: 'Kapacita se měří ve faradech (F). Henry je jednotka indukčnosti.'
  },
  // 3
  {
    zadani: 'Bude tento obvod fungovat?',
    schema: schemaLampa,
    moznosti: [
      'Ano, žárovka bude svítit.',
      'Ne, obě svorky žárovky jsou připojeny ke kladnému pólu a záporný pól je nezapojený, takže obvod není uzavřen.',
      'Ano, ale jen slabě.',
      'Ne, žárovka je zapojena opačně.'
    ],
    spravnaIndex: 1,
    vysvetleni: 'Obě svorky žárovky jsou na stejném potenciálu (+), takže na ní není žádné napětí. Obvod se musí uzavřít přes záporný pól.'
  },
  // 4
    {
    zadani: 'Najděte chybu ve schématu síťového zdroje 230 V AC → 5 V DC.',
    schema: schemaZdroj,
    moznosti: [
      'Dioda D3 v můstkovém usměrňovači je zapojena opačně.',
      'Kondenzátor C1 je zapojen s opačnou polaritou.',
      'LED1 je zapojena v závěrném směru.',
      'Stabilizátor U1 má prohozený vstup a výstup.'
    ],
    spravnaIndex: 0,
    vysvetleni: 'D3 má anodu u střídavého uzlu a katodu u záporné větve. Při jedné půlvlně se sekundár zkratuje přes D3 a D4, takže shoří pojistka nebo transformátor. C1, U1 i LED1 jsou zapojeny správně.'
  },
  // 5
    {
    zadani: 'Jaký je výsledný odpor dvou rezistorů 10 Ω zapojených do série?',
    moznosti: ['5 Ω', '10 Ω', '100 Ω', '20 Ω'],
    spravnaIndex: 3,
    vysvetleni: 'Při sériovém zapojení se odpory sčítají: 10 + 10 = 20 Ω.'
  },
  // 6
  {
    zadani: 'Jaký je výsledný odpor dvou rezistorů 10 Ω zapojených paralelně?',
    moznosti: ['20 Ω', '5 Ω', '10 Ω', '0,5 Ω'],
    spravnaIndex: 1,
    vysvetleni: 'R = (R1 · R2) / (R1 + R2) = 100 / 20 = 5 Ω.'
  },
  // 7
  {
    zadani: 'Co říká první Kirchhoffův zákon?',
    moznosti: [
      'Součet napětí v uzlu je nulový.',
      'Proud teče vždy nejkratší cestou.',
      'Součet proudů do uzlu přitékajících se rovná součtu proudů vytékajících.',
      'Napětí na paralelních větvích se sčítá.'
    ],
    spravnaIndex: 2,
    vysvetleni: 'Jde o zákon zachování náboje v uzlu: algebraický součet proudů v uzlu je nulový.'
  },
  // 8
  {
    zadani: 'LED s úbytkem napětí 2 V má svítit proudem 10 mA a je napájena ze zdroje 5 V. Jaký předřadný rezistor je potřeba?',
    moznosti: ['300 Ω', '500 Ω', '3 kΩ', '150 Ω'],
    spravnaIndex: 0,
    vysvetleni: 'Na rezistoru zůstane 5 − 2 = 3 V, takže R = 3 V / 0,01 A = 300 Ω. Kdybyste úbytek na LED zapomněli odečíst, vyšlo by chybně 500 Ω.'
  },
  // 9
  {
    zadani: 'Jak se chová ideální dioda v propustném směru?',
    moznosti: [
      'Jako rozepnutý spínač.',
      'Jako kondenzátor.',
      'Jako cívka.',
      'Jako vodič s nulovým odporem.'
    ],
    spravnaIndex: 3,
    vysvetleni: 'V propustném směru vede (reálně s úbytkem asi 0,7 V u křemíku), v závěrném nevede.'
  },
  // 10
  {
    zadani: 'Rezistor má barevné proužky hnědá, černá, červená, zlatá. Jaká je jeho hodnota?',
    moznosti: ['100 Ω', '10 kΩ', '1 MΩ', '1 kΩ'],
    spravnaIndex: 3,
    vysvetleni: 'Hnědá = 1, černá = 0, červená = ×100, tedy 1000 Ω. Zlatá znamená toleranci ±5 %.'
  },
  // 11
  {
    zadani: 'Dělič napětí tvoří R1 = 2 kΩ a R2 = 1 kΩ připojené na 9 V. Jaké napětí je na R2?',
    moznosti: ['6 V', '4,5 V', '3 V', '9 V'],
    spravnaIndex: 2,
    vysvetleni: 'U2 = U · R2 / (R1 + R2) = 9 · 1 / 3 = 3 V.'
  },
  // 12
  {
    zadani: 'Jak se jmenují tři vývody bipolárního tranzistoru?',
    moznosti: [
      'Anoda, katoda, řídicí elektroda',
      'Báze, kolektor, emitor',
      'Source, gate, anoda',
      'Primár, sekundár, jádro'
    ],
    spravnaIndex: 1,
    vysvetleni: 'Bipolární tranzistor má bázi (B), kolektor (C) a emitor (E). Source a gate patří k unipolárním tranzistorům.'
  },
  // 13
  {
    zadani: 'K čemu slouží keramický kondenzátor 100 nF zapojený těsně mezi napájecí vývody integrovaného obvodu?',
    moznosti: [
      'Vyhlazuje rychlé špičky a rušení na napájení přímo u obvodu.',
      'Zvyšuje napájecí napětí integrovaného obvodu.',
      'Omezuje proud, který obvod odebírá.',
      'Slouží jako záložní zdroj při několikaminutovém výpadku napájení.'
    ],
    spravnaIndex: 0,
    vysvetleni: 'Číslicové obvody při přepínání odebírají krátké proudové špičky. Blokovací kondenzátor je dodá lokálně a zkratuje vysokofrekvenční rušení, takže napájení zůstane stabilní.'
  },
  // 14
  {
    zadani: 'Jakou funkci má toto zapojení rezistoru a kondenzátoru?',
    schema: schemaRC,
    moznosti: [
      'Dolní propust: nízké frekvence propouští, vysoké potlačuje.',
      'Horní propust: vysoké frekvence propouští, nízké potlačuje.',
      'Pásmová propust: propouští jen úzké pásmo kolem jedné frekvence.',
      'Nefiltruje, jen zeslabuje všechny frekvence stejně.'
    ],
    spravnaIndex: 0,
    vysvetleni: 'Kondenzátor má pro vysoké frekvence malou reaktanci, a proto je svádí k zemi. Pro nízké frekvence je téměř odpojený a signál projde na výstup. Mezní frekvence je f = 1 / (2π · R · C) ≈ 160 Hz.'
  },
  // 15
  {
    zadani: 'Tranzistor spíná cívku relé z 12 V. K čemu slouží dioda D1 zapojená paralelně k cívce?',
    schema: schemaRele,
    moznosti: [
      'Usměrňuje střídavé napětí pro cívku relé.',
      'Omezuje proud, který teče do báze tranzistoru.',
      'Chrání tranzistor před napěťovou špičkou, která vzniká při vypnutí cívky.',
      'Zrychluje sepnutí relé.'
    ],
    spravnaIndex: 2,
    vysvetleni: 'Při přerušení proudu cívka indukuje napěťovou špičku opačné polarity, která může dosáhnout desítek až stovek voltů. Dioda ji zkratuje a proud cívky doběhne přes ni, takže tranzistoru nehrozí zničení.'
  },
  // 16
  {
    zadani: 'Operační zesilovač je napájen ±12 V. Jaké napětí bude na výstupu, přivedeme-li na vstup +0,5 V?',
    schema: schemaOpAmp,
    moznosti: ['+5 V', '+5,5 V', '−5 V', '−0,5 V'],
    spravnaIndex: 2,
    vysvetleni: 'Jde o invertující zesilovač se ziskem −Rf / R1 = −100 kΩ / 10 kΩ = −10. Uvýst = −10 · 0,5 V = −5 V, což je uvnitř napájecího rozsahu, takže zesilovač není v saturaci. Hodnota +5,5 V by platila pro neinvertující zapojení.'
  },
  // 17
  {
    zadani: 'Kolik signálových vodičů (kromě napájení a GND) používá sběrnice I²C?',
    moznosti: [
      'Jeden: pouze datový.',
      'Dva: SDA (data) a SCL (hodiny).',
      'Tři: MOSI, MISO a SCK.',
      'Čtyři: RX, TX, CTS a RTS.'
    ],
    spravnaIndex: 1,
    vysvetleni: 'I²C používá dva vodiče, SDA a SCL, oba s pull-up rezistory. Zařízení na sběrnici se rozlišují adresou. Vývody MOSI, MISO a SCK patří ke sběrnici SPI.'
  },
  // 18
  {
    zadani: 'Co dělá tento program na Arduinu Uno? Tlačítko je zapojeno mezi pin 2 a GND, LED (přes rezistor) je připojena na pin 13.',
    schema: kodTlacitko,
    moznosti: [
      'LED svítí stále, tlačítko nemá žádný vliv.',
      'LED svítí jen tehdy, když tlačítko není stisknuté.',
      'Každé stisknutí tlačítka LED přepne (zapne nebo vypne).',
      'LED svítí jen tehdy, když je tlačítko stisknuté.'
    ],
    spravnaIndex: 3,
    vysvetleni: 'INPUT_PULLUP zapne vnitřní pull-up rezistor, takže pin je bez stisku v HIGH. Stisk ho spojí s GND (LOW) a LED se rozsvítí. Po uvolnění zhasne, žádné přepínání se neděje.'
  },
  // 19
  {
    zadani: 'Na A0 je připojen potenciometr (krajní vývody na 5 V a GND, jezdec na A0), na pinu 9 je LED s předřadným rezistorem. Co program dělá?',
    schema: kodPotenciometr,
    moznosti: [
      'Jas LED se plynule mění podle polohy potenciometru.',
      'LED bliká a potenciometr určuje frekvenci blikání.',
      'LED svítí naplno až tehdy, když potenciometr dosáhne maxima.',
      'Program se nepřeloží, protože analogRead nelze kombinovat s analogWrite.'
    ],
    spravnaIndex: 0,
    vysvetleni: 'analogRead vrací hodnoty 0 až 1023 (10bitový převodník), analogWrite očekává 0 až 255 (PWM), proto se dělí čtyřmi. PWM mění střídu signálu, tedy průměrný proud LED a její jas.'
  },
  // 20
  {
    zadani: 'Tlačítko s pull-down rezistorem dává při stisku na pin 2 úroveň HIGH. Program má LED na pinu 13 rozsvítit jen při stisku, ale LED svítí pořád. Proč?',
    schema: kodChyba,
    moznosti: [
      'LED svítí jen při stisknutém tlačítku, takže chyba není v programu.',
      'V podmínce je <code>=</code> místo <code>==</code>: do proměnné se přiřadí HIGH a podmínka je tak vždy pravdivá.',
      'Program se nepřeloží, protože proměnná stav není deklarována.',
      'Funkce digitalRead vrací vždy LOW, takže LED nikdy nesvítí.'
    ],
    spravnaIndex: 1,
    vysvetleni: 'Zápis <code>stav = HIGH</code> je přiřazení, ne porovnání. Výsledkem je hodnota 1 (pravda), takže se vždy provede větev if. Správně má být <code>if (stav == HIGH)</code>.'
  }
];