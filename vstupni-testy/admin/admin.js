// API_URL pochází z auth.js, otazky z otazky.js
// Celý kód je v uzavřeném bloku, aby se jeho názvy nepraly s globálními proměnnými z auth.js
(function () {
'use strict';

const ADMIN_KLIC = 'vlcr_ise_admin_heslo';
const PISMENA_MOZNOSTI = ['A', 'B', 'C', 'D'];

const loginBox = document.getElementById('admin-login');
const loginForm = document.getElementById('admin-form');
const hesloInput = document.getElementById('admin-heslo');
const stavEl = document.getElementById('admin-stav');
const btnLogin = document.getElementById('btn-admin-login');

const panel = document.getElementById('admin-panel');
const blokSeznam = document.getElementById('blok-seznam');
const blokDetail = document.getElementById('blok-detail');
const filtrInput = document.getElementById('filtr');
const souhrnEl = document.getElementById('souhrn');
const seznamEl = document.getElementById('seznam');
const detailEl = document.getElementById('detail');

let vysledky = [];
let zobrazene = [];

// Veškerý text pocházející z tabulky musí projít tímto escapováním.
// Jméno uživatele totiž posílá prohlížeč a nikdo nezaručí, že v něm nebude HTML.
function esc(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function nactiVysledky(adminHeslo) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ akce: 'admin_vysledky', adminHeslo })
  });
  return response.json();
}

function zobrazPanel() {
  loginBox.hidden = true;
  panel.hidden = false;
  blokDetail.hidden = true;
  blokSeznam.hidden = false;
  vykresliSeznam();
}

function zobrazLogin(zprava) {
  panel.hidden = true;
  loginBox.hidden = false;
  hesloInput.value = '';
  btnLogin.disabled = false;
  stavEl.className = zprava ? 'chyba' : '';
  stavEl.textContent = zprava || '';
}

async function prihlasit(adminHeslo, tichy) {
  if (!tichy) {
    stavEl.className = '';
    stavEl.textContent = 'Ověřuji heslo…';
    btnLogin.disabled = true;
  }

  try {
    const data = await nactiVysledky(adminHeslo);

    if (data.ok) {
      sessionStorage.setItem(ADMIN_KLIC, adminHeslo);
      vysledky = data.vysledky || [];
      zobrazPanel();
      return true;
    }

    sessionStorage.removeItem(ADMIN_KLIC);
    zobrazLogin(tichy ? '' : (data.chyba || 'Přihlášení se nezdařilo.'));
    return false;
  } catch (err) {
    zobrazLogin('Chyba komunikace se serverem.');
    return false;
  }
}

function vykresliSeznam() {
  const hledany = filtrInput.value.trim().toLowerCase();

  zobrazene = vysledky
    .filter((v) => v.uzivatel.toLowerCase().includes(hledany))
    .sort((a, b) => b.cas - a.cas);

  const unikatni = new Set(zobrazene.map((v) => v.uzivatel)).size;
  const prumer = zobrazene.length
    ? Math.round(zobrazene.reduce((s, v) => s + Number(v.procenta || 0), 0) / zobrazene.length)
    : 0;

  souhrnEl.textContent = `Pokusů: ${zobrazene.length} | Uživatelů: ${unikatni} | Průměrná úspěšnost: ${prumer} %`;

  if (zobrazene.length === 0) {
    seznamEl.innerHTML = '<p>Žádné výsledky.</p>';
    return;
  }

  const radky = zobrazene.map((v, index) => `
    <tr>
      <td>${esc(v.casText)}</td>
      <td>${esc(v.uzivatel)}</td>
      <td>${esc(v.body)} / ${esc(v.celkem)}</td>
      <td>${esc(v.procenta)} %</td>
      <td><button type="button" data-index="${index}">Zobrazit test</button></td>
    </tr>
  `).join('');

  seznamEl.innerHTML = `
    <div class="tabulka-wrapper">
      <table class="vysledky">
        <thead>
          <tr><th>Datum</th><th>Uživatel</th><th>Body</th><th>Úspěšnost</th><th></th></tr>
        </thead>
        <tbody>${radky}</tbody>
      </table>
    </div>
  `;
}

