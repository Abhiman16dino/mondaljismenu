const icons = {
  tea: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z"/><path d="M16 10h1a2 2 0 0 1 0 4h-1M8 5c0 1 1 1 1 2M12 5c0 1 1 1 1 2"/></svg>',
  coffee: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z"/><path d="M16 10h1a2 2 0 0 1 0 4h-1M7 4h7"/></svg>',
  sandwich: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 10 8-5 8 5-8 5Z M4 14l8 5 8-5M4 10v4l8 5 8-5v-4"/></svg>',
  fries: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 5 1 8m3-9 1 9m3-8-1 8M5 10h14l-2 9H7Z"/></svg>',
  bowl: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16a8 8 0 0 1-16 0ZM3 20h18M8 7c0-1 1-1 1-2m3 2c0-1 1-1 1-2m3 2c0-1 1-1 1-2"/></svg>',
  soda: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6M10 4v4l-2 12h8l-2-12V4M9 12h6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14"/></svg>'
};

const price = (amount) => `₹${Number(amount).toFixed(2)}`;
const icon = (name) => icons[name] || icons.menu;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

function renderMenu(categories) {
  document.querySelector('#menu-grid').innerHTML = categories.map((category, index) => `
    <article class="menu-card">
      <div class="category-title"><span class="section-number">${String(index + 1).padStart(2, '0')}</span><span class="category-icon">${icon(category.icon)}</span><h3>${escapeHtml(category.name)}</h3></div>
      <ul class="menu-list">${category.items.map((item) => `<li class="menu-item"><span class="menu-item-name">${escapeHtml(item.name)}</span><span class="menu-item-price">${price(item.price)}</span></li>`).join('')}</ul>
    </article>`).join('');
}

function setupCarousel(categories) {
  const featured = categories.flatMap((category) => category.items.filter((item) => item.featured).map((item) => ({ ...item, category: category.name, icon: category.icon })));
  const slides = featured.length ? featured : categories.flatMap((category) => category.items.map((item) => ({ ...item, category: category.name, icon: category.icon })));
  const target = document.querySelector('#featured-carousel');
  let index = 0;
  const render = () => { const item = slides[index]; target.innerHTML = `<article class="featured-card"><div class="feature-index">${String(index + 1).padStart(2, '0')}</div><div class="feature-main"><p class="feature-category">${escapeHtml(item.category)}</p><h3 class="feature-name">${escapeHtml(item.name)}</h3><p class="feature-price">${price(item.price)}</p></div><span class="feature-icon">${icon(item.icon)}</span><div class="feature-progress"><span style="width:${((index + 1) / slides.length) * 100}%"></span><small>${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}</small></div></article>`; };
  const move = (direction) => { index = (index + direction + slides.length) % slides.length; render(); };
  document.querySelector('#previous-feature').addEventListener('click', () => move(-1));
  document.querySelector('#next-feature').addEventListener('click', () => move(1));
  target.addEventListener('keydown', (event) => { if (event.key === 'ArrowLeft') move(-1); if (event.key === 'ArrowRight') move(1); });
  let startX = 0;
  target.addEventListener('touchstart', (event) => { startX = event.changedTouches[0].screenX; }, { passive: true });
  target.addEventListener('touchend', (event) => { const distance = event.changedTouches[0].screenX - startX; if (Math.abs(distance) > 35) move(distance > 0 ? -1 : 1); }, { passive: true });
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && slides.length > 1) window.setInterval(() => move(1), 4500);
  render();
}

function setupKindWordsDialog() {
  const dialog = document.querySelector('#kind-words-dialog');
  const message = document.querySelector('#kind-words-message');
  const compliments = [
    'You make ordinary moments feel like a good idea.',
    'Your next favourite thing may be closer than you think.',
    'A little pause looks good on you.',
    'You bring excellent energy to the table.',
    'The menu is better with you here.',
    'You have a talent for choosing the good things.',
    'You deserve a break that tastes this good.',
    'Your day has excellent potential from here.',
    'You make this corner of the day brighter.',
    'You are right on time for something lovely.',
    'A good choice suits you.',
    'You make small treats feel well deserved.',
    'Consider this your sign to enjoy the moment.',
    'Your instincts are doing great today.',
    'You are bringing main-character snack energy.',
    'The best kind of plans include a little pause.',
    'You make a simple day feel more interesting.',
    'There is always time for one good thing.',
    'You have made this moment a little more special.',
    'Good taste looks natural on you.'
  ];
  const storageKey = 'mondal-jis-kind-words-seen';
  const lastComplimentKey = 'mondal-jis-last-kind-words';
  const hasSeenDialog = (() => { try { return sessionStorage.getItem(storageKey) === 'true'; } catch { return false; } })();
  const dismiss = () => { try { sessionStorage.setItem(storageKey, 'true'); } catch {} dialog.close(); };

  document.querySelector('#close-kind-words').addEventListener('click', dismiss);
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dismiss(); });
  dialog.addEventListener('close', () => { try { sessionStorage.setItem(storageKey, 'true'); } catch {} });
  if (!hasSeenDialog && typeof dialog.showModal === 'function') {
    let previousCompliment;
    try { previousCompliment = localStorage.getItem(lastComplimentKey); } catch {}
    const choices = compliments.filter((compliment) => compliment !== previousCompliment);
    const selectedCompliment = choices[Math.floor(Math.random() * choices.length)];
    try { localStorage.setItem(lastComplimentKey, selectedCompliment); } catch {}
    message.textContent = selectedCompliment;
    window.setTimeout(() => dialog.showModal(), 900);
  }
}

fetch('assets/menu.json').then((response) => { if (!response.ok) throw new Error('Menu data could not be loaded.'); return response.json(); }).then(({ categories }) => { renderMenu(categories); setupCarousel(categories); setupKindWordsDialog(); }).catch(() => { document.querySelector('#menu-grid').innerHTML = '<p>Our menu is being refreshed. Please check back shortly.</p>'; });
