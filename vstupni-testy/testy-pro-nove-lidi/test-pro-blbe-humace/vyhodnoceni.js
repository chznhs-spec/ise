const uzivatel = nactiPrihlasenehoUzivatele();
if (!uzivatel) {
  window.location.href = 'index.html';
}

const suroveOdpovedi = sessionStorage.getItem('vlcr_ise_odpovedi');
if (!suroveOdpovedi) {
  window.location.href = 'test.html';
}

const PISMENA_MOZNOSTI = ['A', 'B', 'C', 'D'];
const odpovediUzivatele = JSON.parse(suroveOdpovedi);
const vysledkyObsah = document.getElementById('vysledky-obsah');

const body = otazky.reduce((soucet, uloha, index) => {
  return soucet + (odpovediUzivatele[index] === uloha.spravnaIndex ? 1 : 0);
}, 0);

const procenta = Math.round((body / otazky.length) * 100);

let slovniHodnoceni = '';
if (body >= 18) {
  slovniHodnoceni = 'Výborné znalosti.';
} else if (body >= 14) {
  slovniHodnoceni = 'Dobré znalosti, v několika oblastech je co doplnit.';
} else if (body >= 9) {
  slovniHodnoceni = 'Základní znalosti. ISE vám pomůže doplnit mezery.';
} else {
  slovniHodnoceni = 'Znalosti jsou zatím slabé. Právě proto je ISE tady, začněte od základů.';
}

const odpovediProTabulku = odpovediUzivatele.map((volba, idx) => {
  const pismeno = volba !== null ? PISMENA_MOZNOSTI[volba] : '-';
  return `Ú${idx + 1}:${pismeno}`;
});

const rozborHtml = otazky.map((uloha, index) => {
  const volba = odpovediUzivatele[index];
  const jeSpravne = volba === uloha.spravnaIndex;

  const textVolbyUzivatele = volba !== null
    ? `${PISMENA_MOZNOSTI[volba]}) ${uloha.moznosti[volba]}`
    : 'nezodpovězeno';

  const textSpravneVolby = `${PISMENA_MOZNOSTI[uloha.spravnaIndex]}) ${uloha.moznosti[uloha.spravnaIndex]}`;

  return `
    <div class="rozbor-polozka">
      <p>
        <strong>Úloha ${index + 1}:
          <span class="${jeSpravne ? 'spravne' : 'spatne'}">
            ${jeSpravne ? 'správně' : 'špatně'}
          </span>
        </strong><br>
        ${uloha.zadani}
      </p>
      <p>
        Vaše odpověď: ${textVolbyUzivatele}<br>
        Správná odpověď: ${textSpravneVolby}<br>
        <em>${uloha.vysvetleni}</em>
      </p>
    </div>
  `;
}).join('');

vysledkyObsah.innerHTML = `
  <h3>Výsledek testu</h3>
  <p>Uživatel: <strong>${uzivatel}</strong></p>
  <p>
    <strong>${body} / ${otazky.length} bodů (${procenta} %)</strong><br>
    ${slovniHodnoceni}
  </p>
  <p id="stav-zapisu">Ukládám výsledek do tabulky...</p>
  <p>
    <button type="button" id="btn-znovu">Zkusit test znovu</button>
    <button type="button" id="btn-odhlasit">Odhlásit se</button>
  </p>
  <hr>
  <h3>Rozbor úloh</h3>
  ${rozborHtml}
`;

document.getElementById('btn-znovu').addEventListener('click', () => {
  sessionStorage.removeItem('vlcr_ise_odpovedi');
  window.location.href = 'test.html';
});

document.getElementById('btn-odhlasit').addEventListener('click', () => {
  sessionStorage.removeItem('vlcr_ise_odpovedi');
  odhlasitUzivatele();
});

async function ulozDoTabulky() {
  const stavEl = document.getElementById('stav-zapisu');
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        akce: 'ulozit_vysledek',
        uzivatel,
        body,
        celkem: otazky.length,
        procenta,
        odpovedi: odpovediProTabulku
      })
    });

    const data = await response.json();
    if (data.ok) {
      stavEl.textContent = 'Výsledek byl zapsán do tabulky.';
    } else {
      stavEl.className = 'chyba';
      stavEl.textContent = 'Nepodařilo se zapsat výsledek: ' + (data.chyba || 'neznámá chyba');
    }
  } catch (err) {
    stavEl.className = 'chyba';
    stavEl.textContent = 'Chyba při odesílání výsledku do tabulky.';
  }
}

ulozDoTabulky();