// Uložený text vypadá takto: "Ú1:C | Ú2:D | Ú3:- | ..." (pomlčka = nezodpovězeno)
function rozparsujOdpovedi(text) {
  const odpovedi = new Array(otazky.length).fill(null);

  String(text || '').split('|').forEach((cast) => {
    const shoda = cast.trim().match(/^Ú(\d+):([A-D-])$/);
    if (!shoda) return;

    const index = Number(shoda[1]) - 1;
    if (index >= 0 && index < odpovedi.length && shoda[2] !== '-') {
      odpovedi[index] = PISMENA_MOZNOSTI.indexOf(shoda[2]);
    }
  });

  return odpovedi;
}

function zobrazDetail(v) {
  const odpovedi = rozparsujOdpovedi(v.odpovedi);

  const prepocet = otazky.reduce(
    (soucet, uloha, index) => soucet + (odpovedi[index] === uloha.spravnaIndex ? 1 : 0),
    0
  );

  const nesedi = prepocet !== Number(v.body) || Number(v.celkem) !== otazky.length;
  const upozorneni = nesedi
    ? `<p class="upozorneni">Uložené body (${esc(v.body)} / ${esc(v.celkem)}) se neshodují s přepočtem podle současných otázek (${prepocet} / ${otazky.length}). Test byl pravděpodobně vyplněn, když byly otázky v jiném pořadí nebo jiné. Rozbor níže proto může být zavádějící.</p>`
    : '';

  const rozbor = otazky.map((uloha, index) => {
    const volba = odpovedi[index];
    const jeSpravne = volba === uloha.spravnaIndex;

    const textVolby = volba !== null
      ? `${PISMENA_MOZNOSTI[volba]}) ${uloha.moznosti[volba]}`
      : 'nezodpovězeno';
    const textSpravne = `${PISMENA_MOZNOSTI[uloha.spravnaIndex]}) ${uloha.moznosti[uloha.spravnaIndex]}`;

    return `
      <div class="rozbor-polozka">
        <p>
          <strong>Úloha ${index + 1}:
            <span class="${jeSpravne ? 'spravne' : 'spatne'}">${jeSpravne ? 'správně' : 'špatně'}</span>
          </strong><br>
          ${uloha.zadani}
        </p>
        ${uloha.schema ? `<div class="svg-wrapper">${uloha.schema}</div>` : ''}
        <p>
          Odpověď uživatele: ${textVolby}<br>
          Správná odpověď: ${textSpravne}<br>
          <em>${uloha.vysvetleni}</em>
        </p>
      </div>
    `;
  }).join('');

  detailEl.innerHTML = `
    <h3>Test uživatele ${esc(v.uzivatel)}</h3>
    <p>
      Odevzdáno: ${esc(v.casText)}<br>
      <strong>${esc(v.body)} / ${esc(v.celkem)} bodů (${esc(v.procenta)} %)</strong>
    </p>
    ${upozorneni}
    <hr>
    ${rozbor}
  `;

  blokSeznam.hidden = true;
  blokDetail.hidden = false;
  window.scrollTo(0, 0);
}

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  prihlasit(hesloInput.value, false);
});

filtrInput.addEventListener('input', vykresliSeznam);

seznamEl.addEventListener('click', (e) => {
  const tlacitko = e.target.closest('button[data-index]');
  if (!tlacitko) return;
  zobrazDetail(zobrazene[Number(tlacitko.dataset.index)]);
});

document.getElementById('btn-zpet').addEventListener('click', () => {
  blokDetail.hidden = true;
  blokSeznam.hidden = false;
});

document.getElementById('btn-obnovit').addEventListener('click', async () => {
  const heslo = sessionStorage.getItem(ADMIN_KLIC);
  if (!heslo) {
    zobrazLogin('Platnost přihlášení vypršela.');
    return;
  }
  souhrnEl.textContent = 'Načítám…';
  await prihlasit(heslo, true);
});

document.getElementById('btn-admin-odhlasit').addEventListener('click', () => {
  sessionStorage.removeItem(ADMIN_KLIC);
  vysledky = [];
  zobrazLogin('');
});

// Po obnovení stránky se zkusíme přihlásit uloženým heslem (platí jen do zavření karty)
const ulozeneHeslo = sessionStorage.getItem(ADMIN_KLIC);
if (ulozeneHeslo) {
  prihlasit(ulozeneHeslo, true);
}

})();