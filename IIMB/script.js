/* ==========================================================================
   HIVE TO HOME — INTERACTIVE WORLD SCRIPT
   ========================================================================== */

'use strict';

/**
 * Confirmed WhatsApp routing numbers (Owner + Website Developer updates).
 */
const BUSINESS_CONFIG = {
  brandName: 'Hive to Home',
  location: 'Malegaon, India',
  whatsappNumber: '917588825725',
  ownerDisplayNumber: '+91 7588825725',
  developerWhatsappNumber: '919079230204',
  developerDisplayNumber: '+91 9079230204',
};

/**
 * Confirmed jar sizes & prices: 500g (₹500), 250g (₹250), 75g (₹150).
 * Creative display names and descriptions remain owner-confirmable placeholders.
 */
const PRODUCTS = [
  {
    id: '500g',
    weight: '500g',
    price: 500,
    displayName: 'THE HOME JAR',
    nameStatus: 'Suggested display name (500g confirmed size)',
    image: 'assets/jar-500g.png',
    description:
      'Placeholder description pending owner details — our generous 500g family-sized jar of untouched, unadulterated honey from Malegaon.',
    priceLabel: '₹500 · 500g Jar',
  },
  {
    id: '250g',
    weight: '250g',
    price: 250,
    displayName: 'THE LITTLE JAR',
    nameStatus: 'Suggested display name (250g confirmed size)',
    image: 'assets/jar-250g.png',
    description:
      'Placeholder description pending owner details — our everyday 250g honey jar crafted to bring natural sweetness to daily rituals.',
    priceLabel: '₹250 · 250g Jar',
  },
  {
    id: '75g',
    weight: '75g',
    price: 150,
    displayName: 'THE TINY TREAT',
    nameStatus: 'Suggested display name (75g confirmed size)',
    image: 'assets/jar-75g.png?v=2',
    description:
      'Placeholder description pending owner details — a compact 75g jar made for first tastes, travel bags, and thoughtful gifting.',
    priceLabel: '₹150 · 75g Jar',
  },
];

const HIVE_CHAMBERS = [
  {
    key: 'beginning',
    tag: '01 · CHAMBER',
    eyebrow: 'Our Beginning',
    title: 'A Grandfather’s Passion',
    image: 'assets/story-honeycomb-jar.jpg',
    text: 'What started as our grandfathers passion has now become a purpose. Rooted in Malegaon, India, Hive to Home preserves that cherished family devotion and carries it forward into a new chapter.',
    note: 'Confirmed heritage foundation — additional family history details pending owner confirmation.',
    ctaText: 'See the Honey Collection',
    ctaHref: '#collection',
  },
  {
    key: 'honey',
    tag: '02 · CHAMBER',
    eyebrow: 'The Honey',
    title: 'Untouched & Unadulterated',
    image: 'assets/bee-on-jar.jpg',
    text: 'At Hive to Home, we bring you honey that is untouched, unadulterated, and true to its origin just the way it should be. Available in confirmed 500g, 250g, and 75g jars.',
    note: 'No invented claims or unverified certifications — only true-to-origin honey.',
    ctaText: 'Explore 500g · 250g · 75g',
    ctaHref: '#collection',
  },
  {
    key: 'purpose',
    tag: '03 · CHAMBER',
    eyebrow: 'Our Purpose',
    title: 'Giving Legacy a New Life',
    image: 'assets/apiary-table.jpg',
    text: 'We are giving that legacy a name, an identity, and a new life — connecting honest craftsmanship with modern homes that care where their food begins.',
    note: 'Tagline: A little wild. A little sweet.',
    ctaText: 'Read Our Legacy',
    ctaHref: '#legacy',
  },
  {
    key: 'journey',
    tag: '04 · CHAMBER',
    eyebrow: 'From Hive to Home',
    title: 'Malegaon to Your Table',
    image: 'assets/honey-drip-macro.jpg',
    text: 'A little life begins in the hive, and a little sweetness finds its way home. Select your jars in the collection to watch them travel into your Home Basket for direct WhatsApp enquiry.',
    note: 'Enquiry-led ordering flow active while owner finalises delivery and pricing.',
    ctaText: 'Start the Journey',
    ctaHref: '#journey',
  },
];

const STORAGE_KEY = 'hive_to_home_basket_v1';
const DEV_LOG_STORAGE_KEY = 'hive_to_home_dev_log_v1';

const state = {
  basket: loadBasket(),
  devLog: loadDevLog(),
  cardQty: { '500g': 1, '250g': 1, '75g': 1 },
  activeChamberIndex: 0,
  activeModalProductId: '500g',
  activeHeroJarId: '500g',
  modalQty: 1,
  checkoutStep: 1,
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initBeeCursor();
  renderProducts();
  initHeaderAndScroll();
  initMobileNav();
  initHeroInteractions();
  initLegacyInteractions();
  initHoneycomb();
  initProductModal();
  initBasketDrawer();
  initDeveloperTracker();
  initJourneyInteractions();
  initConnectForm();
  syncBasketUI();
  initScrollAnimations();
});

/* ==========================================================================
   SITE-WIDE REALISTIC BEE CURSOR FOLLOWER
   ========================================================================== */

function initBeeCursor() {
  const cursor = document.getElementById('beeCursor');
  const beeSvg = cursor?.querySelector('.bee-cursor__svg');
  const trailLayer = document.getElementById('pollenTrailLayer');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!cursor || !finePointer || reducedMotion) return;

  document.body.classList.add('has-bee-cursor');

  let mouseX = -100;
  let mouseY = -100;
  let posX = -100;
  let posY = -100;
  let lastMoteTime = 0;
  let rafId = null;

  const spawnPollenMote = (x, y) => {
    if (!trailLayer) return;
    const mote = document.createElement('span');
    mote.className = 'pollen-mote';
    mote.style.left = `${x + 22}px`;
    mote.style.top = `${y + 24}px`;
    trailLayer.appendChild(mote);
    const anim = mote.animate(
      [
        { opacity: 0.75, transform: 'translate(-50%, -50%) scale(1)' },
        { opacity: 0, transform: 'translate(-50%, 10px) scale(0.2)' },
      ],
      { duration: 500, easing: 'ease-out', fill: 'forwards' }
    );
    anim.onfinish = () => mote.remove();
  };

  const loop = () => {
    const dx = mouseX - posX;
    const dy = mouseY - posY;
    posX += dx * 0.58;
    posY += dy * 0.58;

    cursor.style.transform = `translate3d(${posX}px, ${posY}px, 0)`;

    if (beeSvg) {
      const bank = Math.max(-14, Math.min(14, dx * 0.45));
      beeSvg.style.rotate = `${bank}deg`;
    }

    if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  };

  document.addEventListener('mousedown', () => cursor.classList.add('is-clicking'));
  document.addEventListener('mouseup', () => cursor.classList.remove('is-clicking'));

  document.addEventListener('mousemove', (e) => {
    if (posX < 0) {
      posX = e.clientX;
      posY = e.clientY;
    }
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.classList.add('is-active');

    const interactive = e.target.closest('a, button, [role="button"], .hex-cell, .product-card__stage');
    cursor.classList.toggle('is-hovering', Boolean(interactive));

    const now = performance.now();
    if (now - lastMoteTime > 75 && (Math.abs(mouseX - posX) > 6 || Math.abs(mouseY - posY) > 6)) {
      lastMoteTime = now;
      spawnPollenMote(posX, posY);
    }

    if (!rafId) rafId = requestAnimationFrame(loop);
  });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-active');
  });
}

