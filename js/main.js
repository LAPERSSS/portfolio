// =========================================================
// Lanang Arif Prabowo — Portfolio scripts
// Loaded with <script defer> in the <head> of every page.
//
// With Swup, only <main id="swup"> is swapped when you change page.
// The navbar and footer stay, and this file runs ONCE. So:
//   - things that stay (navbar, menu)      -> set up once, below
//   - things inside <main> (reveal, pets)  -> set up in initPage(),
//     which runs on first load AND after every Swup page change
// =========================================================

// Tells the CSS that JavaScript is running (so hidden "reveal" items
// stay visible if JS is ever turned off)
document.documentElement.classList.add('js');

// ---------- 1. SHARED LAYOUT (navbar + footer, written once) ----------
// To add, rename or remove a page, edit ONLY this list.
// "id" must match data-page="..." on that page's <main id="swup">.
const pages = [
  { id: 'home',       href: 'index.html',      icon: '🏠', name: 'Home' },
  { id: 'projects',   href: 'projects.html',   icon: '🛠️', name: 'Projects' },
  { id: 'experience', href: 'experience.html', icon: '📚', name: 'Experience' }
];

const menuHTML = pages.map(p => `
  <li><a href="${p.href}" data-id="${p.id}">${p.icon} ${p.name}</a></li>`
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

// Transition overlay: 4 soft-red rows that wipe across like stairs,
// with two "intermission" cards in the middle
document.body.insertAdjacentHTML('beforeend', `
  <div class="wipe" aria-hidden="true">
    <div class="wipe-rows"><span></span><span></span><span></span><span></span></div>
    <div class="wipe-content">
      <div class="wipe-item">
        <div class="wipe-text"><strong>Hello</strong><small>Lanang Arif Prabowo</small></div>
        <div class="wipe-card">👋</div>
      </div>
      <div class="wipe-item">
        <div class="wipe-text"><strong class="wipe-title">Projects</strong><small>Opening page</small></div>
        <div class="wipe-card wipe-icon">🛠️</div>
      </div>
    </div>
  </div>`);

document.getElementById('site-footer').innerHTML = `
  <footer>
    <p>© ${new Date().getFullYear()} Lanang Arif Prabowo</p>
  </footer>`;

// ---------- 2. MOBILE MENU (set up once) ----------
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
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setMenu(false);
});

// ---------- 3. ACTIVE MENU LINK ----------
// Reads data-page from the current <main id="swup">
function setActiveLink() {
  const current = document.getElementById('swup').dataset.page;
  navLinks.querySelectorAll('a').forEach(a => {
    if (a.dataset.id === current) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

// ---------- 4. SCROLL REVEAL ----------
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);  // animate only once
    }
  });
}, { threshold: 0.15 });

function initReveal() {
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObserver.observe(el));
}

// ---------- 5. PIXEL PETS (home page only) ----------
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

function initPets() {
  const petsBox = document.getElementById('pets');
  if (!petsBox) return;   // not on the home page
  petsBox.innerHTML =
    walkers.map(([name, dur, delay, dir]) => drawSprite(sprites[name], dir, dur, delay)).join('');
}

// ---------- 6. SETTINGS GEAR (home page only, pets on/off, remembered) ----------
function initGear() {
  const gear = document.getElementById('gear');
  if (!gear) return;      // not on the home page
  const panel = document.getElementById('panel');
  const petsOn = document.getElementById('pets-on');

  gear.addEventListener('click', () => {
    const open = panel.classList.toggle('open');
    gear.setAttribute('aria-expanded', open);
  });

  // (try/catch: some browsers block localStorage in private mode)
  let saved = null;
  try { saved = localStorage.getItem('pets'); } catch (e) {}
  petsOn.checked = saved !== 'off';
  document.body.classList.toggle('no-pets', saved === 'off');

  petsOn.addEventListener('change', () => {
    document.body.classList.toggle('no-pets', !petsOn.checked);
    try { localStorage.setItem('pets', petsOn.checked ? 'on' : 'off'); } catch (e) {}
  });
}

// ---------- 6b. PROJECT DETAIL POP-UPS (projects page only) ----------
// Each card has data-detail="..." = the id of its <dialog>
function initProjectModals() {
  document.querySelectorAll('.project-card[data-detail]').forEach(card => {
    const modal = document.getElementById(card.dataset.detail);
    if (!modal) return;
    card.addEventListener('click', () => modal.showModal());
  });

  document.querySelectorAll('.project-modal').forEach(modal => {
    modal.querySelector('.modal-close').addEventListener('click', () => modal.close());
    // click on the dark area outside the box closes it too
    modal.addEventListener('click', e => {
      if (e.target === modal) modal.close();
    });
    // (Esc closes a <dialog> by itself, no code needed)
  });
}

