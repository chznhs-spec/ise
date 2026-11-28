// Sem vlož URL svého nasazeného Google Apps Scriptu
const API_URL = 'https://script.google.com/macros/s/AKfycbymSPRT0VzeS52mCy3CYX_otM4uUaFPF1jnEUKuqfIGWC9sn5hJAkm2cs--NiY5w8rb/exec';

const SESSION_KEY = 'vlcr_ise_uzivatel';

function ulozPrihlasenehoUzivatele(jmeno) {
  sessionStorage.setItem(SESSION_KEY, jmeno);
}

function nactiPrihlasenehoUzivatele() {
  return sessionStorage.getItem(SESSION_KEY);
}

function odhlasitUzivatele() {
  sessionStorage.removeItem(SESSION_KEY);
  window.location.href = 'index.html';
}

// Pokud jsme na index.html, navážeme přihlašovací formulář
const loginForm = document.getElementById('login-form');
if (loginForm) {
  const uzivatelInput = document.getElementById('uzivatel');
  const hesloInput = document.getElementById('heslo');
  const stavEl = document.getElementById('login-stav');
  const btnLogin = document.getElementById('btn-login');

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    stavEl.className = '';
    stavEl.textContent = 'Ověřuji údaje...';
    btnLogin.disabled = true;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          akce: 'login',
          uzivatel: uzivatelInput.value.trim(),
          heslo: hesloInput.value.trim()
        })
      });

      const data = await response.json();

      if (data.ok) {
        ulozPrihlasenehoUzivatele(data.uzivatel);
        window.location.href = 'test.html';
      } else {
        stavEl.className = 'chyba';
        stavEl.textContent = data.chyba || 'Přihlášení se nezdařilo.';
        btnLogin.disabled = false;
      }
    } catch (err) {
      stavEl.className = 'chyba';
      stavEl.textContent = 'Chyba komunikace se serverem.';
      btnLogin.disabled = false;
    }
  });
}