function loadBasket() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBasket() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.basket));
  } catch {
    // Ignore storage unavailability
  }
}

function initYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* ==========================================================================
   HEADER & SCROLL PROGRESS
   ========================================================================== */

function initHeaderAndScroll() {
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgressBar');

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('is-scrolled', y > 56);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   MOBILE NAVIGATION
   ========================================================================== */

function initMobileNav() {
  const toggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const backdrop = document.getElementById('mobileNavBackdrop');
  const closeBtn = document.getElementById('mobileNavClose');
  const links = mobileNav ? mobileNav.querySelectorAll('.mobile-nav__link') : [];

  if (!toggle || !mobileNav) return;

  const setOpen = (open) => {
    mobileNav.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => setOpen(true));
  if (backdrop) backdrop.addEventListener('click', () => setOpen(false));
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  links.forEach((link) => link.addEventListener('click', () => setOpen(false)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileNav.hidden) setOpen(false);
  });
}

/* ==========================================================================
   HERO INTERACTIONS: MOUSE-RESPONSIVE BEE, PARALLAX, DROPLETS
   ========================================================================== */

function initHeroInteractions() {
  const hero = document.getElementById('hero');
  const beeRig = document.getElementById('heroBeeRig');
  const honeyCurtain = document.getElementById('heroHoneyCurtain');
  const pourTip = document.getElementById('heroPourTip');
  const dripLayer = document.getElementById('heroDripLayer');
  const splashTarget = document.getElementById('heroJarSplashTarget');
  const jarPedestal = document.getElementById('heroJarPedestal');
  const droplets = document.querySelectorAll('.honey-droplet[type="button"]');
  const inspectBtn = document.getElementById('heroInspectBtn');
  const sizePills = document.querySelectorAll('.hero-size-pill[data-hero-jar]');
  const heroJarImg = document.getElementById('heroJarImg');
  const heroJarTitle = document.getElementById('heroJarTitle');
  const heroJarWeight = document.getElementById('heroJarWeight');
  const heroQuickAddBtn = document.getElementById('heroQuickAddBtn');
  const leftSlot = document.querySelector('.hero-jar-slot--left');
  const rightSlot = document.querySelector('.hero-jar-slot--right');

  const triggerJarSplash = () => {
    if (!splashTarget || !jarPedestal) return;
    jarPedestal.classList.add('is-receiving-drip');
    setTimeout(() => jarPedestal.classList.remove('is-receiving-drip'), 360);

    const ring = document.createElement('span');
    ring.className = 'hero-splash-ring';
    splashTarget.appendChild(ring);
    const ringAnim = ring.animate(
      [
        { opacity: 0.95, transform: 'translate(-50%, -50%) scale(0.4)' },
        { opacity: 0, transform: 'translate(-50%, -50%) scale(2.2)' },
      ],
      { duration: 520, easing: 'ease-out', fill: 'forwards' }
    );
    ringAnim.onfinish = () => ring.remove();

    for (let i = 0; i < 4; i++) {
      const spark = document.createElement('span');
      spark.className = 'hero-splash-spark';
      splashTarget.appendChild(spark);
      const angle = -Math.PI + (Math.PI / 5) * (i + 1);
      const dist = 20 + Math.random() * 14;
      const sx = Math.cos(angle) * dist;
      const sy = Math.sin(angle) * dist - 6;
      const sAnim = spark.animate(
        [
          { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
          { opacity: 0, transform: `translate(calc(-50% + ${sx}px), calc(-50% + ${sy}px)) scale(0.2)` },
        ],
        { duration: 480, easing: 'ease-out', fill: 'forwards' }
      );
      sAnim.onfinish = () => spark.remove();
    }
  };

  const dropHoneyIntoJar = (originEl = pourTip) => {
    if (!hero || !dripLayer || !splashTarget || !originEl) return;
    if (hero.offsetParent === null) return;

    const heroRect = hero.getBoundingClientRect();
    const startRect = originEl.getBoundingClientRect();
    const endRect = splashTarget.getBoundingClientRect();

    if (endRect.width === 0 || startRect.width === 0) return;

    originEl.classList.add('is-stretched');
    setTimeout(() => originEl.classList.remove('is-stretched'), 380);

    const sx = startRect.left + startRect.width / 2 - heroRect.left;
    const sy = startRect.top + startRect.height * 0.7 - heroRect.top;
    const ex = endRect.left + endRect.width / 2 - heroRect.left;
    const ey = endRect.top + endRect.height / 2 - heroRect.top;

    const drop = document.createElement('span');
    drop.className = 'hero-falling-drop';
    drop.style.left = `${sx}px`;
    drop.style.top = `${sy}px`;
    dripLayer.appendChild(drop);

    const anim = drop.animate(
      [
        { left: `${sx}px`, top: `${sy}px`, transform: 'translate(-50%, -50%) scale(0.85, 1.3)', opacity: 0.96 },
        { left: `${(sx + ex) / 2}px`, top: `${(sy + ey) / 2}px`, transform: 'translate(-50%, -50%) scale(0.95, 1.25)', opacity: 1, offset: 0.55 },
        { left: `${ex}px`, top: `${ey}px`, transform: 'translate(-50%, -50%) scale(1.1, 0.78)', opacity: 0.98 },
      ],
      { duration: 760, easing: 'cubic-bezier(0.45, 0, 0.85, 0.55)', fill: 'forwards' }
    );
    anim.onfinish = () => {
      drop.remove();
      triggerJarSplash();
    };
  };

  droplets.forEach((drop) => {
    drop.addEventListener('click', (e) => {
      e.stopPropagation();
      dropHoneyIntoJar(drop);
    });
  });

  honeyCurtain?.addEventListener('click', () => {
    dropHoneyIntoJar(pourTip);
  });

  jarPedestal?.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    dropHoneyIntoJar(pourTip);
  });

  // Rotate Interactive 3-Jar Showcase Trio
  const selectHeroJar = (targetId) => {
    const product = PRODUCTS.find((item) => item.id === targetId);
    if (!product) return;

    state.activeHeroJarId = product.id;
    sizePills.forEach((p) => p.classList.toggle('is-active', p.dataset.heroJar === product.id));

    const companions = PRODUCTS.filter((item) => item.id !== product.id);
    if (leftSlot && companions[0]) {
      leftSlot.dataset.heroSlot = companions[0].id;
      leftSlot.setAttribute('aria-label', `Spotlight ${companions[0].weight} jar`);
      const img = leftSlot.querySelector('img');
      const tag = leftSlot.querySelector('.hero-jar-slot__tag');
      if (img) {
        img.src = companions[0].image;
        img.alt = `Hive to Home ${companions[0].weight} honey jar`;
      }
      if (tag) tag.textContent = companions[0].weight;
    }
    if (rightSlot && companions[1]) {
      rightSlot.dataset.heroSlot = companions[1].id;
      rightSlot.setAttribute('aria-label', `Spotlight ${companions[1].weight} jar`);
      const img = rightSlot.querySelector('img');
      const tag = rightSlot.querySelector('.hero-jar-slot__tag');
      if (img) {
        img.src = companions[1].image;
        img.alt = `Hive to Home ${companions[1].weight} honey jar`;
      }
      if (tag) tag.textContent = companions[1].weight;
    }

    const jar3dCenter = document.getElementById('heroJar3dCenter');
    if (heroJarImg) {
      heroJarImg.style.opacity = '0.35';
      if (jar3dCenter) {
        jar3dCenter.style.transform = 'rotateY(-24deg) scale(0.92)';
      }
      setTimeout(() => {
        heroJarImg.src = product.image;
        heroJarImg.alt = `Hive to Home ${product.weight} honey jar`;
        heroJarImg.style.opacity = '1';
        if (jar3dCenter) {
          jar3dCenter.style.transform = '';
        }
        dropHoneyIntoJar(pourTip);
      }, 170);
    }
    if (heroJarTitle) heroJarTitle.textContent = product.displayName;
    if (heroJarWeight) heroJarWeight.textContent = `${product.weight} · ₹${product.price} · Malegaon Origin`;
  };

  sizePills.forEach((pill) => {
    pill.addEventListener('click', () => selectHeroJar(pill.dataset.heroJar));
  });

  leftSlot?.addEventListener('click', () => selectHeroJar(leftSlot.dataset.heroSlot));
  rightSlot?.addEventListener('click', () => selectHeroJar(rightSlot.dataset.heroSlot));

  heroQuickAddBtn?.addEventListener('click', () => {
    addToBasket(state.activeHeroJarId || '500g', 1, heroQuickAddBtn);
  });

  if (inspectBtn) {
    inspectBtn.addEventListener('click', () => openProductModal(state.activeHeroJarId || '500g'));
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !hero) return;

  // Periodic natural honey drip landing from the curtain straight into the center jar
  setTimeout(() => dropHoneyIntoJar(pourTip), 900);
  setInterval(() => {
    if (!document.hidden && window.scrollY < window.innerHeight * 0.75) {
      dropHoneyIntoJar(pourTip);
    }
  }, 3100);

  if (!beeRig) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let rafId = null;

  const parallaxItems = hero.querySelectorAll('[data-parallax]');
  const jarsTrio = document.getElementById('heroJarsTrio');

  const animate = () => {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    const tilt = Math.max(-12, Math.min(12, currentX * 0.2));
    beeRig.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${tilt}deg)`;

    if (jarsTrio) {
      const rx = Math.max(-7, Math.min(7, -currentY * 0.26));
      const ry = Math.max(-11, Math.min(11, currentX * 0.34));
      const sheenPct = Math.max(0, Math.min(100, 50 + currentX * 1.4));
      jarsTrio.style.setProperty('--jar-rx', `${rx.toFixed(2)}deg`);
      jarsTrio.style.setProperty('--jar-ry', `${ry.toFixed(2)}deg`);
      jarsTrio.style.setProperty('--jar-sheen-x', `${sheenPct.toFixed(1)}%`);
    }

    parallaxItems.forEach((el) => {
      const factor = parseFloat(el.dataset.parallax || '0.15');
      el.style.transform = `translate3d(${-currentX * factor}px, ${-currentY * factor}px, 0)`;
    });

    if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
      rafId = requestAnimationFrame(animate);
    } else {
      rafId = null;
    }
  };

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetX = nx * 64;
    targetY = ny * 44;
    if (!rafId) rafId = requestAnimationFrame(animate);
  });

  hero.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
    if (!rafId) rafId = requestAnimationFrame(animate);
  });
}

/* ==========================================================================
   LEGACY EDITORIAL INTERACTIONS
   ========================================================================== */

function initLegacyInteractions() {
  const pillars = document.querySelectorAll('.pillar-card[data-legacy-pillar]');
  const whisper = document.getElementById('legacyWhisper');
  if (!pillars.length) return;

  const whispers = [
    'Malegaon Harvest — Carried forward across generations with patient craft.',
    'Untouched Origin — Bottled raw & pure without adulteration or shortcuts.',
  ];

  pillars.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.legacyPillar) || 0;
      pillars.forEach((p) => p.classList.toggle('is-active', p === btn));
      if (whisper) whisper.textContent = whispers[idx] || whispers[0];
    });
  });
}

/* ==========================================================================
   INTERACTIVE HONEYCOMB DISCOVERY
   ========================================================================== */

function initHoneycomb() {
  const stage = document.getElementById('honeycombStage');
  const lanternGlow = document.getElementById('hiveLanternGlow');
  const hoverWhisper = document.getElementById('hiveHoverWhisper');
  const hoverText = hoverWhisper?.querySelector('span:last-child');
  const cells = document.querySelectorAll('.hex-cell[data-cell]');
  const panel = document.getElementById('hivePanel');
  const backdrop = document.getElementById('hivePanelBackdrop');
  const closeBtn = document.getElementById('hivePanelClose');
  const prevBtn = document.getElementById('hivePrevBtn');
  const nextBtn = document.getElementById('hiveNextBtn');
  const ctaLink = document.getElementById('hivePanelCta');

  if (!panel) return;

  stage?.addEventListener('mousemove', (e) => {
    if (!lanternGlow) return;
    const rect = stage.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    lanternGlow.style.setProperty('--hive-mx', `${px.toFixed(1)}%`);
    lanternGlow.style.setProperty('--hive-my', `${py.toFixed(1)}%`);
  });

  const renderChamber = (index) => {
    const safeIdx = (index + HIVE_CHAMBERS.length) % HIVE_CHAMBERS.length;
    state.activeChamberIndex = safeIdx;
    const ch = HIVE_CHAMBERS[safeIdx];

    document.getElementById('hivePanelImg').src = ch.image;
    document.getElementById('hivePanelImg').alt = ch.title;
    document.getElementById('hivePanelTag').textContent = ch.tag;
    document.getElementById('hivePanelEyebrow').textContent = ch.eyebrow;
    document.getElementById('hivePanelTitle').textContent = ch.title;
    document.getElementById('hivePanelText').textContent = ch.text;
    document.getElementById('hivePanelNote').textContent = ch.note;

    if (ctaLink) {
      ctaLink.textContent = ch.ctaText;
      ctaLink.setAttribute('href', ch.ctaHref);
    }
  };

  const openPanel = (cellKey) => {
    const idx = HIVE_CHAMBERS.findIndex((c) => c.key === cellKey);
    renderChamber(idx >= 0 ? idx : 0);
    panel.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closePanel = () => {
    panel.hidden = true;
    document.body.style.overflow = '';
  };

  cells.forEach((cell) => {
    cell.addEventListener('click', () => openPanel(cell.dataset.cell));
    const showPreview = () => {
      const ch = HIVE_CHAMBERS.find((c) => c.key === cell.dataset.cell);
      if (ch && hoverText && hoverWhisper) {
        hoverText.textContent = `${ch.tag} · ${ch.title} — ${ch.text}`;
        hoverWhisper.classList.add('is-lit');
      }
    };
    const clearPreview = () => {
      if (hoverText && hoverWhisper) {
        hoverText.textContent = 'Hover a golden honeycomb cell to awaken its warmth, or click to enter the chamber.';
        hoverWhisper.classList.remove('is-lit');
      }
    };
    cell.addEventListener('mouseenter', showPreview);
    cell.addEventListener('focus', showPreview);
    cell.addEventListener('mouseleave', clearPreview);
    cell.addEventListener('blur', clearPreview);
  });

  backdrop?.addEventListener('click', closePanel);
  closeBtn?.addEventListener('click', closePanel);
  ctaLink?.addEventListener('click', closePanel);
  prevBtn?.addEventListener('click', () => renderChamber(state.activeChamberIndex - 1));
  nextBtn?.addEventListener('click', () => renderChamber(state.activeChamberIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) closePanel();
  });
}

/* ==========================================================================
   PRODUCT SHOWCASE & MODAL
   ========================================================================== */

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map(
    (p) => `
      <article class="product-card" id="product-${p.id}" data-product-id="${p.id}">
        <div>
          <div class="product-card__top">
            <span class="product-card__weight">${p.weight}</span>
            <button type="button" class="product-card__inspect" data-inspect="${p.id}">
              Quick View
            </button>
          </div>

          <div class="product-card__stage" data-inspect="${p.id}" role="button" tabindex="0" aria-label="Inspect ${p.displayName} ${p.weight}">
            <img src="${p.image}" alt="Hive to Home ${p.weight} honey jar" class="product-card__img" loading="lazy" />
          </div>

          <h3 class="product-card__name">${p.displayName}</h3>
          <p class="product-card__subtitle">${p.nameStatus}</p>
          <p class="product-card__desc">${p.description}</p>
        </div>

        <div>
          <div class="product-card__price">${p.priceLabel}</div>
          <div class="product-card__controls" style="margin-top: 0.9rem;">
            <div class="qty-stepper" aria-label="Select quantity for ${p.displayName}">
              <button type="button" data-qty-change="-1" data-id="${p.id}" aria-label="Decrease ${p.weight} quantity">&minus;</button>
              <span id="qty-val-${p.id}">${state.cardQty[p.id]}</span>
              <button type="button" data-qty-change="1" data-id="${p.id}" aria-label="Increase ${p.weight} quantity">+</button>
            </div>
            <button type="button" class="btn btn--primary product-card__add" data-add-basket="${p.id}">
              ADD TO HIVE
            </button>
          </div>
        </div>
      </article>
    `
  ).join('');

  // Quick size focus pills
  const pills = document.querySelectorAll('[data-focus-product]');
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((b) => b.classList.remove('is-active'));
      pill.classList.add('is-active');

      const targetId = pill.dataset.focusProduct;
      document.querySelectorAll('.product-card').forEach((card) => {
        card.classList.toggle('is-highlighted', card.dataset.productId === targetId);
      });
      document.getElementById(`product-${targetId}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  // Card event delegation
  grid.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty-change]');
    if (qtyBtn) {
      const id = qtyBtn.dataset.id;
      const delta = Number(qtyBtn.dataset.qtyChange);
      state.cardQty[id] = Math.max(1, Math.min(20, (state.cardQty[id] || 1) + delta));
      const span = document.getElementById(`qty-val-${id}`);
      if (span) span.textContent = String(state.cardQty[id]);
      return;
    }

    const addBtn = e.target.closest('[data-add-basket]');
    if (addBtn) {
      const id = addBtn.dataset.addBasket;
      addToBasket(id, state.cardQty[id] || 1, addBtn);
      return;
    }

    const inspectEl = e.target.closest('[data-inspect]');
    if (inspectEl) {
      openProductModal(inspectEl.dataset.inspect);
    }
  });

  grid.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--card-mx', `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
    card.style.setProperty('--card-my', `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
  });

  grid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const stage = e.target.closest('.product-card__stage[data-inspect]');
      if (stage) {
        e.preventDefault();
        openProductModal(stage.dataset.inspect);
      }
    }
  });
}

function initProductModal() {
  const modal = document.getElementById('productModal');
  const backdrop = document.getElementById('productModalBackdrop');
  const closeBtn = document.getElementById('productModalClose');
  const minus = document.getElementById('modalQtyMinus');
  const plus = document.getElementById('modalQtyPlus');
  const qtyVal = document.getElementById('modalQtyVal');
  const addBtn = document.getElementById('modalAddToBasketBtn');

  if (!modal) return;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  backdrop?.addEventListener('click', closeModal);
  closeBtn?.addEventListener('click', closeModal);

  minus?.addEventListener('click', () => {
    state.modalQty = Math.max(1, state.modalQty - 1);
    if (qtyVal) qtyVal.textContent = String(state.modalQty);
  });

  plus?.addEventListener('click', () => {
    state.modalQty = Math.min(20, state.modalQty + 1);
    if (qtyVal) qtyVal.textContent = String(state.modalQty);
  });

  addBtn?.addEventListener('click', () => {
    addToBasket(state.activeModalProductId, state.modalQty, addBtn);
    closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const modal = document.getElementById('productModal');
  if (!product || !modal) return;

  state.activeModalProductId = product.id;
  state.modalQty = 1;

  document.getElementById('productModalImg').src = product.image;
  document.getElementById('productModalImg').alt = `${product.displayName} (${product.weight})`;
  document.getElementById('productModalWeight').textContent = product.weight;
  document.getElementById('productModalTitle').textContent = product.displayName;
  document.getElementById('productModalDisplayNote').textContent = product.nameStatus;
  document.getElementById('productModalDesc').textContent = product.description;
  document.getElementById('productModalPrice').textContent = product.priceLabel;
  document.getElementById('modalQtyVal').textContent = '1';

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('productModalClose')?.focus();
}

/* ==========================================================================
   BASKET LOGIC, FLYING PARCEL & WHATSAPP ENQUIRY FLOW
   ========================================================================== */

function addToBasket(productId, quantity, sourceEl) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.basket.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += quantity;
  } else {
    state.basket.push({ id: product.id, qty: quantity });
  }

  saveBasket();
  syncBasketUI();
  logOrderMovement('Jar Added to Hive', `Added ${quantity} × ${product.weight} (₹${product.price * quantity}) · Basket: ${getTotalJars()} jars / ₹${getTotalAmount()}`);

  if (sourceEl) {
    launchFlightToBasket(sourceEl, product.image);
  }
  triggerJourneyFlight(`Collected ${quantity} × ${product.weight} into Your Hive — ready to fly home!`);
  showToast(`Collected ${quantity} × ${product.displayName} (${product.weight}) into Your Hive`);
}

function updateBasketQty(productId, delta) {
  const idx = state.basket.findIndex((item) => item.id === productId);
  if (idx === -1) return;

  const product = PRODUCTS.find((p) => p.id === productId);
  state.basket[idx].qty += delta;
  if (state.basket[idx].qty <= 0) {
    state.basket.splice(idx, 1);
    logOrderMovement('Jar Removed', `Removed ${product ? product.weight : productId} from Hive`);
  } else {
    logOrderMovement('Quantity Updated', `${product ? product.weight : productId} × ${state.basket[idx].qty} · Total: ₹${getTotalAmount()}`);
  }
  saveBasket();
  syncBasketUI();
}

function removeFromBasket(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  state.basket = state.basket.filter((item) => item.id !== productId);
  saveBasket();
  syncBasketUI();
  logOrderMovement('Jar Removed', `Removed ${product ? product.weight : productId} from Hive`);
}

function getTotalJars() {
  return state.basket.reduce((sum, item) => sum + item.qty, 0);
}

function getTotalAmount() {
  return state.basket.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function syncBasketUI() {
  const totalJars = getTotalJars();
  const totalAmount = getTotalAmount();
  const headerCount = document.getElementById('headerBasketCount');
  const homeCount = document.getElementById('homeBasketCount');
  const totalLabel = document.getElementById('basketTotalJars');
  const homeCard = document.getElementById('homeDestinationCard');
  const homeStatus = document.getElementById('homeDestinationStatus');
  const itemsWrap = document.getElementById('basketItems');
  const footerEl = document.getElementById('basketFooter');
  const whatsappBtn = document.getElementById('whatsappEnquiryBtn');
  const copyBtn = document.getElementById('copyEnquiryBtn');
  const nextBtn = document.getElementById('checkoutNextBtn');
  const placeholderNote = document.getElementById('whatsappPlaceholderNote');

  if (headerCount) headerCount.textContent = String(totalJars);
  if (homeCount) homeCount.textContent = String(totalJars);
  if (totalLabel) {
    totalLabel.textContent =
      totalJars > 0
        ? `${totalJars} ${totalJars === 1 ? 'Jar' : 'Jars'} · ₹${totalAmount}`
        : '0 Jars · ₹0';
  }

  if (homeCard) {
    homeCard.classList.toggle('is-lit', totalJars > 0);
  }
  if (homeStatus) {
    homeStatus.textContent =
      totalJars > 0
        ? `${totalJars} ${totalJars === 1 ? 'jar has' : 'jars have'} arrived at your doorstep! Open Your Hive to travel through the garden.`
        : 'Your home table is waiting — add a jar to light up the doorstep.';
  }

  if (placeholderNote) {
    placeholderNote.hidden = !isPlaceholderWhatsApp();
  }

  renderGardenDiorama(totalJars);
  updateGardenCheckoutProgress();

  if (!itemsWrap) return;

  if (state.basket.length === 0) {
    itemsWrap.innerHTML = `
      <div class="basket-empty">
        <h3>Your Hive is waiting for its first jar.</h3>
        <p>Add 500g, 250g, or 75g jars from the collection &mdash; or roam freely across the meadow, gate, and cottage to explore details.</p>
      </div>
    `;
    if (whatsappBtn) whatsappBtn.disabled = true;
    if (copyBtn) copyBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = false;
    if (footerEl) footerEl.style.opacity = '0.94';
    updateGardenCheckoutProgress();
    return;
  }

  if (whatsappBtn) whatsappBtn.disabled = false;
  if (copyBtn) copyBtn.disabled = false;
  if (nextBtn) nextBtn.disabled = false;
  if (footerEl) footerEl.style.opacity = '1';

  itemsWrap.innerHTML = state.basket
    .map((entry) => {
      const p = PRODUCTS.find((item) => item.id === entry.id);
      if (!p) return '';
      return `
        <div class="basket-item">
          <div class="basket-item__thumb">
            <img src="${p.image}" alt="${p.displayName}" />
          </div>
          <div>
            <h3 class="basket-item__name">${p.displayName}</h3>
            <p class="basket-item__weight">${p.weight} &middot; ₹${p.price} each (Subtotal ₹${p.price * entry.qty})</p>
            <button type="button" class="basket-item__remove" data-remove-id="${p.id}">
              Remove jar
            </button>
          </div>
          <div class="qty-stepper" aria-label="Quantity for ${p.displayName}">
            <button type="button" data-basket-delta="-1" data-id="${p.id}" aria-label="Decrease quantity">&minus;</button>
            <span>${entry.qty}</span>
            <button type="button" data-basket-delta="1" data-id="${p.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function isPlaceholderWhatsApp() {
  return (
    !BUSINESS_CONFIG.whatsappNumber ||
    !/^\d{8,15}$/.test(BUSINESS_CONFIG.whatsappNumber)
  );
}

