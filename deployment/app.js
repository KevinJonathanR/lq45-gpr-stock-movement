const companies = {
  ADRO: 'Alamtri Resources Indonesia',
  ANTM: 'Aneka Tambang',
  ASII: 'Astra International',
  BBCA: 'Bank Central Asia',
  BBNI: 'Bank Negara Indonesia',
  BBRI: 'Bank Rakyat Indonesia',
  BBTN: 'Bank Tabungan Negara',
  BMRI: 'Bank Mandiri',
  GGRM: 'Gudang Garam',
  ICBP: 'Indofood CBP Sukses Makmur',
  INCO: 'Vale Indonesia',
  INDF: 'Indofood Sukses Makmur',
  INTP: 'Indocement Tunggal Prakarsa',
  KLBF: 'Kalbe Farma',
  PGAS: 'Perusahaan Gas Negara',
  PTBA: 'Bukit Asam',
  SMGR: 'Semen Indonesia',
  TLKM: 'Telkom Indonesia',
  UNTR: 'United Tractors',
  UNVR: 'Unilever Indonesia',
};

const form = document.querySelector('#compare-form');
const ticker = document.querySelector('#ticker');
const results = document.querySelector('#results');
const labels = { Down: 'Turun (Down)', Flat: 'Relatif stabil (Flat)', Up: 'Naik (Up)' };
const actions = {
  cash: { Down: 'Tetap di kas', Flat: 'Tetap di kas', Up: 'Beli' },
  stock: { Down: 'Jual', Flat: 'Tahan saham', Up: 'Tahan saham' },
};

for (const code of Object.keys(historicalResults)) {
  ticker.add(new Option(`${code} — ${companies[code]}`, code));
}
ticker.value = 'BBTN';

function showSelection() {
  document.querySelector('#selection').textContent = ticker.selectedOptions[0].text;
}
showSelection();
ticker.addEventListener('change', showSelection);

form.addEventListener('change', () => {
  results.hidden = true;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const code = ticker.value;
  const position = new FormData(form).get('position');
  const [technical, augmented, actual] = historicalResults[code];
  document.querySelector('#result-title').textContent = `${code} · Target 30 Desember 2024`;
  for (const [index, prediction] of [technical, augmented].entries()) {
    const card = results.querySelectorAll('article')[index];
    const output = card.querySelector('.prediction');
    output.textContent = labels[prediction];
    output.dataset.direction = prediction;
    card.querySelector('.action').textContent = actions[position][prediction];
  }
  document.querySelector('#actual').textContent = `Pergerakan aktual ${code} pada 30 Desember 2024 — ${labels[actual]}.`;
  results.hidden = false;
  results.focus({ preventScroll: true });
  results.scrollIntoView({ block: 'nearest' });
});

const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const links = [...nav.querySelectorAll('a')];

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

function highlightSection() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const onSimulator = location.hash === '#simulasi' && document.querySelector('#simulasi').getBoundingClientRect().top >= 104;
  let active = links[0];
  if (window.scrollY > 0) {
    if (atBottom) active = onSimulator ? links[1] : links[2];
    else if (document.querySelector('#simulasi').getBoundingClientRect().top <= 130) active = links[1];
  }
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
window.addEventListener('hashchange', highlightSection);
highlightSection();
