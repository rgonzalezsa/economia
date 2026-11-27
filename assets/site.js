/* Bodega Valdefranco — navegación activa, pestañas de tienda y cesta directa en español */

function formatEuro(amount) {
  return `${amount.toFixed(2).replace('.', ',')}\u00a0€`;
}

export function summariseCart(items) {
  let count = 0;
  let total = 0;
  const parts = [];
  for (const [name, entry] of items.entries()) {
    if (entry.qty <= 0) continue;
    count += entry.qty;
    total += entry.qty * entry.price;
    parts.push(`${entry.qty} × ${name}`);
  }
  return { count, total, summary: parts.join(' · ') };
}

function initNavFeedback() {
  const links = [...document.querySelectorAll('.nav__links .nav__link[href^="#"]')];
  const entries = links
    .map(link => [document.querySelector(link.getAttribute('href')), link])
    .filter(([target]) => Boolean(target));

  if (entries.length && 'IntersectionObserver' in window) {
    const map = new Map(entries);
    const ratios = new Map(entries.map(([target]) => [target, 0]));
    const setActive = active => {
      links.forEach(link => {
        if (link === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    const observer = new IntersectionObserver(
      records => {
        records.forEach(r => ratios.set(r.target, r.isIntersecting ? r.intersectionRatio : 0));
        if (window.scrollY < 160) {
          setActive(null);
          return;
        }
        let bestTarget = null;
        let bestRatio = 0.12;
        for (const [target, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestTarget = target;
          }
        }
        setActive(bestTarget ? map.get(bestTarget) : null);
      },
      { threshold: [0, 0.15, 0.35], rootMargin: '-12% 0px -35% 0px' }
    );
    entries.forEach(([target]) => observer.observe(target));
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', targetId);
    target.classList.remove('is-arriving');
    void target.offsetWidth;
    target.classList.add('is-arriving');
    window.setTimeout(() => target.classList.remove('is-arriving'), 500);
  });
}

function initShopTabs() {
  const tablist = document.querySelector('.shop-tabs');
  const glider = document.querySelector('.shop-tabs__glider');
  const tabs = [...document.querySelectorAll('.shop-tab')];
  if (!tablist || !glider || !tabs.length) return;

  const moveGlider = activeTab => {
    glider.style.width = `${activeTab.offsetWidth}px`;
    glider.style.transform = `translateX(${activeTab.offsetLeft - 4}px)`;
  };

  let initialized = false;
  const syncFromSelection = animate => {
    const current = tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0];
    tabs.forEach(btn => btn.classList.toggle('is-active', btn === current));
    if (animate) tablist.classList.add('has-glider-motion');
    moveGlider(current);

    if (!animate) return;
    const panelId = current.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    panel.classList.remove('is-switching');
    void panel.offsetWidth;
    panel.classList.add('is-switching');
  };

  // Sincroniza tanto clics como navegación por teclado (ArrowLeft/ArrowRight/Home/End) gestionada en system.js
  if ('MutationObserver' in window) {
    const observer = new MutationObserver(() => syncFromSelection(initialized));
    tabs.forEach(tab => observer.observe(tab, { attributes: true, attributeFilter: ['aria-selected'] }));
  }

  requestAnimationFrame(() => {
    syncFromSelection(false);
    initialized = true;
  });
  window.addEventListener('resize', () => syncFromSelection(false), { passive: true });
}

function initCellarBasket() {
  const addButtons = [...document.querySelectorAll('[data-add-item]')];
  const navCart = document.querySelector('[data-nav-cart]');
  const navCartLabel = document.querySelector('[data-nav-cart-label]');
  const shopTray = document.querySelector('[data-shop-tray]');
  const traySummary = document.querySelector('[data-tray-summary]');
  const box = document.querySelector('[data-selection-box]');
  const listEl = document.querySelector('[data-selection-items]');
  const totalEl = document.querySelector('[data-selection-total]');
  const clearBtn = document.querySelector('[data-selection-clear]');
  const notesInput = document.getElementById('f-selection');

  if (!addButtons.length || !box || !listEl || !totalEl || !notesInput) return;

  const cart = new Map();

  const render = () => {
    const { count, total, summary } = summariseCart(cart);
    const hasItems = count > 0;

    box.hidden = !hasItems;
    if (shopTray) shopTray.hidden = !hasItems;
    if (navCart) navCart.hidden = !hasItems;

    if (!hasItems) {
      listEl.replaceChildren();
      totalEl.textContent = '';
      if (traySummary) traySummary.textContent = '';
      notesInput.value = '';
      return;
    }

    const totalText = formatEuro(total);
    notesInput.value = `${summary} (${totalText})`;
    totalEl.textContent = `Total orientativo: ${totalText}`;
    if (traySummary) traySummary.textContent = `${count} ${count === 1 ? 'artículo seleccionado' : 'artículos seleccionados'} · ${totalText}`;
    if (navCartLabel) navCartLabel.textContent = `${count} ${count === 1 ? 'selección' : 'selecciones'}`;

    const rows = [];
    for (const [name, entry] of cart.entries()) {
      const row = document.createElement('div');
      row.className = 'booking-selection__row';
      row.dataset.cartRow = name;

      const label = document.createElement('span');
      label.textContent = `${name} (${formatEuro(entry.price)})`;

      const controls = document.createElement('div');
      controls.className = 'booking-selection__qty';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.className = 'booking-qty-btn';
      minus.dataset.qtyDelta = '-1';
      minus.setAttribute('aria-label', `Quitar una unidad de ${name}`);
      minus.textContent = '−';

      const qty = document.createElement('span');
      qty.textContent = String(entry.qty);

      const plus = document.createElement('button');
      plus.type = 'button';
      plus.className = 'booking-qty-btn';
      plus.dataset.qtyDelta = '1';
      plus.setAttribute('aria-label', `Añadir otra unidad de ${name}`);
      plus.textContent = '+';

      controls.append(minus, qty, plus);
      row.append(label, controls);
      rows.push(row);
    }
    listEl.replaceChildren(...rows);
  };

  addButtons.forEach(btn => {
    const baseLabel = btn.textContent;
    let timerId = 0;

    btn.addEventListener('click', () => {
      const name = btn.dataset.addItem;
      const price = Number.parseFloat(btn.dataset.addPrice || '0');
      if (!name || !Number.isFinite(price)) return;

      const prev = cart.get(name) || { price, qty: 0 };
      cart.set(name, { price, qty: prev.qty + 1 });
      render();

      navCart?.classList.remove('is-bumping');
      void navCart?.offsetWidth;
      navCart?.classList.add('is-bumping');

      btn.classList.add('is-added');
      btn.textContent = `Añadido (${cart.get(name).qty})`;
      window.clearTimeout(timerId);
      timerId = window.setTimeout(() => {
        btn.classList.remove('is-added');
        btn.textContent = baseLabel;
      }, 900);
    });
  });

  listEl.addEventListener('click', event => {
    const btn = event.target.closest('[data-qty-delta]');
    const row = event.target.closest('[data-cart-row]');
    if (!btn || !row) return;
    const name = row.dataset.cartRow;
    const delta = Number.parseInt(btn.dataset.qtyDelta || '0', 10);
    const current = cart.get(name);
    if (!current) return;

    const nextQty = current.qty + delta;
    if (nextQty <= 0) cart.delete(name);
    else cart.set(name, { ...current, qty: nextQty });
    render();
  });

  clearBtn?.addEventListener('click', () => {
    cart.clear();
    render();
  });
}

if (typeof document !== 'undefined') {
  initNavFeedback();
  initShopTabs();
  initCellarBasket();
}
