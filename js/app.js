/* Bogle Seeds concept site: no build step, no dependencies. */
(() => {
  'use strict';

  const PHONE = '905-689-4073';
  const TZ = 'America/Toronto';
  const OPEN_MIN = 8 * 60;   // 8:00 a.m.
  const CLOSE_MIN = 18 * 60; // 6:00 p.m.
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* =======================================================
     PRODUCTS (sizes in lb, from the farm's current list)
     ======================================================= */
  const CATS = { wild: 'Wild birds', poultry: 'Poultry & small animals', grain: 'Grains & horse feed', pigeon: 'Pigeons' };

  const PRODUCTS = [
    { id: 'superior', cat: 'wild', icon: '🐦', name: 'Superior Mix', sizes: [6, 20, 50], tags: ['Mixed on the farm'],
      desc: 'Our top wild bird blend, mixed in the barn from farm-grown grains. No wheat, milo or filler.', kw: 'mix blend songbird feeder' },
    { id: 'enhanced', cat: 'wild', icon: '🐦', name: 'Enhanced Mix', sizes: [6, 20, 50], tags: ['Mixed on the farm'],
      desc: 'Another of our house wild bird blends. Ask us how it compares to Superior for your feeder.', kw: 'mix blend songbird' },
    { id: 'cardinal', cat: 'wild', icon: '🐦', name: 'Cardinal Mix', sizes: [6, 20, 50], tags: ['Mixed on the farm'],
      desc: 'Blended with cardinals and other larger songbirds in mind.', kw: 'cardinal grosbeak mix' },
    { id: 'finch', cat: 'wild', icon: '🐤', name: 'Finch Mix', sizes: [4, 20, 50], tags: [],
      desc: 'For goldfinches, house finches, pine siskins and redpolls.', kw: 'goldfinch siskin redpoll' },
    { id: 'nyjer', cat: 'wild', icon: '🐤', name: 'Nyjer', sizes: [4, 12, 25, 50], tags: [],
      desc: 'Tiny, oil-rich seed that goldfinches love. Use it in a finch tube feeder with small ports.', kw: 'niger thistle goldfinch finch' },
    { id: 'sunflower', cat: 'wild', icon: '🌻', name: 'Sunflower', sizes: [6, 25, 50], tags: ['Farm-grown'],
      desc: "Grown in our own fields. We were Ontario's first commercial sunflower growers, back in 1970.", kw: 'black oil sunflower chickadee cardinal jay' },
    { id: 'chips', cat: 'wild', icon: '🌻', name: 'Sunflower Chips', sizes: [4, 12, 50], tags: [],
      desc: 'Hulled sunflower: no shells under the feeder, and easy for small beaks.', kw: 'hearts hulled no mess' },
    { id: 'millet', cat: 'wild', icon: '🌾', name: 'Millet', sizes: [22, 50], tags: ['Farm-grown'],
      desc: 'A favourite of juncos, sparrows and doves that feed on the ground.', kw: 'white proso junco sparrow dove' },
    { id: 'safflower', cat: 'wild', icon: '🐦', name: 'Safflower', sizes: [6, 20, 50], tags: [],
      desc: "Cardinals and chickadees enjoy it, while many squirrels and blackbirds don't.", kw: 'cardinal squirrel grackle' },
    { id: 'peanut-blanched', cat: 'wild', icon: '🥜', name: 'Peanuts (blanched)', sizes: [6, 20, 55], tags: [],
      desc: 'Shelled, skinless peanuts for woodpeckers, nuthatches and chickadees.', kw: 'shelled woodpecker nuthatch' },
    { id: 'peanut-shell', cat: 'wild', icon: '🥜', name: 'Peanuts (in shell)', sizes: [3, 10, 25, 50], tags: [],
      desc: 'A blue jay favourite. Watch them carry the peanuts off and hide them.', kw: 'whole jay squirrel' },

    { id: 'layer18', cat: 'poultry', icon: '🐔', name: 'Chicken Layer (18% protein)', sizes: [55], tags: [],
      desc: 'Complete ration for laying hens.', kw: 'hens eggs mash' },
    { id: 'omega-layer', cat: 'poultry', icon: '🐔', name: 'Chicken Omega Veggie Layer (17%)', sizes: [55], tags: ['No animal by-products'],
      desc: 'A layer feed made with no animal by-products.', kw: 'vegetarian hens eggs' },
    { id: 'layer-pellet', cat: 'poultry', icon: '🐔', name: 'Chicken Layer Pellet (17%)', sizes: [50], tags: [],
      desc: 'Layer ration in pellet form for less waste.', kw: 'hens eggs pellets' },
    { id: 'scratch', cat: 'poultry', icon: '🐔', name: 'Chicken Scratch (6-grain)', sizes: [50], tags: ['Non-GMO', 'Non-neonic'],
      desc: 'A six-grain treat mix, including wheat from our fields.', kw: 'treat grain hens' },
    { id: 'chick-starter', cat: 'poultry', icon: '🐣', name: 'Chick Starter (medicated crumbles)', sizes: [55], tags: [],
      desc: 'Starter crumbles for young chicks.', kw: 'baby chicks' },
    { id: 'chicken-grower', cat: 'poultry', icon: '🐔', name: 'Chicken Grower (non-medicated)', sizes: [55], tags: [],
      desc: 'For growing birds between starter and layer.', kw: 'pullets' },
    { id: 'duck-grower', cat: 'poultry', icon: '🦆', name: 'Duck Grower (non-medicated)', sizes: [55], tags: [],
      desc: 'Grower ration for ducklings and young ducks.', kw: 'ducklings waterfowl' },
    { id: 'duck-goose', cat: 'poultry', icon: '🦆', name: 'Duck & Goose Mix', sizes: [50], tags: [],
      desc: 'Whole grain mix for ducks and geese.', kw: 'waterfowl goose' },
    { id: 'rabbit', cat: 'poultry', icon: '🐇', name: 'Rabbit Ration (pellets)', sizes: [50], tags: [],
      desc: 'Pelleted ration for rabbits.', kw: 'bunny pellets' },
    { id: 'oyster', cat: 'poultry', icon: '🐚', name: 'Oyster Shell', sizes: [55], tags: [],
      desc: 'Calcium supplement for laying hens, for strong eggshells.', kw: 'calcium grit hens' },

    { id: 'corn-whole', cat: 'grain', icon: '🌽', name: 'Whole Corn', sizes: [50], tags: ['Farm-grown'],
      desc: 'Whole kernel corn from our own fields.', kw: 'maize deer squirrel jay' },
    { id: 'corn-cracked', cat: 'grain', icon: '🌽', name: 'Cracked Corn', sizes: [50], tags: ['Farm-grown'],
      desc: 'Our corn, cracked on the farm. Great for ground-feeding birds and poultry.', kw: 'dove junco poultry' },
    { id: 'horse-oats', cat: 'grain', icon: '🐴', name: 'Horse Oats', sizes: [50], tags: ['Extra-cleaned'],
      desc: 'Extra-cleaned oats for horses.', kw: 'horse oats equine' },
    { id: 'wheat', cat: 'grain', icon: '🌾', name: 'Wheat', sizes: [50], tags: ['Farm-grown'],
      desc: 'Clean wheat from our fields.', kw: 'grain' },
    { id: 'barley', cat: 'grain', icon: '🌾', name: 'Barley', sizes: [50], tags: [],
      desc: 'Clean, large-seeded barley. Popular with pigeon keepers.', kw: 'grain pigeon' },

    { id: 'wild-pigeon', cat: 'pigeon', icon: '🕊️', name: 'Wild Pigeon Mix', sizes: [50], tags: [],
      desc: 'Mixed grains for wild pigeons and doves.', kw: 'dove rock pigeon' },
    { id: 'racing-grower', cat: 'pigeon', icon: '🕊️', name: 'Racing Pigeon Grower Mix', sizes: [50], tags: [],
      desc: 'Grower mix for young racing birds.', kw: 'racing loft' },
    { id: 'racing-breeder', cat: 'pigeon', icon: '🕊️', name: 'Racing Pigeon Breeder Mix', sizes: [50], tags: [],
      desc: 'Breeder mix for the breeding loft.', kw: 'racing loft' },
    { id: 'racing-corn', cat: 'pigeon', icon: '🕊️', name: 'Racing Pigeon Corn', sizes: [50], tags: [],
      desc: 'Corn sized for racing pigeons.', kw: 'racing loft corn' },
  ];
  const BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

  const KG = { 3: '1.4', 4: '1.8', 6: '2.7', 10: '4.5', 12: '5.4', 20: '9.1', 22: '10', 25: '11.3', 50: '22.7', 55: '25' };
  const sizeLabel = (lb) => `${lb} lb (${KG[lb] || (lb * 0.4536).toFixed(1)} kg)`;

  /* =======================================================
     BIRD GUIDE
     ======================================================= */
  const BIRDS = [
    { id: 'goldfinch', name: 'American Goldfinch', color: '#F2C230', recs: ['nyjer', 'finch', 'chips'],
      note: 'Goldfinches stay all winter here in duller olive feathers. A tube feeder with tiny ports keeps nyjer from going to waste.' },
    { id: 'cardinal', name: 'Northern Cardinal', color: '#C0392B', recs: ['cardinal', 'safflower', 'sunflower'],
      note: 'Cardinals like a sturdy perch or tray and visit early and late in the day. Put the feeder near shrubs for cover.' },
    { id: 'bluejay', name: 'Blue Jay', color: '#3E7CB1', recs: ['peanut-shell', 'sunflower', 'corn-whole'],
      note: 'Jays grab peanuts and stash them for later. A platform feeder gives them room to land.' },
    { id: 'chickadee', name: 'Black-capped Chickadee', color: '#3F3F3F', recs: ['sunflower', 'chips', 'peanut-blanched'],
      note: 'Chickadees take one seed at a time and fly off to crack it. They\'ll use almost any feeder, even one on the window.' },
    { id: 'woodpecker', name: 'Downy & Hairy Woodpecker', color: '#1F1F1F', recs: ['peanut-blanched', 'chips', { instore: 'Suet cakes & suet cage' }],
      note: 'Suet is a winter favourite. Hang a suet cage close to a tree trunk.' },
    { id: 'nuthatch', name: 'White-breasted Nuthatch', color: '#6C8EAD', recs: ['sunflower', 'peanut-blanched', 'safflower'],
      note: 'Nuthatches walk head-first down tree trunks and wedge seeds into the bark to crack them open.' },
    { id: 'dove', name: 'Mourning Dove', color: '#B5A393', recs: ['millet', 'corn-cracked', 'superior'],
      note: 'Doves feed on the ground or on wide trays. Scatter a little seed under your feeder.' },
    { id: 'junco', name: 'Juncos & Sparrows', color: '#77777F', recs: ['millet', 'corn-cracked', 'finch'],
      note: 'These ground feeders clean up under the feeder, especially in snow. A low tray works well.' },
    { id: 'hummingbird', name: 'Ruby-throated Hummingbird', color: '#2E8B57', recs: [{ instore: 'Hummingbird feeders' }],
      note: 'Hummingbirds drink nectar, not seed. Boil 4 cups of water with 1 cup of white sugar, let it cool, and skip the red dye. Look for them from May.' },
    { id: 'chickens', name: 'Backyard Chickens', color: '#D98E04', recs: ['layer18', 'scratch', 'oyster'],
      note: 'Layer feed is the main ration. Scratch is a treat, and oyster shell on the side helps with strong eggshells.' },
  ];

  /* =======================================================
     HOURS, HOLIDAYS & OPEN STATUS (Ontario time)
     ======================================================= */
  function torontoNow() {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
    }).formatToParts(new Date());
    const get = (t) => Number(parts.find((p) => p.type === t).value);
    const y = get('year'), m = get('month'), d = get('day');
    return { y, m, d, mins: (get('hour') % 24) * 60 + get('minute'), dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
  }

  const nthMonday = (y, month, n) => {
    const firstDow = new Date(Date.UTC(y, month - 1, 1)).getUTCDay();
    return 1 + ((1 - firstDow + 7) % 7) + (n - 1) * 7;
  };

  function easterSunday(y) { // Anonymous Gregorian algorithm
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return { month, day };
  }

  const holidayCache = {};
  function holidays(y) {
    if (holidayCache[y]) return holidayCache[y];
    const e = easterSunday(y);
    const gf = new Date(Date.UTC(y, e.month - 1, e.day - 2));
    const may24 = new Date(Date.UTC(y, 4, 24)).getUTCDay();
    const list = [
      { name: "New Year's Day", m: 1, d: 1 },
      { name: 'Family Day', m: 2, d: nthMonday(y, 2, 3) },
      { name: 'Good Friday', m: gf.getUTCMonth() + 1, d: gf.getUTCDate() },
      { name: 'Victoria Day', m: 5, d: 24 - ((may24 + 6) % 7) },
      { name: 'Canada Day', m: 7, d: 1 },
      { name: 'Civic Holiday', m: 8, d: nthMonday(y, 8, 1) },
      { name: 'Labour Day', m: 9, d: nthMonday(y, 9, 1) },
      { name: 'Thanksgiving', m: 10, d: nthMonday(y, 10, 2) },
      { name: 'Christmas Day', m: 12, d: 25 },
      { name: 'Boxing Day', m: 12, d: 26 },
    ].map((h) => ({ ...h, y }));
    holidayCache[y] = list;
    return list;
  }
  const holidayOn = (y, m, d) => (holidays(y).find((h) => h.m === m && h.d === d) || {}).name || null;
  const dateAfter = (now, days) => {
    const dt = new Date(Date.UTC(now.y, now.m - 1, now.d + days));
    return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), dow: dt.getUTCDay() };
  };

  function openStatus() {
    const now = torontoNow();
    const hol = holidayOn(now.y, now.m, now.d);
    const openDay = now.dow !== 0 && !hol;

    if (openDay && now.mins >= OPEN_MIN && now.mins < CLOSE_MIN) {
      const left = CLOSE_MIN - now.mins;
      return {
        open: true, now,
        pill: 'Open · until 6 p.m.',
        main: 'Open now',
        sub: left <= 60 ? `Closing soon: 6 p.m. (${left} min left)` : 'Open today until 6 p.m.',
      };
    }
    if (openDay && now.mins < OPEN_MIN) {
      return { open: false, now, pill: 'Closed · opens 8 a.m.', main: 'Closed right now', sub: 'Opens today at 8 a.m.' };
    }
    for (let i = 1; i <= 14; i++) {
      const n = dateAfter(now, i);
      if (n.dow === 0 || holidayOn(n.y, n.m, n.d)) continue;
      const when = i === 1 ? 'tomorrow' : i < 7 ? DAYS[n.dow] : `${DAYS[n.dow]}, ${MONTHS_SHORT[n.m - 1]} ${n.d}`;
      const whenShort = i === 1 ? 'tomorrow' : DAYS_SHORT[n.dow];
      const why = hol ? `Closed today for ${hol}` : now.dow === 0 ? 'Closed Sundays' : 'Closed for the day';
      return { open: false, now, pill: `Closed · opens ${whenShort} 8 a.m.`, main: why, sub: `Opens ${when} at 8 a.m.` };
    }
    return { open: false, now, pill: 'Closed', main: 'Closed', sub: `Call ${PHONE}` };
  }

  function renderStatus() {
    const s = openStatus();
    $$('[data-open-status]').forEach((el) => {
      el.textContent = s.pill;
      el.classList.toggle('is-open', s.open);
      el.classList.toggle('is-closed', !s.open);
    });
    const card = $('[data-status-card]');
    if (card) {
      card.classList.toggle('is-open', s.open);
      card.classList.toggle('is-closed', !s.open);
      $('[data-status-main]').textContent = s.main;
      $('[data-status-sub]').textContent = s.sub;
    }
    $$('[data-hours-table] tr').forEach((tr) => tr.classList.toggle('is-today', Number(tr.dataset.day) === s.now.dow));
  }

  function renderHolidays() {
    const ul = $('[data-holiday-list]');
    if (!ul) return;
    const now = torontoNow();
    const todayKey = now.y * 10000 + now.m * 100 + now.d;
    const upcoming = [...holidays(now.y), ...holidays(now.y + 1)]
      .filter((h) => h.y * 10000 + h.m * 100 + h.d >= todayKey)
      .slice(0, 4);
    ul.innerHTML = upcoming.map((h) => {
      const dow = new Date(Date.UTC(h.y, h.m - 1, h.d)).getUTCDay();
      const yr = h.y !== now.y ? `, ${h.y}` : '';
      return `<li><span>${esc(h.name)}</span><span>${DAYS_SHORT[dow]}, ${MONTHS_SHORT[h.m - 1]} ${h.d}${yr}</span></li>`;
    }).join('');
  }

  /* =======================================================
     CATALOG
     ======================================================= */
  const catalog = { cat: 'all', q: '' };

  function productCard(p) {
    const opts = p.sizes.map((lb) => `<option value="${lb}">${sizeLabel(lb)}</option>`).join('');
    const tags = p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('');
    return `
      <article class="product" data-cat="${p.cat}">
        <div class="product-top">
          <span class="product-icon" aria-hidden="true">${p.icon}</span>
          <div>
            <h3>${esc(p.name)}</h3>
            ${tags ? `<div class="tags">${tags}</div>` : ''}
          </div>
        </div>
        <p class="product-desc">${esc(p.desc)}</p>
        <form class="product-form" data-add-form data-id="${p.id}">
          <label class="visually-hidden" for="size-${p.id}">Bag size for ${esc(p.name)}</label>
          <select id="size-${p.id}" name="size"${p.sizes.length === 1 ? ' aria-readonly="true"' : ''}>${opts}</select>
          <span class="qty">
            <label class="visually-hidden" for="qty-${p.id}">Number of bags</label>
            <input id="qty-${p.id}" name="qty" type="number" min="1" max="99" value="1" inputmode="numeric">
          </span>
          <button class="add-btn" type="submit" aria-label="Add ${esc(p.name)} to pickup list">Add</button>
        </form>
      </article>`;
  }

  function renderCatalog() {
    const grid = $('[data-product-grid]');
    if (!grid) return;
    const q = catalog.q.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (catalog.cat !== 'all' && p.cat !== catalog.cat) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.desc} ${p.tags.join(' ')} ${p.kw} ${CATS[p.cat]}`.toLowerCase();
      return q.split(/\s+/).every((w) => hay.includes(w));
    });
    grid.innerHTML = list.length
      ? list.map(productCard).join('')
      : `<p class="no-results">Nothing matches “${esc(catalog.q)}”. We carry more in the barn than we list here, so give us a call at <a href="tel:+19056894073">${PHONE}</a>.</p>`;
    const count = $('[data-result-count]');
    if (count) {
      const label = catalog.cat === 'all' ? 'products' : CATS[catalog.cat].toLowerCase();
      count.textContent = `Showing ${list.length} ${list.length === 1 ? 'product' : label}${q ? ` matching “${catalog.q.trim()}”` : ''}`;
    }
  }

  function initCatalog() {
    const chips = $$('[data-filter-chips] .chip');
    chips.forEach((chip) => chip.addEventListener('click', () => {
      catalog.cat = chip.dataset.cat;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      renderCatalog();
    }));
    const search = $('[data-product-search]');
    if (search) search.addEventListener('input', () => { catalog.q = search.value; renderCatalog(); });

    $('[data-product-grid]').addEventListener('submit', (e) => {
      const form = e.target.closest('[data-add-form]');
      if (!form) return;
      e.preventDefault();
      const size = Number(form.elements.size.value);
      const qty = Math.min(99, Math.max(1, parseInt(form.elements.qty.value, 10) || 1));
      addToList(form.dataset.id, size, qty);
      form.elements.qty.value = 1;
      const btn = form.querySelector('.add-btn');
      btn.textContent = 'Added ✓';
      btn.classList.add('is-added');
      setTimeout(() => { btn.textContent = 'Add'; btn.classList.remove('is-added'); }, 1400);
    });
    renderCatalog();
  }

  /* =======================================================
     PICKUP LIST (saved in this browser)
     ======================================================= */
  const STORE_KEY = 'bogle-pickup-list-v1';
  let pickup = [];
  try { pickup = JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch (_) { pickup = []; }
  pickup = pickup.filter((it) => BY_ID[it.id] && BY_ID[it.id].sizes.includes(it.size));

  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(pickup)); } catch (_) { /* private mode */ } };

  function addToList(id, size, qty) {
    const existing = pickup.find((it) => it.id === id && it.size === size);
    if (existing) existing.qty = Math.min(99, existing.qty + qty);
    else pickup.push({ id, size, qty });
    save();
    renderList();
    const fab = $('[data-open-list]');
    fab.classList.remove('bump'); void fab.offsetWidth; fab.classList.add('bump');
    toast(`Added ${qty} × ${BY_ID[id].name}, ${size} lb`);
  }

  function renderList() {
    const ul = $('[data-list-items]');
    const total = pickup.reduce((n, it) => n + it.qty, 0);
    $('[data-list-count]').textContent = total;
    $('[data-list-empty]').hidden = pickup.length > 0;
    ul.innerHTML = pickup.map((it, i) => `
      <li class="list-item">
        <strong>${esc(BY_ID[it.id].name)}</strong>
        <span class="size">${sizeLabel(it.size)}</span>
        <span class="controls">
          <button type="button" data-step="-1" data-i="${i}" aria-label="One fewer ${esc(BY_ID[it.id].name)}">−</button>
          <output aria-label="Quantity">${it.qty}</output>
          <button type="button" data-step="1" data-i="${i}" aria-label="One more ${esc(BY_ID[it.id].name)}">+</button>
          <button type="button" class="remove" data-remove="${i}" aria-label="Remove ${esc(BY_ID[it.id].name)}">🗑</button>
        </span>
      </li>`).join('');
  }

  function listAsText() {
    const lines = pickup.map((it) => `- ${it.qty} × ${BY_ID[it.id].name}, ${sizeLabel(it.size)}`);
    return `Bogle Seeds pickup list\n${lines.join('\n')}\n\n572 Safari Rd, Millgrove · ${PHONE}`;
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      ta.remove();
      return ok;
    }
  }

  function initList() {
    const drawer = $('#pickupList');
    const backdrop = $('.drawer-backdrop');
    const fab = $('[data-open-list]');
    let lastFocus = null;

    const open = () => {
      lastFocus = document.activeElement;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.hidden = false;
      fab.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      setTimeout(() => drawer.focus(), 50);
    };
    const close = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      backdrop.hidden = true;
      fab.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };

    fab.addEventListener('click', open);
    $$('[data-close-list]').forEach((el) => el.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) close(); });

    $('[data-list-items]').addEventListener('click', (e) => {
      const step = e.target.closest('[data-step]');
      const rem = e.target.closest('[data-remove]');
      if (step) {
        const it = pickup[Number(step.dataset.i)];
        it.qty = Math.min(99, it.qty + Number(step.dataset.step));
        if (it.qty <= 0) pickup.splice(Number(step.dataset.i), 1);
      } else if (rem) {
        pickup.splice(Number(rem.dataset.remove), 1);
      } else return;
      save(); renderList();
    });

    $('[data-copy-list]').addEventListener('click', async () => {
      if (!pickup.length) return toast('Your list is empty. Add a bag or two first.');
      toast((await copyText(listAsText())) ? 'List copied. Paste it into a text or note.' : 'Copy failed. Try Print instead.');
    });
    $('[data-print-list]').addEventListener('click', () => {
      if (!pickup.length) return toast('Your list is empty. Add a bag or two first.');
      document.body.classList.add('printing-list');
      const done = () => { document.body.classList.remove('printing-list'); window.removeEventListener('afterprint', done); };
      window.addEventListener('afterprint', done);
      window.print();
      setTimeout(done, 1500);
    });
    $('[data-clear-list]').addEventListener('click', () => {
      if (!pickup.length) return;
      pickup = []; save(); renderList(); toast('List cleared');
    });

    renderList();
  }

  /* =======================================================
     BIRD GUIDE UI
     ======================================================= */
  function initBirds() {
    const picker = $('[data-bird-picker]');
    const out = $('[data-bird-result]');
    if (!picker || !out) return;

    picker.innerHTML = BIRDS.map((b, i) => `
      <button type="button" class="bird-btn" data-bird="${b.id}" aria-pressed="${i === 0}">
        <span class="dot" style="background:${b.color}" aria-hidden="true"></span>${esc(b.name)}
      </button>`).join('');

    const show = (id) => {
      const b = BIRDS.find((x) => x.id === id);
      $$('.bird-btn', picker).forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.bird === id)));
      const recs = b.recs.map((r) => {
        if (typeof r === 'object') return `<li class="rec is-instore">${esc(r.instore)} <small>in the barn</small></li>`;
        const p = BY_ID[r];
        return `<li class="rec">${esc(p.name)} <button type="button" data-quick-add="${p.id}" aria-label="Add ${esc(p.name)}, ${p.sizes[0]} pound bag, to pickup list">+ ${p.sizes[0]} lb</button></li>`;
      }).join('');
      out.innerHTML = `
        <div class="bird-swatch" style="background:${b.color}22"><span aria-hidden="true">🐦</span></div>
        <div>
          <h3>${esc(b.name)}</h3>
          <p class="bird-note">${esc(b.note)}</p>
          <p style="margin:0;font-weight:800">Try:</p>
          <ul class="rec-list">${recs}</ul>
        </div>`;
    };

    picker.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-bird]');
      if (btn) show(btn.dataset.bird);
    });
    out.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-add]');
      if (!btn) return;
      const p = BY_ID[btn.dataset.quickAdd];
      addToList(p.id, p.sizes[0], 1);
    });
    show(BIRDS[0].id);
  }

  /* =======================================================
     SMALL BITS
     ======================================================= */
  let toastTimer;
  function toast(msg) {
    const el = $('[data-toast]');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-shown'), 2600);
  }

  function initNav() {
    const btn = $('[data-nav-toggle]');
    const nav = $('#mainNav');
    if (!btn || !nav) return;
    const set = (open) => {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    btn.addEventListener('click', () => set(!nav.classList.contains('is-open')));
    $$('a', nav).forEach((a) => a.addEventListener('click', () => set(false)));
  }

  document.addEventListener('DOMContentLoaded', () => {
    $$('[data-year]').forEach((el) => { el.textContent = torontoNow().y; });
    initNav();
    renderStatus();
    renderHolidays();
    setInterval(renderStatus, 60 * 1000);
    initCatalog();
    initList();
    initBirds();
  });

  // Exposed for quick testing in the console.
  window.__bogle = { holidays, openStatus, PRODUCTS };
})();
