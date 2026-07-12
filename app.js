(() => {
  'use strict';

  const { products, categories, guides } = window.PB_DATA;
  const STORAGE_KEY = 'phactoryBeautyState.v1';
  const DEFAULT_STATE = {
    route: 'home',
    activeCategory: 'all',
    exploreQuery: '',
    exploreSort: 'recommended',
    compare: [],
    favorites: [],
    shopping: [],
    recent: [],
    profile: {
      name: '',
      mode: 'both',
      budget: 'balanced',
      beginner: true,
      fragranceSensitive: false
    },
    theme: 'system'
  };

  const mainView = document.getElementById('mainView');
  const modalRoot = document.getElementById('modalRoot');
  const toastRoot = document.getElementById('toastRoot');
  const compareBadge = document.getElementById('compareBadge');
  let scannerStream = null;
  let scannerTimer = null;
  let deferredInstallPrompt = null;

  const state = loadState();
  const hashRoute = location.hash.replace('#', '');
  if (['home', 'explore', 'compare', 'lists', 'learn'].includes(hashRoute)) state.route = hashRoute;
  applyTheme();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return {
        ...DEFAULT_STATE,
        ...(saved || {}),
        profile: { ...DEFAULT_STATE.profile, ...(saved?.profile || {}) },
        compare: Array.isArray(saved?.compare) ? saved.compare.slice(0, 3) : [],
        favorites: Array.isArray(saved?.favorites) ? saved.favorites : [],
        shopping: Array.isArray(saved?.shopping) ? saved.shopping : [],
        recent: Array.isArray(saved?.recent) ? saved.recent.slice(0, 8) : []
      };
    } catch (error) {
      console.warn('Could not restore saved app data.', error);
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn('Could not save app data.', error);
    }
    updateCompareBadge();
  }

  function applyTheme() {
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    const shouldDark = state.theme === 'dark' || (state.theme === 'system' && prefersDark);
    document.documentElement.dataset.theme = shouldDark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', shouldDark ? '#171315' : '#fff8f7');
  }

  function cycleTheme() {
    const order = ['system', 'light', 'dark'];
    state.theme = order[(order.indexOf(state.theme) + 1) % order.length];
    saveState();
    applyTheme();
    toast(`Appearance: ${state.theme}`);
  }

  function escapeHTML(value = '') {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function formatMoney(value) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  }

  function productById(id) {
    return products.find(product => product.id === id);
  }

  function categoryById(id) {
    return categories.find(category => category.id === id);
  }

  function categoryName(id) {
    return categoryById(id)?.name || 'Beauty';
  }

  function toneColor(tone) {
    const tones = {
      rose: '#d6a3b1', plum: '#a17991', peach: '#e8b59e', sand: '#d9c5a4', coral: '#e7a491', ink: '#6e7181', berry: '#b77a8c',
      aqua: '#9bcbd0', mint: '#9fc5b8', sun: '#e8c66f', lilac: '#b9a8d3', night: '#7d789b', ocean: '#7caebf', copper: '#c88d68',
      violet: '#a994c5', cream: '#d9c9b5', sage: '#9fb69e', steel: '#9aa7b2', citrus: '#e6c66c', amber: '#c29361', forest: '#78917b',
      slate: '#84939b', blue: '#86a7c9', brown: '#9b7c69'
    };
    return tones[tone] || '#d6a3b1';
  }

  function icons(name) {
    const map = {
      arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
      search: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.35-4.35m2.1-5.4a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"/></svg>',
      heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>',
      plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
      trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m-9 0 1 15h8l1-15M10 10v7M14 10v7"/></svg>',
      close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
      compare: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16M17 4v16M4 7h6M14 17h6"/></svg>',
      list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
      camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3v13H4V7Z"/><circle cx="12" cy="13" r="4"/></svg>',
      external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M19 13v7H4V5h7"/></svg>',
      user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
      sparkle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3ZM5 15l.8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15ZM19 14l.8 2.2 2.2.8-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z"/></svg>',
      scan: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M7 9v6M10 9v6M13 9v6M17 9v6"/></svg>',
      book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5v-16ZM20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5A2.5 2.5 0 0 1 20 21.5v-16Z"/></svg>'
    };
    return map[name] || '';
  }

  function profileGreeting() {
    return state.profile.name ? `Welcome back, ${escapeHTML(state.profile.name)}` : 'Beauty made understandable';
  }

  function filteredForProfile(list) {
    if (state.profile.mode === 'mens') return list.filter(p => p.category === 'mens' || p.category === 'body' || p.category === 'fragrance' || p.category === 'skincare');
    if (state.profile.mode === 'beauty') return list.filter(p => p.category !== 'mens');
    return list;
  }

  function recommendationScore(product) {
    let score = product.quality * .42 + product.value * .33 + product.rating * 5;
    if (state.profile.budget === 'budget' && product.price <= 20) score += 8;
    if (state.profile.budget === 'premium' && product.quality >= 92) score += 6;
    if (state.profile.beginner && product.bestFor.some(item => item.toLowerCase().includes('beginner'))) score += 7;
    if (state.profile.fragranceSensitive && (product.tags.includes('fragrance-free') || product.category === 'fragrance')) score += product.category === 'fragrance' ? -18 : 8;
    if (state.profile.mode === 'mens' && product.category === 'mens') score += 10;
    if (state.profile.mode === 'beauty' && product.category === 'makeup') score += 4;
    return score;
  }

  function recommendedProducts(limit = 8) {
    return filteredForProfile(products).slice().sort((a, b) => recommendationScore(b) - recommendationScore(a)).slice(0, limit);
  }

  function renderProductCard(product) {
    const isFavorite = state.favorites.includes(product.id);
    const isCompare = state.compare.includes(product.id);
    return `
      <article class="product-card">
        <button class="product-art" style="--tone:${toneColor(product.tone)}" data-product="${product.id}" aria-label="View ${escapeHTML(product.name)}">
          <span class="product-monogram">${escapeHTML(product.icon)}</span>
        </button>
        <div class="product-card-body">
          <div class="product-brand">${escapeHTML(product.brand)} · ${escapeHTML(product.type)}</div>
          <div class="product-name">${escapeHTML(product.name)}</div>
          <div class="product-meta">
            <span class="price">${formatMoney(product.price)}</span>
            <span class="rating"><span class="star">★</span> ${product.rating.toFixed(1)}</span>
          </div>
          <div class="product-actions">
            <button class="card-action ${isCompare ? 'active' : ''}" data-compare="${product.id}">${isCompare ? 'Comparing' : 'Compare'}</button>
            <button class="card-action icon-only ${isFavorite ? 'active' : ''}" data-favorite="${product.id}" aria-label="${isFavorite ? 'Remove from favorites' : 'Add to favorites'}">${icons('heart')}</button>
          </div>
        </div>
      </article>`;
  }

  function renderHome() {
    const recs = recommendedProducts(8);
    const topValue = filteredForProfile(products).slice().sort((a, b) => b.value - a.value).slice(0, 4);
    const recent = state.recent.map(productById).filter(Boolean).slice(0, 6);
    const savedCount = new Set([...state.favorites, ...state.shopping]).size;

    return `
      <section class="page home-page">
        <div class="hero">
          <div class="eyebrow">Your personal product guide</div>
          <h1>${profileGreeting()}</h1>
          <p>Understand the difference between products, compare quality and price, build shopping lists, and find the right beauty or grooming option without the guesswork.</p>
          <div class="hero-actions">
            <button class="primary-button" data-route="explore">Explore products ${icons('arrow')}</button>
            <button class="secondary-button" data-open-scanner="true">${icons('scan')} Scan a product</button>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-card"><div class="stat-value">${products.length}</div><div class="stat-label">Sample products</div></div>
          <div class="stat-card"><div class="stat-value">${savedCount}</div><div class="stat-label">Saved items</div></div>
          <div class="stat-card"><div class="stat-value">${guides.length}</div><div class="stat-label">Simple guides</div></div>
        </div>

        <section class="section">
          <div class="section-heading"><h2>Shop by category</h2><button class="text-button" data-route="explore">View all</button></div>
          <div class="category-grid">
            ${categories.map(category => `
              <button class="category-card" data-category="${category.id}">
                <span class="category-arrow">${icons('arrow')}</span>
                <span class="category-icon">${category.icon}</span>
                <h3>${escapeHTML(category.name)}</h3>
                <p>${escapeHTML(category.blurb)}</p>
              </button>`).join('')}
          </div>
        </section>

        <section class="section">
          <div class="section-heading"><h2>Recommended for you</h2><button class="text-button" data-open-profile="true">Tune recommendations</button></div>
          <div class="product-scroller">${recs.map(renderProductCard).join('')}</div>
        </section>

        <section class="section">
          <div class="section-heading"><h2>Best value</h2><button class="text-button" data-route="learn" data-scroll-rankings="true">See rankings</button></div>
          <div class="rank-list">
            ${topValue.map((product, index) => renderRankRow(product, index + 1, 'value')).join('')}
          </div>
        </section>

        ${recent.length ? `
          <section class="section">
            <div class="section-heading"><h2>Recently viewed</h2></div>
            <div class="product-scroller">${recent.map(renderProductCard).join('')}</div>
          </section>` : ''}

        <section class="section">
          <div class="profile-card">
            <div class="eyebrow">Personalize Phactory Beauty</div>
            <h2>Better suggestions start with you.</h2>
            <p class="subhead">Set whether you are shopping for beauty, men’s grooming, both, or someone else. Adjust budget and beginner preferences at any time.</p>
            <button class="primary-button" data-open-profile="true" style="margin-top:16px">${icons('user')} Edit beauty profile</button>
          </div>
        </section>
      </section>`;
  }

  function renderExplore() {
    let list = products.slice();
    if (state.activeCategory !== 'all') list = list.filter(product => product.category === state.activeCategory);
    const query = state.exploreQuery.trim().toLowerCase();
    if (query) {
      list = list.filter(product => [product.name, product.brand, product.type, product.category, ...product.tags, ...product.bestFor]
        .join(' ').toLowerCase().includes(query));
    }
    if (state.exploreSort === 'price-low') list.sort((a, b) => a.price - b.price);
    if (state.exploreSort === 'price-high') list.sort((a, b) => b.price - a.price);
    if (state.exploreSort === 'quality') list.sort((a, b) => b.quality - a.quality);
    if (state.exploreSort === 'value') list.sort((a, b) => b.value - a.value);
    if (state.exploreSort === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (state.exploreSort === 'recommended') list.sort((a, b) => recommendationScore(b) - recommendationScore(a));

    return `
      <section class="page explore-page">
        <div class="page-header">
          <div><div class="eyebrow">Product catalog</div><h1>Explore</h1><p class="subhead">Browse the sample catalog by category, purpose, price, quality, and value.</p></div>
          <button class="icon-button" data-open-scanner="true" aria-label="Scan a product">${icons('scan')}</button>
        </div>
        <div class="search-wrap">${icons('search')}<input id="exploreSearch" class="search-input" type="search" value="${escapeHTML(state.exploreQuery)}" placeholder="Search foundation, lotion, cologne…" autocomplete="off" /></div>
        <div class="filter-row" aria-label="Product categories">
          <button class="filter-chip ${state.activeCategory === 'all' ? 'active' : ''}" data-category="all">All</button>
          ${categories.map(category => `<button class="filter-chip ${state.activeCategory === category.id ? 'active' : ''}" data-category="${category.id}">${escapeHTML(category.name)}</button>`).join('')}
        </div>
        <div style="display:grid;grid-template-columns:1fr minmax(150px,220px);gap:10px;align-items:center;margin-bottom:10px">
          <div class="result-count">${list.length} product${list.length === 1 ? '' : 's'}${state.activeCategory !== 'all' ? ` in ${escapeHTML(categoryName(state.activeCategory))}` : ''}</div>
          <select id="exploreSort" class="select-input" aria-label="Sort products" style="min-height:42px">
            <option value="recommended" ${state.exploreSort === 'recommended' ? 'selected' : ''}>Recommended</option>
            <option value="quality" ${state.exploreSort === 'quality' ? 'selected' : ''}>Best quality</option>
            <option value="value" ${state.exploreSort === 'value' ? 'selected' : ''}>Best value</option>
            <option value="rating" ${state.exploreSort === 'rating' ? 'selected' : ''}>Highest rating</option>
            <option value="price-low" ${state.exploreSort === 'price-low' ? 'selected' : ''}>Price: low to high</option>
            <option value="price-high" ${state.exploreSort === 'price-high' ? 'selected' : ''}>Price: high to low</option>
          </select>
        </div>
        ${list.length ? `<div class="product-grid">${list.map(renderProductCard).join('')}</div>` : renderEmpty('No products found', 'Try a different search term or category.', 'explore')}
      </section>`;
  }

  function renderCompare() {
    const selected = state.compare.map(productById).filter(Boolean);
    const candidates = products.filter(product => !state.compare.includes(product.id)).sort((a, b) => recommendationScore(b) - recommendationScore(a)).slice(0, 6);
    return `
      <section class="page compare-page">
        <div class="page-header"><div><div class="eyebrow">Side-by-side analysis</div><h1>Compare</h1><p class="subhead">Compare up to three products by price, quality, value, rating, size, purpose, and fit.</p></div></div>
        <div class="compare-toolbar"><strong>${selected.length}/3 products selected</strong>${selected.length ? '<button class="text-button" data-clear-compare="true">Clear all</button>' : ''}</div>
        <div class="compare-slots">
          ${[0,1,2].map(index => {
            const product = selected[index];
            return product ? `<div class="compare-slot filled"><span class="mini-monogram">${escapeHTML(product.icon)}</span><strong>${escapeHTML(product.name)}</strong><button data-remove-compare="${product.id}">Remove</button></div>`
              : `<div class="compare-slot"><span class="muted" style="font-size:11px">Add product ${index + 1}</span></div>`;
          }).join('')}
        </div>

        ${selected.length >= 2 ? renderCompareTable(selected) : renderEmpty('Choose at least two products', 'Use the suggestions below or add products from Explore to see a full comparison.', 'compare')}

        <section class="section">
          <div class="section-heading"><h2>${selected.length ? 'Add another product' : 'Suggested comparisons'}</h2><button class="text-button" data-route="explore">Browse all</button></div>
          <div class="product-scroller">${candidates.map(renderProductCard).join('')}</div>
        </section>
      </section>`;
  }

  function renderCompareTable(selected) {
    const bestOverall = selected.slice().sort((a, b) => (b.quality + b.value + b.rating * 10) - (a.quality + a.value + a.rating * 10))[0];
    const cheapest = selected.slice().sort((a, b) => a.price - b.price)[0];
    const qualityWinner = selected.slice().sort((a, b) => b.quality - a.quality)[0];
    return `
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead><tr><th>Product</th>${selected.map(p => `<th>${escapeHTML(p.brand)}<br><strong>${escapeHTML(p.name)}</strong></th>`).join('')}</tr></thead>
          <tbody>
            <tr><td>Price</td>${selected.map(p => `<td><strong>${formatMoney(p.price)}</strong><br><small>${escapeHTML(p.size)}</small></td>`).join('')}</tr>
            <tr><td>Quality</td>${selected.map(p => `<td><strong>${p.quality}/100</strong></td>`).join('')}</tr>
            <tr><td>Value</td>${selected.map(p => `<td><strong>${p.value}/100</strong></td>`).join('')}</tr>
            <tr><td>Rating</td>${selected.map(p => `<td><strong>★ ${p.rating.toFixed(1)}</strong></td>`).join('')}</tr>
            <tr><td>Best for</td>${selected.map(p => `<td>${p.bestFor.map(escapeHTML).join('<br>')}</td>`).join('')}</tr>
            <tr><td>What it does</td>${selected.map(p => `<td>${escapeHTML(p.description)}</td>`).join('')}</tr>
            <tr><td>Where to buy</td>${selected.map(p => `<td>${p.stores.map(escapeHTML).join(', ')}</td>`).join('')}</tr>
          </tbody>
        </table>
      </div>
      <div class="verdict-card">
        <div class="verdict-label">Phactory verdict</div>
        <h3>${escapeHTML(bestOverall.name)} is the best overall match.</h3>
        <p>${escapeHTML(qualityWinner.name)} leads on quality, while ${escapeHTML(cheapest.name)} is the lowest-priced option. The overall choice balances quality, value, and rating within this sample catalog.</p>
      </div>`;
  }

  function renderLists() {
    const favorites = state.favorites.map(productById).filter(Boolean);
    const shopping = state.shopping.map(productById).filter(Boolean);
    const total = shopping.reduce((sum, product) => sum + product.price, 0);
    return `
      <section class="page lists-page">
        <div class="page-header"><div><div class="eyebrow">Saved for later</div><h1>My Lists</h1><p class="subhead">Keep favorites separate from the products you plan to buy.</p></div></div>
        ${renderSavedList('Shopping list', `${shopping.length} item${shopping.length === 1 ? '' : 's'} · ${formatMoney(total)} sample total`, shopping, 'shopping')}
        ${renderSavedList('Favorites', `${favorites.length} saved product${favorites.length === 1 ? '' : 's'}`, favorites, 'favorites')}
        ${!shopping.length && !favorites.length ? renderEmpty('Your lists are empty', 'Save favorites or add products to your shopping list from any product page.', 'lists') : ''}
        <div class="profile-card section">
          <div class="eyebrow">Price disclaimer</div>
          <h2>Prices in this MVP are sample data.</h2>
          <p class="subhead">Production live pricing, inventory, pickup, and sale alerts require retailer APIs, affiliate feeds, or another licensed data source.</p>
        </div>
      </section>`;
  }

  function renderSavedList(title, subtitle, items, kind) {
    if (!items.length) return '';
    return `
      <section class="list-card">
        <div class="list-card-header"><div><h3>${escapeHTML(title)}</h3><p>${escapeHTML(subtitle)}</p></div>${kind === 'shopping' ? `<button class="small-button secondary-button" data-clear-list="shopping">Clear</button>` : ''}</div>
        <div class="list-items">
          ${items.map(product => `
            <div class="list-row">
              <button class="list-mini-art" data-product="${product.id}">${escapeHTML(product.icon)}</button>
              <button data-product="${product.id}" style="text-align:left;border:0;background:transparent;padding:0;cursor:pointer"><strong>${escapeHTML(product.name)}</strong><small>${escapeHTML(product.brand)} · ${formatMoney(product.price)}</small></button>
              <div class="row-actions">
                ${kind === 'favorites' ? `<button class="mini-icon-button" data-add-shopping="${product.id}" aria-label="Add to shopping list">${icons('plus')}</button>` : ''}
                <button class="mini-icon-button danger" data-remove-list="${kind}:${product.id}" aria-label="Remove product">${icons('trash')}</button>
              </div>
            </div>`).join('')}
        </div>
      </section>`;
  }

  function renderLearn() {
    const ranking = filteredForProfile(products).slice().sort((a, b) => b.quality - a.quality).slice(0, 8);
    return `
      <section class="page learn-page">
        <div class="page-header"><div><div class="eyebrow">No-confusion beauty education</div><h1>Learn</h1><p class="subhead">Straightforward guides that explain product types, differences, application, and smart shopping.</p></div></div>
        <div class="guide-grid">${guides.map(renderGuideCard).join('')}</div>
        <section class="section" id="rankingsSection">
          <div class="section-heading"><h2>Top quality rankings</h2></div>
          <div class="filter-row">
            <button class="filter-chip active" data-ranking-category="all">All</button>
            ${categories.map(c => `<button class="filter-chip" data-ranking-category="${c.id}">${escapeHTML(c.name)}</button>`).join('')}
          </div>
          <div id="rankingList" class="rank-list">${ranking.map((product, index) => renderRankRow(product, index + 1, 'quality')).join('')}</div>
        </section>
      </section>`;
  }

  function renderGuideCard(guide) {
    return `<article class="guide-card" data-guide="${guide.id}"><div class="guide-meta"><span>${escapeHTML(guide.category)}</span><span>${escapeHTML(guide.time)}</span></div><h3>${escapeHTML(guide.title)}</h3><p>${escapeHTML(guide.summary)}</p><div class="read-row"><span>Read guide</span>${icons('arrow')}</div></article>`;
  }

  function renderRankRow(product, rank, metric) {
    const score = metric === 'value' ? product.value : product.quality;
    return `<button class="rank-row" data-product="${product.id}" style="width:100%;text-align:left;color:inherit"><span class="rank-number">${rank}</span><span class="rank-art">${escapeHTML(product.icon)}</span><span><strong>${escapeHTML(product.name)}</strong><small>${escapeHTML(product.brand)} · ${formatMoney(product.price)}</small></span><span class="rank-score"><strong>${score}</strong><span>${metric}</span></span></button>`;
  }

  function renderGuideArticle(id) {
    const guide = guides.find(item => item.id === id);
    if (!guide) return renderLearn();
    return `<article class="page article"><button class="secondary-button small-button article-back" data-route="learn">← Back to Learn</button><div class="article-hero"><div class="eyebrow">${escapeHTML(guide.category)} · ${escapeHTML(guide.time)}</div><h1>${escapeHTML(guide.title)}</h1><p class="subhead">${escapeHTML(guide.summary)}</p></div>${guide.sections.map(([title, copy]) => `<section class="article-section"><h2>${escapeHTML(title)}</h2><p>${escapeHTML(copy)}</p></section>`).join('')}<div class="profile-card section"><div class="eyebrow">Keep in mind</div><p class="subhead">Phactory Beauty provides product education, not medical diagnosis or treatment. Persistent irritation or other health concerns should be discussed with a qualified clinician.</p></div></article>`;
  }

  function renderEmpty(title, copy, context) {
    const action = context === 'lists' ? '<button class="primary-button" data-route="explore">Browse products</button>'
      : context === 'compare' ? '<button class="primary-button" data-route="explore">Choose products</button>' : '';
    return `<div class="empty-state"><div class="empty-icon">${context === 'compare' ? icons('compare') : context === 'lists' ? icons('list') : icons('search')}</div><h2>${escapeHTML(title)}</h2><p>${escapeHTML(copy)}</p>${action}</div>`;
  }

  function render() {
    let markup;
    if (state.route.startsWith('guide:')) markup = renderGuideArticle(state.route.split(':')[1]);
    else if (state.route === 'explore') markup = renderExplore();
    else if (state.route === 'compare') markup = renderCompare();
    else if (state.route === 'lists') markup = renderLists();
    else if (state.route === 'learn') markup = renderLearn();
    else markup = renderHome();
    mainView.innerHTML = `${markup}<footer class="app-footer">Designed by <strong>Tech Phactory Solutions LLC</strong> · Phactory Beauty v1.0.0</footer>`;
    updateNav();
    updateCompareBadge();
    mainView.focus({ preventScroll: true });
  }

  function updateNav() {
    const baseRoute = state.route.startsWith('guide:') ? 'learn' : state.route;
    document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.route === baseRoute));
  }

  function updateCompareBadge() {
    compareBadge.textContent = String(state.compare.length);
    compareBadge.classList.toggle('hidden', !state.compare.length);
  }

  function navigate(route, preserveScroll = false) {
    state.route = route;
    const hashValue = route.startsWith('guide:') ? 'learn' : route;
    history.replaceState(null, '', `#${hashValue}`);
    saveState();
    render();
    if (!preserveScroll) window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function addRecent(id) {
    state.recent = [id, ...state.recent.filter(item => item !== id)].slice(0, 8);
    saveState();
  }

  function toggleCompare(id) {
    if (state.compare.includes(id)) {
      state.compare = state.compare.filter(item => item !== id);
      toast('Removed from comparison');
    } else if (state.compare.length >= 3) {
      toast('You can compare up to three products.');
      return;
    } else {
      state.compare.push(id);
      toast('Added to comparison');
    }
    saveState();
    render();
  }

  function toggleFavorite(id) {
    if (state.favorites.includes(id)) {
      state.favorites = state.favorites.filter(item => item !== id);
      toast('Removed from favorites');
    } else {
      state.favorites.push(id);
      toast('Saved to favorites');
    }
    saveState();
    render();
  }

  function addShopping(id) {
    if (!state.shopping.includes(id)) {
      state.shopping.push(id);
      saveState();
      toast('Added to shopping list');
    } else toast('Already on your shopping list');
    render();
  }

  function removeFromList(kind, id) {
    state[kind] = state[kind].filter(item => item !== id);
    saveState();
    render();
    toast('Removed from list');
  }

  function retailerUrl(store, product) {
    const query = encodeURIComponent(`${product.brand} ${product.name}`);
    const domains = {
      Target: `https://www.target.com/s?searchTerm=${query}`,
      Walmart: `https://www.walmart.com/search?q=${query}`,
      Ulta: `https://www.ulta.com/shop/search?query=${query}`,
      Sephora: `https://www.sephora.com/search?keyword=${query}`,
      Amazon: `https://www.amazon.com/s?k=${query}`
    };
    return domains[store] || `https://www.google.com/search?q=${encodeURIComponent(`${store} ${product.brand} ${product.name}`)}`;
  }

  function openProduct(id) {
    const product = productById(id);
    if (!product) return;
    addRecent(id);
    const isFavorite = state.favorites.includes(id);
    const isCompare = state.compare.includes(id);
    const isShopping = state.shopping.includes(id);
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-close-modal="true">
        <section class="modal-sheet" role="dialog" aria-modal="true" aria-label="${escapeHTML(product.name)}">
          <div class="modal-handle"></div>
          <div class="modal-top"><div><div class="eyebrow">${escapeHTML(categoryName(product.category))}</div><h2>Product details</h2></div><button class="close-button" data-close-modal="true" aria-label="Close">${icons('close')}</button></div>
          <div class="detail-art" style="--tone:${toneColor(product.tone)}"><span class="product-monogram">${escapeHTML(product.icon)}</span></div>
          <div class="detail-title-row"><div><div class="product-brand">${escapeHTML(product.brand)} · ${escapeHTML(product.type)}</div><h1>${escapeHTML(product.name)}</h1><div class="rating"><span class="star">★</span> ${product.rating.toFixed(1)} sample rating</div></div><div class="detail-price">${formatMoney(product.price)}</div></div>
          <div class="score-row"><div class="score-pill"><strong>${product.quality}</strong><span>Quality</span></div><div class="score-pill"><strong>${product.value}</strong><span>Value</span></div><div class="score-pill"><strong>${product.shadeRange || '—'}</strong><span>${product.shadeRange ? 'Shades' : 'Options'}</span></div></div>
          <div class="detail-section"><h3>What it is</h3><p>${escapeHTML(product.description)}</p></div>
          <div class="detail-section"><h3>How to use it</h3><p>${escapeHTML(product.use)}</p></div>
          <div class="detail-section"><h3>Best for</h3><div class="tag-row">${product.bestFor.map(item => `<span class="tag">${escapeHTML(item)}</span>`).join('')}</div></div>
          <div class="detail-section"><h3>Notable ingredients or components</h3><div class="tag-row">${product.ingredients.map(item => `<span class="tag">${escapeHTML(item)}</span>`).join('')}</div></div>
          <div class="detail-section"><h3>Things to know</h3><ul>${product.cautions.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul></div>
          <div class="detail-section"><h3>Places to buy</h3><p class="muted" style="font-size:12px">Links open retailer searches. Price and stock are not live in this MVP.</p><div class="store-grid">${product.stores.map(store => `<a class="store-link" href="${retailerUrl(store, product)}" target="_blank" rel="noopener noreferrer"><span>${escapeHTML(store)}</span>${icons('external')}</a>`).join('')}</div></div>
          <div class="modal-actions">
            <button class="secondary-button ${isFavorite ? 'active' : ''}" data-favorite="${id}">${icons('heart')} ${isFavorite ? 'Saved' : 'Favorite'}</button>
            <button class="primary-button" data-add-shopping="${id}" ${isShopping ? 'disabled' : ''}>${icons('list')} ${isShopping ? 'On list' : 'Add to list'}</button>
          </div>
          <button class="ghost-button" data-compare="${id}" style="width:100%;margin-top:0">${icons('compare')} ${isCompare ? 'Remove from comparison' : 'Add to comparison'}</button>
        </section>
      </div>`;
    lockBody(true);
  }

  function openSearch() {
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-close-modal="true">
        <section class="modal-sheet" role="dialog" aria-modal="true" aria-label="Search products">
          <div class="modal-handle"></div>
          <div class="modal-top"><h2>Search Phactory Beauty</h2><button class="close-button" data-close-modal="true" aria-label="Close">${icons('close')}</button></div>
          <div class="search-wrap search-modal-input">${icons('search')}<input id="globalSearchInput" class="search-input" type="search" placeholder="Search products, brands, or categories" autocomplete="off" autofocus /></div>
          <div id="globalSearchResults" class="search-results">${searchResultsMarkup('')}</div>
        </section>
      </div>`;
    lockBody(true);
    setTimeout(() => document.getElementById('globalSearchInput')?.focus(), 80);
  }

  function searchResultsMarkup(query) {
    const normalized = query.trim().toLowerCase();
    let list = normalized ? products.filter(product => [product.name, product.brand, product.type, categoryName(product.category), ...product.tags].join(' ').toLowerCase().includes(normalized)) : recommendedProducts(8);
    list = list.slice(0, 12);
    if (!list.length) return '<div class="empty-state"><h2>No results</h2><p>Try a broader product type or brand.</p></div>';
    return list.map(product => `<button class="search-result" data-product="${product.id}"><span class="list-mini-art">${escapeHTML(product.icon)}</span><span style="text-align:left"><strong>${escapeHTML(product.name)}</strong><small>${escapeHTML(product.brand)} · ${escapeHTML(product.type)}</small></span><span class="price">${formatMoney(product.price)}</span></button>`).join('');
  }

  function openProfile() {
    const p = state.profile;
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-close-modal="true">
        <section class="modal-sheet" role="dialog" aria-modal="true" aria-label="Beauty profile">
          <div class="modal-handle"></div>
          <div class="modal-top"><div><div class="eyebrow">Personalization</div><h2>Beauty profile</h2></div><button class="close-button" data-close-modal="true" aria-label="Close">${icons('close')}</button></div>
          <p class="subhead">This information stays in your browser in the current local-first MVP.</p>
          <div class="form-grid" style="margin-top:18px">
            <div class="form-field"><label for="profileName">First name or nickname</label><input id="profileName" class="text-input" value="${escapeHTML(p.name)}" placeholder="Optional" /></div>
            <div class="form-field"><label>What are you shopping for?</label><div class="segmented" style="grid-template-columns:repeat(2,1fr)">
              <button data-set-mode="beauty" class="${p.mode === 'beauty' ? 'active' : ''}">Beauty</button>
              <button data-set-mode="mens" class="${p.mode === 'mens' ? 'active' : ''}">Men’s grooming</button>
              <button data-set-mode="both" class="${p.mode === 'both' ? 'active' : ''}">Both</button>
              <button data-set-mode="gift" class="${p.mode === 'gift' ? 'active' : ''}">Someone else</button>
            </div></div>
            <div class="form-field"><label for="profileBudget">Shopping preference</label><select id="profileBudget" class="select-input"><option value="budget" ${p.budget === 'budget' ? 'selected' : ''}>Best budget and value</option><option value="balanced" ${p.budget === 'balanced' ? 'selected' : ''}>Balanced</option><option value="premium" ${p.budget === 'premium' ? 'selected' : ''}>Premium quality</option></select></div>
            <div class="profile-card" style="padding:4px 16px">
              <div class="toggle-row"><div><strong>Beginner-friendly guidance</strong><div class="muted" style="font-size:12px;margin-top:3px">Prioritize simple products and explanations.</div></div><button class="switch ${p.beginner ? 'on' : ''}" data-toggle-profile="beginner" aria-label="Toggle beginner guidance"></button></div>
              <div class="toggle-row"><div><strong>Fragrance-sensitive preference</strong><div class="muted" style="font-size:12px;margin-top:3px">Prioritize fragrance-free care products.</div></div><button class="switch ${p.fragranceSensitive ? 'on' : ''}" data-toggle-profile="fragranceSensitive" aria-label="Toggle fragrance sensitivity"></button></div>
            </div>
            <button class="primary-button" data-save-profile="true">Save profile</button>
          </div>
        </section>
      </div>`;
    lockBody(true);
  }

  function openScanner() {
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-close-modal="true">
        <section class="modal-sheet" role="dialog" aria-modal="true" aria-label="Product scanner">
          <div class="modal-handle"></div>
          <div class="modal-top"><div><div class="eyebrow">Barcode lookup</div><h2>Scan a product</h2></div><button class="close-button" data-close-modal="true" aria-label="Close">${icons('close')}</button></div>
          <div class="scanner-card">
            <div id="scannerPreview" class="scanner-preview"><div style="text-align:center;padding:20px">${icons('camera')}<p style="margin:10px 0 0">Camera is off</p></div></div>
            <div id="scannerStatus" class="scanner-help">Camera access requires HTTPS. Barcode detection depends on browser support; manual lookup remains available on all devices.</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:14px"><button id="startScannerButton" class="primary-button">${icons('camera')} Start camera</button><label class="secondary-button" style="cursor:pointer">Choose photo<input id="barcodePhotoInput" type="file" accept="image/*" capture="environment" hidden /></label></div>
            <div class="form-field" style="margin-top:16px"><label for="manualBarcodeInput">Manual barcode or product search</label><div style="display:grid;grid-template-columns:1fr auto;gap:8px"><input id="manualBarcodeInput" class="text-input" placeholder="Enter a code or product name" /><button id="manualBarcodeButton" class="secondary-button">Find</button></div></div>
          </div>
          <div class="profile-card section"><div class="eyebrow">Production note</div><p class="subhead">The scanner can read supported barcodes, but a production app still needs a licensed product database or retailer API to turn most UPC codes into complete product information.</p></div>
        </section>
      </div>`;
    lockBody(true);
  }

  async function startScanner() {
    const preview = document.getElementById('scannerPreview');
    const status = document.getElementById('scannerStatus');
    if (!navigator.mediaDevices?.getUserMedia) {
      status.textContent = 'This browser does not provide direct camera access. Use Choose photo or manual lookup.';
      return;
    }
    try {
      stopScanner();
      scannerStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      const video = document.createElement('video');
      video.autoplay = true;
      video.muted = true;
      video.playsInline = true;
      video.srcObject = scannerStream;
      preview.innerHTML = '';
      preview.append(video);
      preview.insertAdjacentHTML('beforeend', '<div class="scan-frame"></div><div class="scan-line"></div>');
      await video.play();
      if ('BarcodeDetector' in window) {
        status.textContent = 'Point the camera at a barcode. Detection is running.';
        const detector = new BarcodeDetector({ formats: ['upc_a', 'upc_e', 'ean_13', 'ean_8', 'code_128'] });
        const tick = async () => {
          if (!scannerStream || video.readyState < 2) return;
          try {
            const found = await detector.detect(video);
            if (found[0]?.rawValue) {
              status.textContent = `Barcode detected: ${found[0].rawValue}`;
              stopScanner();
              handleBarcodeLookup(found[0].rawValue);
              return;
            }
          } catch (error) {
            console.debug('Barcode frame skipped.', error);
          }
          scannerTimer = setTimeout(tick, 550);
        };
        tick();
      } else {
        status.textContent = 'Camera is open, but this browser does not support live barcode detection. Use Choose photo or manual lookup.';
      }
    } catch (error) {
      stopScanner();
      console.warn('Camera start failed.', error);
      status.textContent = error?.name === 'NotAllowedError' ? 'Camera permission was denied. Allow camera access in browser settings or use manual lookup.' : 'The camera could not start. Use Choose photo or manual lookup.';
    }
  }

  async function inspectBarcodePhoto(file) {
    const status = document.getElementById('scannerStatus');
    if (!file) return;
    if (!('BarcodeDetector' in window)) {
      status.textContent = 'The photo was selected, but this browser cannot decode barcodes from images. Use manual lookup.';
      return;
    }
    try {
      status.textContent = 'Checking photo for a barcode…';
      const bitmap = await createImageBitmap(file);
      const detector = new BarcodeDetector({ formats: ['upc_a', 'upc_e', 'ean_13', 'ean_8', 'code_128'] });
      const found = await detector.detect(bitmap);
      bitmap.close?.();
      if (found[0]?.rawValue) {
        status.textContent = `Barcode detected: ${found[0].rawValue}`;
        handleBarcodeLookup(found[0].rawValue);
      } else status.textContent = 'No barcode was detected in that photo. Try a sharper, closer image or manual lookup.';
    } catch (error) {
      console.warn('Photo barcode detection failed.', error);
      status.textContent = 'The photo could not be analyzed. Try manual lookup.';
    }
  }

  function handleBarcodeLookup(value) {
    const query = String(value || '').trim().toLowerCase();
    if (!query) return;
    const match = products.find(product => [product.id, product.name, product.brand, product.type].join(' ').toLowerCase().includes(query));
    if (match) {
      closeModal();
      openProduct(match.id);
    } else {
      const status = document.getElementById('scannerStatus');
      if (status) status.textContent = `“${value}” is not in the local sample catalog. A connected product database is required for full UPC lookup.`;
    }
  }

  function stopScanner() {
    if (scannerTimer) clearTimeout(scannerTimer);
    scannerTimer = null;
    scannerStream?.getTracks().forEach(track => track.stop());
    scannerStream = null;
  }

  function closeModal() {
    stopScanner();
    modalRoot.innerHTML = '';
    lockBody(false);
  }

  function lockBody(locked) {
    document.body.style.overflow = locked ? 'hidden' : '';
  }

  function toast(message) {
    const item = document.createElement('div');
    item.className = 'toast';
    item.textContent = message;
    toastRoot.append(item);
    setTimeout(() => item.remove(), 2600);
  }

  function renderRankingCategory(categoryId) {
    const list = (categoryId === 'all' ? filteredForProfile(products) : products.filter(p => p.category === categoryId))
      .slice().sort((a, b) => b.quality - a.quality).slice(0, 8);
    const target = document.getElementById('rankingList');
    if (target) target.innerHTML = list.map((product, index) => renderRankRow(product, index + 1, 'quality')).join('');
    document.querySelectorAll('[data-ranking-category]').forEach(button => button.classList.toggle('active', button.dataset.rankingCategory === categoryId));
  }

  function installApp() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.finally(() => { deferredInstallPrompt = null; });
    } else {
      toast('On iPhone: tap Share, then Add to Home Screen.');
    }
  }

  document.addEventListener('click', event => {
    const route = event.target.closest('[data-route]')?.dataset.route;
    if (route) {
      closeModal();
      navigate(route);
      if (event.target.closest('[data-scroll-rankings]')) setTimeout(() => document.getElementById('rankingsSection')?.scrollIntoView({ behavior: 'smooth' }), 80);
      return;
    }

    const category = event.target.closest('[data-category]')?.dataset.category;
    if (category) {
      state.activeCategory = category;
      state.route = 'explore';
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const product = event.target.closest('[data-product]')?.dataset.product;
    if (product) { openProduct(product); return; }

    const compare = event.target.closest('[data-compare]')?.dataset.compare;
    if (compare) { closeModal(); toggleCompare(compare); return; }

    const removeCompare = event.target.closest('[data-remove-compare]')?.dataset.removeCompare;
    if (removeCompare) { state.compare = state.compare.filter(id => id !== removeCompare); saveState(); render(); return; }

    if (event.target.closest('[data-clear-compare]')) { state.compare = []; saveState(); render(); toast('Comparison cleared'); return; }

    const favorite = event.target.closest('[data-favorite]')?.dataset.favorite;
    if (favorite) { closeModal(); toggleFavorite(favorite); return; }

    const shopping = event.target.closest('[data-add-shopping]')?.dataset.addShopping;
    if (shopping) { closeModal(); addShopping(shopping); return; }

    const removeList = event.target.closest('[data-remove-list]')?.dataset.removeList;
    if (removeList) { const [kind, id] = removeList.split(':'); removeFromList(kind, id); return; }

    const clearList = event.target.closest('[data-clear-list]')?.dataset.clearList;
    if (clearList) { state[clearList] = []; saveState(); render(); toast('List cleared'); return; }

    const guide = event.target.closest('[data-guide]')?.dataset.guide;
    if (guide) { navigate(`guide:${guide}`); return; }

    const rankCategory = event.target.closest('[data-ranking-category]')?.dataset.rankingCategory;
    if (rankCategory) { renderRankingCategory(rankCategory); return; }

    if (event.target.closest('[data-open-search]')) { openSearch(); return; }
    if (event.target.closest('[data-open-profile]')) { openProfile(); return; }
    if (event.target.closest('[data-open-scanner]')) { openScanner(); return; }
    if (event.target.closest('[data-install-app]')) { installApp(); return; }

    const setMode = event.target.closest('[data-set-mode]')?.dataset.setMode;
    if (setMode) {
      state.profile.mode = setMode;
      document.querySelectorAll('[data-set-mode]').forEach(button => button.classList.toggle('active', button.dataset.setMode === setMode));
      return;
    }

    const toggleProfile = event.target.closest('[data-toggle-profile]')?.dataset.toggleProfile;
    if (toggleProfile) {
      state.profile[toggleProfile] = !state.profile[toggleProfile];
      event.target.closest('[data-toggle-profile]').classList.toggle('on', state.profile[toggleProfile]);
      return;
    }

    if (event.target.closest('[data-save-profile]')) {
      state.profile.name = document.getElementById('profileName')?.value.trim() || '';
      state.profile.budget = document.getElementById('profileBudget')?.value || 'balanced';
      saveState();
      closeModal();
      render();
      toast('Beauty profile saved');
      return;
    }

    const close = event.target.closest('[data-close-modal]');
    if (close && (event.target === close || close.classList.contains('close-button'))) { closeModal(); return; }

    if (event.target.closest('#startScannerButton')) { startScanner(); return; }
    if (event.target.closest('#manualBarcodeButton')) { handleBarcodeLookup(document.getElementById('manualBarcodeInput')?.value); return; }
  });

  document.addEventListener('input', event => {
    if (event.target.id === 'exploreSearch') {
      state.exploreQuery = event.target.value;
      saveState();
      const cursor = event.target.selectionStart;
      render();
      const restored = document.getElementById('exploreSearch');
      restored?.focus();
      restored?.setSelectionRange(cursor, cursor);
    }
    if (event.target.id === 'globalSearchInput') {
      const target = document.getElementById('globalSearchResults');
      if (target) target.innerHTML = searchResultsMarkup(event.target.value);
    }
  });

  document.addEventListener('change', event => {
    if (event.target.id === 'exploreSort') {
      state.exploreSort = event.target.value;
      saveState();
      render();
    }
    if (event.target.id === 'barcodePhotoInput') inspectBarcodePhoto(event.target.files?.[0]);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modalRoot.innerHTML) closeModal();
    if (event.key === 'Enter' && event.target.id === 'manualBarcodeInput') handleBarcodeLookup(event.target.value);
    const brand = event.target.closest('.brand-lockup');
    if (brand && (event.key === 'Enter' || event.key === ' ')) navigate('home');
  });

  document.getElementById('searchButton').addEventListener('click', openSearch);
  document.getElementById('themeButton').addEventListener('click', cycleTheme);
  document.querySelector('.brand-lockup').addEventListener('click', () => navigate('home'));

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
  });

  window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
    if (state.theme === 'system') applyTheme();
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(error => console.warn('Service worker registration failed.', error)));
  }

  render();
})();