function buildEnquiryMessage() {
  const customerName = document.getElementById('enquiryCustomerName')?.value.trim();
  const customerCity = document.getElementById('enquiryCity')?.value.trim();

  if (state.basket.length === 0) {
    return [
      `Hello ${BUSINESS_CONFIG.brandName} (${BUSINESS_CONFIG.location}),`,
      'No honey jars are in your Hive yet.',
      'Close the garden or visit The Collection to pick 500g, 250g, or 75g jars, then return to send your enquiry!',
    ].join('\n');
  }

  const lines = [
    `Hello ${BUSINESS_CONFIG.brandName} (${BUSINESS_CONFIG.location}),`,
    'I would like to enquire about the following honey jars:',
    '',
  ];

  state.basket.forEach((entry) => {
    const p = PRODUCTS.find((item) => item.id === entry.id);
    if (p) {
      lines.push(`• ${p.displayName} (${p.weight}) × ${entry.qty} — ₹${p.price * entry.qty}`);
    }
  });

  lines.push('');
  lines.push(`Total jars: ${getTotalJars()} · Order Total: ₹${getTotalAmount()}`);
  if (customerName) lines.push(`Name: ${customerName}`);
  if (customerCity) lines.push(`Delivery City / Note: ${customerCity}`);
  lines.push('');
  lines.push('Please confirm availability and delivery details. Thank you!');

  return lines.join('\n');
}