// ---------- 6c. PHOTO CAROUSELS (inside the project pop-ups) ----------
function initCarousels() {
  document.querySelectorAll('.carousel').forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const prev = carousel.querySelector('.car-prev');
    const next = carousel.querySelector('.car-next');
    const dotsBox = carousel.querySelector('.car-dots');

    const slides = () => [...track.querySelectorAll('img')];
    const current = () => Math.round(track.scrollLeft / (track.clientWidth || 1));
    const goTo = i => track.scrollTo({ left: i * track.clientWidth });

    // draw one dot per photo, and hide controls if there's only one photo
    function build() {
      const count = slides().length;
      carousel.classList.toggle('single', count < 2);
      dotsBox.innerHTML = slides().map((_, i) =>
        `<button type="button" aria-label="Photo ${i + 1}"></button>`).join('');
      dotsBox.querySelectorAll('button').forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
      update();
    }

    // highlight the current dot, disable arrows at the ends
    function update() {
      const i = current();
      dotsBox.querySelectorAll('button').forEach((dot, n) => dot.setAttribute('aria-current', n === i));
      prev.disabled = i === 0;
      next.disabled = i >= slides().length - 1;
    }

    // neat centred chevron icons (SVG instead of the ‹ › text characters)
    const chevron = d => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    prev.innerHTML = chevron('M15 5l-7 7 7 7');
    next.innerHTML = chevron('M9 5l7 7-7 7');

    prev.addEventListener('click', () => goTo(current() - 1));
    next.addEventListener('click', () => goTo(current() + 1));
    track.addEventListener('scroll', update, { passive: true });   // swipe on phones
    carousel.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') goTo(current() - 1);
      if (e.key === 'ArrowRight') goTo(current() + 1);
    });

    // a photo file that doesn't exist is removed, so no broken image shows
    slides().forEach(img => {
      if (img.complete && img.naturalWidth === 0) img.remove();   // failed before this ran
      else img.addEventListener('error', () => { img.remove(); build(); });
    });

    // each time the pop-up opens, start again from the first photo
    const modal = carousel.closest('dialog');
    if (modal) modal.addEventListener('toggle', () => {
      if (modal.open) { track.scrollTo({ left: 0, behavior: 'instant' }); update(); }
    });

    build();
  });

}

// ---------- 7. RUN EVERYTHING THAT LIVES INSIDE <main> ----------
function initPage() {
  setActiveLink();
  initReveal();
  initPets();
  initGear();
  initProjectModals();
  initCarousels();
}
initPage();   // first load

// ---------- 8. SWUP PAGE TRANSITIONS ----------
// If the Swup script didn't load (offline, CDN down), window.Swup is missing
// and the links simply work as normal page loads.
const wipe = document.querySelector('.wipe');
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const ROWS_TIME = 470;   // 0.32s per row + 3 × 50ms stagger (matches the CSS)

// 1) rows slide in from the left and cover the screen
async function coverScreen(url) {
  const file = new URL(url, location.href).pathname.split('/').pop() || 'index.html';
  const page = pages.find(p => p.href === file) || pages[0];
  wipe.querySelector('.wipe-title').textContent = page.name;
  wipe.querySelector('.wipe-icon').textContent = page.icon;

  wipe.classList.add('on');
  void wipe.offsetWidth;          // let the browser "see" the start position first
  wipe.classList.add('in');
  await wait(ROWS_TIME + 100);    // + a short hold to read the cards
}

// 2) rows keep sliding to the right and reveal the new page
async function uncoverScreen() {
  wipe.classList.add('out');
  await wait(ROWS_TIME);
  wipe.className = 'wipe';        // reset for next time
}

if (window.Swup) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const swup = new Swup({ containers: ['#swup'], animationSelector: false });

  if (!reduceMotion) {
    // replace Swup's default "wait for CSS" steps with our overlay
    swup.hooks.replace('animation:out:await', visit => coverScreen(visit.to.url));
    swup.hooks.replace('animation:in:await', uncoverScreen);
  }

  swup.hooks.on('visit:start', () => setMenu(false));  // close mobile menu
  swup.hooks.on('page:view', initPage);                // new page is in: set it up
}
