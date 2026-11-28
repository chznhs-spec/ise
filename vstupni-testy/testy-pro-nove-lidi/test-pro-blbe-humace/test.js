const uzivatel = nactiPrihlasenehoUzivatele();
if (!uzivatel) {
  window.location.href = 'index.html';
}

const PISMENA_MOZNOSTI = ['A', 'B', 'C', 'D'];
const odpovediUzivatele = new Array(otazky.length).fill(null);
let aktualniIndex = 0;

document.getElementById('prihlaseny-uzivatel').textContent = uzivatel;
document.getElementById('btn-odhlasit').addEventListener('click', odhlasitUzivatele);

const kartaUlohy = document.getElementById('karta-ulohy');
const maticeOtazek = document.getElementById('matice-otazek');
const stavOdpovedi = document.getElementById('stav-odpovedi');
const btnPredchozi = document.getElementById('btn-predchozi');
const btnDalsi = document.getElementById('btn-dalsi');
const btnOdevzdat = document.getElementById('btn-odevzdat');

function zobrazOtazku(index) {
  if (index < 0 || index >= otazky.length) return;
  aktualniIndex = index;

  const uloha = otazky[index];
  const vybranaOdpoved = odpovediUzivatele[index];

  const moznostiHtml = uloha.moznosti.map((textMoznosti, idxMoznosti) => {
    const jeZaskrtnuto = vybranaOdpoved === idxMoznosti ? 'checked' : '';
    return `
      <label class="moznost-radek">
        <input type="radio" name="volba" value="${idxMoznosti}" ${jeZaskrtnuto}>
        <span><strong>${PISMENA_MOZNOSTI[idxMoznosti]})</strong> ${textMoznosti}</span>
      </label>
    `;
  }).join('');

  kartaUlohy.innerHTML = `
    <h3>Úloha ${index + 1} z ${otazky.length}</h3>
    <p>${uloha.zadani}</p>
    ${uloha.schema ? `<div class="svg-wrapper">${uloha.schema}</div>` : ''}
    <div class="moznosti">${moznostiHtml}</div>
  `;

  kartaUlohy.querySelectorAll('input[name="volba"]').forEach((radio) => {
    radio.addEventListener('change', (udalost) => {
      odpovediUzivatele[aktualniIndex] = Number(udalost.target.value);
      aktualizujNavigaci();
    });
  });

  aktualizujNavigaci();
}

function aktualizujNavigaci() {
  maticeOtazek.innerHTML = otazky.map((_, index) => {
    const jeAktivni = index === aktualniIndex;
    const jeZodpovezeno = odpovediUzivatele[index] !== null;

    return `
      <button
        type="button"
        data-index="${index}"
        class="${jeAktivni ? 'aktivni' : ''}"
      >
        ${index + 1}<br>${jeZodpovezeno ? '●' : '○'}
      </button>
    `;
  }).join('');

  maticeOtazek.querySelectorAll('button').forEach((tlacitko) => {
    tlacitko.addEventListener('click', () => {
      zobrazOtazku(Number(tlacitko.dataset.index));
    });
  });

  btnPredchozi.disabled = aktualniIndex === 0;
  btnDalsi.disabled = aktualniIndex === otazky.length - 1;

  const pocetZodpovezenych = odpovediUzivatele.filter((odpoved) => odpoved !== null).length;
  stavOdpovedi.textContent = `Zodpovězeno: ${pocetZodpovezenych} / ${otazky.length}`;
}

function odevzdatTest() {
  const nezodpovezene = odpovediUzivatele.filter((odpoved) => odpoved === null).length;

  if (nezodpovezene > 0) {
    const potvrzeni = confirm(
      `Nezodpovězených úloh: ${nezodpovezene}. Opravdu odevzdat? Nezodpovězené úlohy budou ohodnoceny 0 body.`
    );
    if (!potvrzeni) return;
  }

  // Uložíme odpovědi do sessionStorage pro vysledky.html
  sessionStorage.setItem('vlcr_ise_odpovedi', JSON.stringify(odpovediUzivatele));
  window.location.href = 'vysledky.html';
}

btnPredchozi.addEventListener('click', () => zobrazOtazku(aktualniIndex - 1));
btnDalsi.addEventListener('click', () => zobrazOtazku(aktualniIndex + 1));
btnOdevzdat.addEventListener('click', odevzdatTest);

zobrazOtazku(0);