function centerGardenStop(step) {
  const viewport = document.getElementById('gardenRoamViewport');
  const stopEl = document.querySelector(`.garden-stop[data-garden-stop="${step}"]`);
  if (!viewport || !stopEl) return;

  const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
  if (maxScroll <= 0) return;

  const targetLeft = Math.max(0, Math.min(maxScroll, stopEl.offsetLeft - viewport.clientWidth * 0.45));
  viewport.scrollTo({ left: targetLeft, behavior: 'smooth' });
}

function initBasketDrawer() {
  const drawer = document.getElementById('basketDrawer');
  const trigger = document.getElementById('basketTrigger');
  const openFromHome = document.getElementById('openBasketFromHomeBtn');
  const openFromHero = document.getElementById('heroOpenGardenBtn');
  const openFromFooter = document.getElementById('footerOpenGardenBtn');
  const backdrop = document.getElementById('basketBackdrop');
  const closeBtn = document.getElementById('basketCloseBtn');
  const itemsWrap = document.getElementById('basketItems');
  const whatsappBtn = document.getElementById('whatsappEnquiryBtn');
  const copyBtn = document.getElementById('copyEnquiryBtn');
  const prevBtn = document.getElementById('checkoutPrevBtn');
  const nextBtn = document.getElementById('checkoutNextBtn');
  const stepPills = document.querySelectorAll('.garden-step-pill[data-checkout-step]');
  const stopTriggers = document.querySelectorAll('[data-stop-trigger]');
  const roamViewport = document.getElementById('gardenRoamViewport');
  const roamLeftBtn = document.getElementById('gardenRoamLeftBtn');
  const roamRightBtn = document.getElementById('gardenRoamRightBtn');
  const parallaxPhoto = document.getElementById('gardenParallaxPhoto');
  const budButtons = document.querySelectorAll('.garden-bud-btn');
  const feedback = document.getElementById('basketFeedback');

  if (!drawer) return;

  const setOpen = (open) => {
    drawer.hidden = !open;
    trigger?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      state.checkoutStep = 1;
      updateGardenCheckoutProgress();
      requestAnimationFrame(() => centerGardenStop(1));
      logOrderMovement('Opened Honey Garden', `Viewing Stop 1: Your Hive (${getTotalJars()} jars · ₹${getTotalAmount()})`);
      closeBtn?.focus();
    }
  };

  trigger?.addEventListener('click', () => setOpen(true));
  openFromHome?.addEventListener('click', () => setOpen(true));
  openFromHero?.addEventListener('click', () => setOpen(true));
  openFromFooter?.addEventListener('click', () => setOpen(true));
  backdrop?.addEventListener('click', () => setOpen(false));
  closeBtn?.addEventListener('click', () => setOpen(false));

  prevBtn?.addEventListener('click', () => {
    setCheckoutStep(state.checkoutStep - 1, true);
  });

  nextBtn?.addEventListener('click', () => {
    setCheckoutStep(state.checkoutStep + 1, true);
  });

  stepPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      setCheckoutStep(Number(pill.dataset.checkoutStep), true);
    });
  });

  stopTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      setCheckoutStep(Number(btn.dataset.stopTrigger), true);
    });
  });

  // Discovery Wildflower Buds inside Garden
  budButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = btn.getAttribute('aria-expanded') === 'true';
      budButtons.forEach((other) => {
        other.setAttribute('aria-expanded', 'false');
        const note = other.nextElementSibling;
        if (note) note.hidden = true;
      });
      if (!wasOpen) {
        btn.setAttribute('aria-expanded', 'true');
        const note = btn.nextElementSibling;
        if (note) note.hidden = false;
      }
    });
  });

  // Roam Left / Right Nudge Controls
  roamLeftBtn?.addEventListener('click', () => {
    roamViewport?.scrollBy({ left: -340, behavior: 'smooth' });
  });
  roamRightBtn?.addEventListener('click', () => {
    roamViewport?.scrollBy({ left: 340, behavior: 'smooth' });
  });

  // Drag-to-roam & Wheel-to-pan across open garden
  if (roamViewport) {
    let isDragging = false;
    let startX = 0;
    let startScrollLeft = 0;

    roamViewport.addEventListener('mousedown', (e) => {
      if (e.target.closest('button, input, textarea, a, pre, .garden-stop__bubble, .garden-detail-bud')) return;
      isDragging = true;
      startX = e.pageX;
      startScrollLeft = roamViewport.scrollLeft;
      roamViewport.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (isDragging) {
        const dx = e.pageX - startX;
        roamViewport.scrollLeft = startScrollLeft - dx;
      }
      if (!drawer.hidden && parallaxPhoto) {
        const rx = (e.clientX / window.innerWidth - 0.5) * -22;
        const ry = (e.clientY / window.innerHeight - 0.5) * -12;
        parallaxPhoto.style.setProperty('--parallax-x', `${rx.toFixed(1)}px`);
        parallaxPhoto.style.setProperty('--parallax-y', `${ry.toFixed(1)}px`);
      }
    });

    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      roamViewport.classList.remove('is-dragging');
    });

    roamViewport.addEventListener(
      'wheel',
      (e) => {
        const bubble = e.target.closest('.garden-stop__bubble');
        if (bubble && bubble.scrollHeight > bubble.clientHeight + 2) {
          return;
        }
        const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (delta !== 0) {
          e.preventDefault();
          roamViewport.scrollLeft += delta;
        }
      },
      { passive: false }
    );
  }

  itemsWrap?.addEventListener('click', (e) => {
    const deltaBtn = e.target.closest('[data-basket-delta]');
    if (deltaBtn) {
      updateBasketQty(deltaBtn.dataset.id, Number(deltaBtn.dataset.basketDelta));
      return;
    }
    const removeBtn = e.target.closest('[data-remove-id]');
    if (removeBtn) {
      removeFromBasket(removeBtn.dataset.removeId);
    }
  });

  whatsappBtn?.addEventListener('click', () => {
    if (state.basket.length === 0) return;
    setCheckoutStep(4, true);
    const message = buildEnquiryMessage();

    if (isPlaceholderWhatsApp()) {
      copyText(message).then(() => {
        if (feedback) {
          feedback.textContent =
            'Owner WhatsApp number is not yet configured. Your enquiry summary has been copied so you can paste it once the owner provides their number.';
        }
      });
      return;
    }

    const url = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    logOrderMovement(
      'Order Sent to Owner',
      `Opened WhatsApp to ${BUSINESS_CONFIG.ownerDisplayNumber} (${getTotalJars()} jars · ₹${getTotalAmount()})`
    );
    document.getElementById('devNotifyStepBtn')?.classList.add('is-highlighted');
    if (feedback) {
      feedback.textContent = `Opening Owner WhatsApp (${BUSINESS_CONFIG.ownerDisplayNumber}) with your order!`;
    }
  });

  copyBtn?.addEventListener('click', () => {
    if (state.basket.length === 0) return;
    const message = buildEnquiryMessage();
    copyText(message).then(() => {
      logOrderMovement('Order Summary Copied', `${getTotalJars()} jars · ₹${getTotalAmount()} copied`);
      if (feedback) {
        feedback.textContent = 'Enquiry summary copied to clipboard!';
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
  });
}

function setCheckoutStep(step, shouldScroll = true) {
  const nextStep = Math.max(1, Math.min(4, step));
  const changed = nextStep !== state.checkoutStep;
  state.checkoutStep = nextStep;
  updateGardenCheckoutProgress();
  if (shouldScroll) {
    centerGardenStop(state.checkoutStep);
  }
  if (changed) {
    const names = {
      1: 'Stop 1 · Your Hive',
      2: 'Stop 2 · Wildflower Meadow',
      3: 'Stop 3 · Blossom Garden Gate',
      4: 'Stop 4 · Your Home Doorstep',
    };
    logOrderMovement(
      `Moved to ${names[nextStep] || 'Garden Stop'}`,
      `${getTotalJars()} jars · ₹${getTotalAmount()}`
    );
  }
}

function updateGardenCheckoutProgress() {
  const step = state.checkoutStep;
  const totalJars = getTotalJars();

  const panes = document.querySelectorAll('.checkout-pane[data-pane]');
  panes.forEach((pane) => {
    pane.hidden = Number(pane.dataset.pane) !== step;
  });

  const stops = document.querySelectorAll('.garden-stop[data-garden-stop]');
  stops.forEach((stop) => {
    const s = Number(stop.dataset.gardenStop);
    stop.classList.toggle('is-active', s === step);
  });

  const pills = document.querySelectorAll('.garden-step-pill[data-checkout-step]');
  pills.forEach((pill) => {
    const s = Number(pill.dataset.checkoutStep);
    pill.classList.toggle('is-active', s === step);
    pill.classList.toggle('is-done', s < step);
  });

  const prevBtn = document.getElementById('checkoutPrevBtn');
  const nextBtn = document.getElementById('checkoutNextBtn');
  const whatsappBtn = document.getElementById('whatsappEnquiryBtn');
  const copyBtn = document.getElementById('copyEnquiryBtn');
  const reviewPreview = document.getElementById('checkoutReviewPreview');
  const bee = document.getElementById('gardenBeeCarrier');
  const line = document.getElementById('gardenFlightLine');
  const statusEl = document.getElementById('gardenFlightStatus');
  const homeCard = document.getElementById('gardenHomeCard');

  if (prevBtn) prevBtn.hidden = step === 1;
  if (nextBtn) {
    nextBtn.hidden = step === 4;
    nextBtn.textContent =
      step === 1
        ? 'Roam to Meadow →'
        : step === 2
        ? 'Roam to Gate →'
        : 'Deliver to Home →';
  }
  if (whatsappBtn) whatsappBtn.hidden = step !== 4;
  if (copyBtn) copyBtn.hidden = step !== 4;

  if (step === 3 && reviewPreview) {
    reviewPreview.textContent = buildEnquiryMessage();
  }

  // Position the carrier bee directly along the panoramic meadow curve across Stops 1 -> 4
  const stepCoords = {
    1: { left: '12%', bottom: '181px', offset: 1650, msg: 'Stop 1 · At Your Hive in the garden.' },
    2: { left: '37%', bottom: '220px', offset: 1120, msg: 'Stop 2 · Gliding over the Wildflower Meadow.' },
    3: { left: '63%', bottom: '211px', offset: 560, msg: 'Stop 3 · Approaching the Blossom Garden Gate.' },
    4: { left: '87%', bottom: '199px', offset: 0, msg: 'Stop 4 · Arrived at Your Home doorstep!' },
  };

  const pos = stepCoords[step] || stepCoords[1];
  if (bee) {
    bee.style.left = pos.left;
    bee.style.bottom = pos.bottom;
  }
  if (line) {
    line.style.strokeDashoffset = String(pos.offset);
  }
  if (statusEl) {
    statusEl.textContent =
      totalJars === 0
        ? `${pos.msg} (Add jars to pack your bee)`
        : pos.msg;
  }
  if (homeCard) {
    homeCard.classList.toggle('is-lit', step >= 3);
  }
}

function renderGardenDiorama(totalJars) {
  const cellsWrap = document.getElementById('gardenHiveCells');
  const caption = document.getElementById('gardenHiveCaption');
  const carrierJar = document.getElementById('gardenCarrierJar');

  if (!cellsWrap) return;

  if (totalJars === 0) {
    cellsWrap.innerHTML = `
      <span class="hive-collected-cell hive-collected-cell--empty">500g</span>
      <span class="hive-collected-cell hive-collected-cell--empty">250g</span>
      <span class="hive-collected-cell hive-collected-cell--empty">75g</span>
    `;
    if (caption) caption.textContent = 'Your Hive · 0 Jars';
    if (carrierJar) carrierJar.innerHTML = '';
    return;
  }

  const jarThumbs = [];
  state.basket.forEach((entry) => {
    const p = PRODUCTS.find((item) => item.id === entry.id);
    if (!p) return;
    for (let i = 0; i < Math.min(entry.qty, 6); i++) {
      jarThumbs.push(p.image);
    }
  });

  const shown = jarThumbs.slice(0, 5);
  const extra = totalJars - shown.length;
  cellsWrap.innerHTML =
    shown
      .map((src) => `<span class="hive-collected-cell"><img src="${src}" alt="" /></span>`)
      .join('') +
    (extra > 0 ? `<span class="hive-collected-cell">+${extra}</span>` : '');

  if (caption) {
    caption.textContent = `Your Hive · ${totalJars} ${totalJars === 1 ? 'Jar' : 'Jars'}`;
  }

  if (carrierJar && jarThumbs[0]) {
    carrierJar.innerHTML = `<img src="${jarThumbs[0]}" alt="" />`;
  }
}

async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
  return true;
}

/* ==========================================================================
   FLYING PARCEL & JOURNEY FLIGHT ANIMATIONS
   ========================================================================== */

function launchFlightToBasket(sourceEl, imageSrc) {
  const flightLayer = document.getElementById('flightLayer');
  const basketTrigger = document.getElementById('basketTrigger');
  if (!flightLayer || !basketTrigger) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  basketTrigger.classList.remove('is-pulsing');
  void basketTrigger.offsetWidth;
  basketTrigger.classList.add('is-pulsing');

  if (reducedMotion) return;

  const start = sourceEl.getBoundingClientRect();
  const end = basketTrigger.getBoundingClientRect();

  const parcel = document.createElement('div');
  parcel.className = 'flying-parcel';
  parcel.innerHTML = `<img src="${imageSrc}" alt="" />`;
  parcel.style.left = `${start.left + start.width / 2}px`;
  parcel.style.top = `${start.top + start.height / 2}px`;
  flightLayer.appendChild(parcel);

  const dx = end.left + end.width / 2 - (start.left + start.width / 2);
  const dy = end.top + end.height / 2 - (start.top + start.height / 2);

  const anim = parcel.animate(
    [
      { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
      { transform: `translate(calc(-50% + ${dx * 0.48}px), calc(-50% + ${Math.min(dy * 0.4, -70)}px)) scale(1.12)`, opacity: 1, offset: 0.45 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.32)`, opacity: 0 },
    ],
    {
      duration: 760,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards',
    }
  );

  anim.onfinish = () => parcel.remove();
}

function initJourneyInteractions() {
  const gardenQuickBtn = document.getElementById('gardenQuickAddBtn');
  const triggerBtn = document.getElementById('triggerJourneyBtn');
  const stages = document.querySelectorAll('.journey-stage[data-stage]');
  const courier = document.getElementById('journeyCourier');
  const pathGlow = document.getElementById('journeyFlightProgress');
  const homeCard = document.getElementById('homeDestinationCard');
  const statusText = document.getElementById('journeyStatusText');

  const stageSpots = {
    1: { left: '12%', top: '22px', offset: 1120, msg: 'Stage 01 · Golden nectar gathered raw inside Our Hive.' },
    2: { left: '38%', top: '4px', offset: 720, msg: 'Stage 02 · Flying over Malegaon wildflowers in the Garden.' },
    3: { left: '64%', top: '26px', offset: 360, msg: 'Stage 03 · Carrying golden jars along the garden path.' },
    4: { left: '88%', top: '20px', offset: 0, msg: 'Stage 04 · Arrived at Your Home doorstep — warm lights on!' },
  };

  stages.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const step = Number(card.dataset.stage) || 1;
      stages.forEach((s) => s.classList.toggle('is-active', s === card));
      const spot = stageSpots[step] || stageSpots[1];

      if (courier) {
        courier.style.opacity = '1';
        courier.style.left = spot.left;
        courier.style.top = spot.top;
      }
      if (pathGlow) {
        pathGlow.style.strokeDashoffset = String(spot.offset);
      }
      if (statusText) {
        statusText.textContent = spot.msg;
      }
      if (homeCard && getTotalJars() === 0) {
        homeCard.classList.toggle('is-lit', step >= 4);
      }
    });
  });

  gardenQuickBtn?.addEventListener('click', () => {
    addToBasket('250g', 1, gardenQuickBtn);
  });

  triggerBtn?.addEventListener('click', () => {
    triggerJourneyFlight('A golden drop leaves the Malegaon hive and glides toward your home table!');
  });
}

function triggerJourneyFlight(statusMessage) {
  const track = document.getElementById('journeyTrack');
  const courier = document.getElementById('journeyCourier');
  const statusText = document.getElementById('journeyStatusText');

  if (statusText && statusMessage) {
    statusText.textContent = statusMessage;
  }

  if (!track) return;
  track.classList.remove('is-flowing');
  void track.offsetWidth;
  track.classList.add('is-flowing');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !courier || window.innerWidth <= 1024) return;

  courier.animate(
    [
      { left: '10%', top: '26px', opacity: 0, transform: 'translate(-50%, -50%) scale(0.75)' },
      { left: '24%', top: '-4px', opacity: 1, transform: 'translate(-50%, -50%) scale(1)', offset: 0.2 },
      { left: '52%', top: '24px', opacity: 1, transform: 'translate(-50%, -50%) scale(1.06)', offset: 0.55 },
      { left: '78%', top: '-4px', opacity: 1, transform: 'translate(-50%, -50%) scale(1)', offset: 0.82 },
      { left: '90%', top: '26px', opacity: 0, transform: 'translate(-50%, -50%) scale(0.75)' },
    ],
    {
      duration: 1350,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards',
    }
  );
}

/* ==========================================================================
   STAY CONNECTED FORM
   ========================================================================== */

function initConnectForm() {
  const form = document.getElementById('connectForm');
  const nameInput = document.getElementById('connectName');
  const contactInput = document.getElementById('connectContact');
  const feedback = document.getElementById('connectFeedback');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput?.value.trim() || '';
    const contact = contactInput?.value.trim() || '';

    if (!name || !contact) {
      if (feedback) feedback.textContent = 'Please enter your name and email or WhatsApp number.';
      return;
    }

    logOrderMovement('Stay Connected Lead', `${name} (${contact})`);
    const msg = `Hello ${BUSINESS_CONFIG.brandName}, my name is ${name}. Please connect with me at ${contact} regarding honey jars.`;
    const url = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    if (feedback) {
      feedback.textContent = `Thank you, ${name}! Opening WhatsApp to ${BUSINESS_CONFIG.ownerDisplayNumber} and logged in Order Updates.`;
    }
    form.reset();
  });
}

/* ==========================================================================
   DEVELOPER LIVE ORDER MONITOR & WHATSAPP UPDATES (+91 9079230204)
   ========================================================================== */

function loadDevLog() {
  try {
    const raw = localStorage.getItem(DEV_LOG_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveDevLog() {
  try {
    localStorage.setItem(DEV_LOG_STORAGE_KEY, JSON.stringify(state.devLog));
  } catch {
    // Ignore storage unavailability
  }
}

function logOrderMovement(stageLabel, detailText) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  state.devLog.unshift({
    time: timeStr,
    stage: stageLabel,
    detail: detailText,
  });
  if (state.devLog.length > 30) {
    state.devLog.length = 30;
  }
  saveDevLog();
  renderDevOrderLog();
}

function buildDeveloperUpdateMessage() {
  const customerName = document.getElementById('enquiryCustomerName')?.value.trim() || 'Not entered yet';
  const customerCity = document.getElementById('enquiryCity')?.value.trim() || 'Not entered yet';
  const stageMap = {
    1: 'Stop 1 · Your Hive',
    2: 'Stop 2 · Wildflower Meadow',
    3: 'Stop 3 · Blossom Garden Gate',
    4: 'Stop 4 · Your Home Doorstep',
  };

  const lines = [
    `*Hive to Home — Live Order Movement Alert*`,
    `Owner WhatsApp: ${BUSINESS_CONFIG.ownerDisplayNumber}`,
    `Current Stage: ${stageMap[state.checkoutStep] || 'Main Website'}`,
    `Customer: ${customerName} (${customerCity})`,
    '',
    '*Jars Selected:*',
  ];

  if (state.basket.length === 0) {
    lines.push('• Empty Hive (0 jars)');
  } else {
    state.basket.forEach((entry) => {
      const p = PRODUCTS.find((item) => item.id === entry.id);
      if (p) lines.push(`• ${p.displayName} (${p.weight}) × ${entry.qty} — ₹${p.price * entry.qty}`);
    });
  }

  lines.push('');
  lines.push(`*Total: ${getTotalJars()} jars · ₹${getTotalAmount()}*`);
  lines.push('');
  lines.push('*Recent Movement Trail:*');
  state.devLog.slice(0, 5).forEach((ev) => {
    lines.push(`[${ev.time}] ${ev.stage}: ${ev.detail}`);
  });

  return lines.join('\n');
}

function renderDevOrderLog() {
  const feed = document.getElementById('devOrderEventsFeed');
  const badge = document.getElementById('devLogBadgeCount');
  const stageBadge = document.getElementById('devCurrentStageBadge');

  if (badge) {
    badge.textContent = String(state.devLog.length);
  }
  if (stageBadge) {
    const names = { 1: 'Stop 1 · Your Hive', 2: 'Stop 2 · Meadow', 3: 'Stop 3 · Gate', 4: 'Stop 4 · Home' };
    stageBadge.textContent = `${names[state.checkoutStep] || 'Browsing'} (${getTotalJars()} jars · ₹${getTotalAmount()})`;
  }
  if (!feed) return;

  if (state.devLog.length === 0) {
    feed.innerHTML = `<div class="dev-event-item"><div class="dev-event-item__detail">No order movement recorded yet. Add a jar or roam the garden steps to watch live updates appear here.</div></div>`;
    return;
  }

  const esc = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  feed.innerHTML = state.devLog
    .map(
      (ev) => `
        <div class="dev-event-item">
          <div class="dev-event-item__top">
            <span>${esc(ev.stage)}</span>
            <span>${esc(ev.time)}</span>
          </div>
          <div class="dev-event-item__detail">${esc(ev.detail)}</div>
        </div>
      `
    )
    .join('');
}

function initDeveloperTracker() {
  const modal = document.getElementById('devTrackerModal');
  const backdrop = document.getElementById('devModalBackdrop');
  const closeBtn = document.getElementById('devModalCloseBtn');
  const openGardenBtn = document.getElementById('gardenDevTrackerBtn');
  const openStepBtn = document.getElementById('openDevTrackerFromStepBtn');
  const openFooterBtn = document.getElementById('footerDevTrackerBtn');
  const sendDevBtn = document.getElementById('devWhatsappSendBtn');
  const notifyStepBtn = document.getElementById('devNotifyStepBtn');
  const clearBtn = document.getElementById('devClearLogBtn');

  if (!modal) return;

  const setOpen = (open) => {
    modal.hidden = !open;
    if (open) {
      renderDevOrderLog();
      closeBtn?.focus();
    }
  };

  const sendToDeveloperWhatsApp = () => {
    const msg = buildDeveloperUpdateMessage();
    const url = `https://wa.me/${BUSINESS_CONFIG.developerWhatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    logOrderMovement(
      'Developer Notified',
      `Sent movement update to Developer (${BUSINESS_CONFIG.developerDisplayNumber})`
    );
    showToast(`Opening Developer WhatsApp (${BUSINESS_CONFIG.developerDisplayNumber}) with live order log`);
  };

  openGardenBtn?.addEventListener('click', () => setOpen(true));
  openStepBtn?.addEventListener('click', () => setOpen(true));
  openFooterBtn?.addEventListener('click', () => setOpen(true));
  backdrop?.addEventListener('click', () => setOpen(false));
  closeBtn?.addEventListener('click', () => setOpen(false));

  sendDevBtn?.addEventListener('click', sendToDeveloperWhatsApp);
  notifyStepBtn?.addEventListener('click', sendToDeveloperWhatsApp);

  clearBtn?.addEventListener('click', () => {
    state.devLog = [];
    saveDevLog();
    renderDevOrderLog();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) setOpen(false);
  });

  renderDevOrderLog();
}

/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */

let toastTimer = null;

function showToast(message) {
  let toast = document.getElementById('appToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'appToast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3000);
}

/* ==========================================================================
   GSAP & SCROLLTRIGGER PROGRESSIVE ENHANCEMENTS
   ========================================================================== */

function initScrollAnimations() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.hero__content > *', {
    y: 26,
    opacity: 0,
    duration: 0.85,
    stagger: 0.09,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  });

  gsap.from('.hero__jar-pedestal', {
    y: 34,
    scale: 0.94,
    opacity: 0,
    duration: 1.0,
    delay: 0.15,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  });

  document.querySelectorAll('.reveal-up').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 86%',
        once: true,
      },
      y: 28,
      opacity: 0,
      duration: 0.78,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    });
  });

  gsap.from('.hex-cell', {
    scrollTrigger: {
      trigger: '#honeycombStage',
      start: 'top 82%',
      once: true,
    },
    scale: 0.88,
    opacity: 0,
    duration: 0.7,
    stagger: 0.12,
    ease: 'back.out(1.4)',
    clearProps: 'transform,opacity',
  });

  gsap.from('.product-card', {
    scrollTrigger: {
      trigger: '#productGrid',
      start: 'top 84%',
      once: true,
    },
    y: 32,
    opacity: 0,
    duration: 0.75,
    stagger: 0.12,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
  });

  gsap.from('.journey-stage', {
    scrollTrigger: {
      trigger: '#journeyTrack',
      start: 'top 84%',
      once: true,
    },
    y: 26,
    opacity: 0,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
  });
}
