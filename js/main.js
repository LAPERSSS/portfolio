// =========================================================
// Lanang Arif Prabowo — Portfolio scripts
// 0. Shared layout (navbar + footer, written ONCE here)
// 1. Mobile menu  3. Scroll reveal  4. Pixel pets  5. Settings gear
// Loaded with <script defer> in the <head> of every page.
// =========================================================

// Tells the CSS that JavaScript is running (so hidden "reveal" items
// stay visible if JS is ever turned off)
document.documentElement.classList.add('js');

// ---------- 0. SHARED LAYOUT ----------
// To add, rename or remove a page, edit ONLY this list.
// "id" must match <body data-page="..."> on that page.
const pages = [
  { id: 'home',       href: 'index.html',      label: '🏠 Home' },
  { id: 'projects',   href: 'projects.html',   label: '🛠️ Projects' },
  { id: 'experience', href: 'experience.html', label: '📚 Experience' },
  { id: 'skills',     href: 'skills.html',     label: '⚡ Skills' },
  { id: 'contact',    href: 'contact.html',    label: '✉️ Contact' }
];

const currentPage = document.body.dataset.page;

const menuHTML = pages.map(p => `
  <li><a href="${p.href}" ${p.id === currentPage ? 'aria-current="page"' : ''}>${p.label}</a></li>`
).join('');

document.getElementById('site-header').innerHTML = `
  <header class="navbar">
    <a href="index.html" class="logo">Lanang<span>.</span></a>
    <button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">
      <span></span><span></span><span></span>
    </button>
    <nav>
      <ul class="nav-links" id="nav-links">${menuHTML}</ul>
    </nav>
  </header>`;

document.getElementById('site-footer').innerHTML = `
  <footer>
    <p>© ${new Date().getFullYear()} Lanang Arif Prabowo · Built with HTML, CSS &amp; JavaScript</p>
  </footer>`;

// ---------- 1. MOBILE MENU ----------
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuToggle.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', open);
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuToggle.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('open'));
});

// close the menu after tapping a link, or pressing Escape
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setMenu(false);
});

// (2. Active page highlight: done above, aria-current="page" in the menu)

// ---------- 3. SCROLL REVEAL ----------
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);  // animate only once
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---------- 4. PIXEL PETS ----------
// Each sprite is a grid of letters; each letter is one pixel colour
const colors = { k: '#111', o: '#f08a3c', w: '#fff', y: '#fbbf24', r: '#e5484d', d: '#8a5a2b', g: '#6cbf5a', n: '#3a7d44' };

const sprites = {
  cat:    ['k.......k....', 'kok....kok...', 'kook..kooook.', '.kooookowokw.', '.kooooooooo..', '..kooooooooo.', '..kowowowook.', '..koooooook..', '..ko.k..ko.k.', '..k..k..k..k.'],
  chick:  ['....rr......', '...kwwk.....', '..kwwkwk....', '..kwwwwyy...', '.kwwwwwwk...', 'kwwwwwwwk...', 'kwwwwwwwk...', '.kwwwwwk....', '..kkkkk.....', '...y..y.....'],
  dog:    ['............', '.kk......kk.', 'kddk....kddk', 'kdddkkkkdddk', '.kdwddddwdk.', '.kddddkkddk.', '..kdddddddk.', '..kddddddk..', '..kdk..kdk..', '..kk....kk..'],
  turtle: ['............', '....kkkk....', '..kknggnkk..', '.knggnnggnk.', '.kgnnggnngkk', 'kkkkkkkkkkgk', '..kg..kg.kgk', '..kk..kk..k.', '............', '............']
};

function drawSprite(rows, className, duration, delay) {
  const width = Math.max(...rows.map(r => r.length));
  let pixels = '';
  rows.forEach((row, y) => {
    [...row].forEach((c, x) => {
      if (colors[c]) pixels += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${colors[c]}"/>`;
    });
  });
  return `<svg class="pet ${className}" viewBox="0 0 ${width} ${rows.length}" shape-rendering="crispEdges"
            style="animation-duration:${duration}s;animation-delay:${delay}s">${pixels}</svg>`;
}

// [sprite, seconds to cross the screen, start offset, direction]
const walkers = [
  ['cat', 26, 0, ''],
  ['chick', 30, -9, ''],
  ['dog', 34, -4, 'left'],
  ['turtle', 60, -20, 'left']
];

// pets only live on the home page, so check the box exists first
const petsBox = document.getElementById('pets');
if (petsBox) {
  petsBox.innerHTML =
    walkers.map(([name, dur, delay, dir]) => drawSprite(sprites[name], dir, dur, delay)).join('');
}

// ---------- 5. SETTINGS GEAR (pets on/off, remembered) ----------
const gear = document.getElementById('gear');
const panel = document.getElementById('panel');
const petsOn = document.getElementById('pets-on');

if (gear) {   // the gear is only on the home page
  gear.addEventListener('click', () => {
    const open = panel.classList.toggle('open');
    gear.setAttribute('aria-expanded', open);
  });

  // (try/catch: some browsers block localStorage in private mode)
  let savedPets = null;
  try { savedPets = localStorage.getItem('pets'); } catch (e) {}
  if (savedPets === 'off') {
    petsOn.checked = false;
    document.body.classList.add('no-pets');
  }

  petsOn.addEventListener('change', () => {
    document.body.classList.toggle('no-pets', !petsOn.checked);
    try { localStorage.setItem('pets', petsOn.checked ? 'on' : 'off'); } catch (e) {}
  });
}
