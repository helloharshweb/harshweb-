(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrolly = document.getElementById('scrolly');
  const stage = document.getElementById('stage');
  const bgWallAct3 = document.getElementById('bgWallAct3');
  const bgFloor = document.getElementById('bgFloor');
  const groundShadow = document.getElementById('groundShadow');

  const poses = {
    p1: document.getElementById('pose1'),
    p2: document.getElementById('pose2'),
    p3: document.getElementById('pose3'),
    p4: document.getElementById('pose4'),
    p5: document.getElementById('pose5'),
    p6: document.getElementById('pose6'),
  };

  const heroWrap = document.getElementById('heroWrap');
  const heroLine1 = document.getElementById('heroLine1');
  const heroLine2 = document.getElementById('heroLine2');
  const heroWord3 = document.getElementById('heroWord3');
  const heroCursor = document.getElementById('heroCursor');
  const manifestoBlock = document.getElementById('manifestoBlock');
  const act3Callout = document.getElementById('act3Callout');

  const feedbackWrap = document.getElementById('feedbackWrap');
  const feedbackCard = document.getElementById('feedbackCard');
  const feedbackClose = document.getElementById('feedbackClose');
  const feedbackReopen = document.getElementById('feedbackReopen');
  const feedbackForm = document.getElementById('feedbackForm');
  const fbStatus = document.getElementById('fbStatus');

  const projectsModal = document.getElementById('projectsModal');
  const projectsClose = document.getElementById('projectsClose');
  const navProjects = document.getElementById('navProjects');
  const heroOpenProjects = document.getElementById('heroOpenProjects');
  const openProjectsFromModal = document.getElementById('openProjectsFromModal');

  const jumpBtns = [...document.querySelectorAll('[data-jump]')];
  const navLinks = [...document.querySelectorAll('.site-nav__link')];
  const trailLayer = document.getElementById('trailLayer');
  const astralSticker = document.getElementById('astralSticker');
  const nosubSticker = document.getElementById('nosubSticker');
  const warningTape = document.getElementById('warningTape');

  const WORD3_FULL = '& AI';

  /* ── Math Helpers ────────────────────────────────────────────────────── */
  const clamp = (v, lo = 0, hi = 1) => v < lo ? lo : v > hi ? hi : v;
  const invLerp = (a, b, v) => clamp((v - a) / (b - a));
  const smooth = (a, b, v) => {
    const t = invLerp(a, b, v);
    return t * t * (3 - 2 * t);
  };
  const band = (inA, inB, outA, outB, v) => smooth(inA, inB, v) * (1 - smooth(outA, outB, v));

  /* ── Glitch Pulse Trigger ────────────────────────────────────────────── */
  let glitchTimer = 0;
  function triggerGlitch() {
    if (reducedMotion) return;
    stage.classList.remove('is-glitching');
    void stage.offsetWidth;
    stage.classList.add('is-glitching');
    clearTimeout(glitchTimer);
    glitchTimer = setTimeout(() => stage.classList.remove('is-glitching'), 310);
  }

  warningTape.addEventListener('click', triggerGlitch);
  warningTape.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerGlitch(); }
  });
  nosubSticker.addEventListener('click', () => {
    triggerGlitch();
    const r = nosubSticker.getBoundingClientRect();
    spawnSticker(r.left - 44, r.top - 52, true);
  });
  poses.p1.addEventListener('click', triggerGlitch);

  /* ── Projects Showcase Modal (All 9 projects) ───── */
  function openProjects() {
    projectsModal.classList.add('is-open');
    projectsModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    navProjects.classList.add('is-active');
  }
  function closeProjects() {
    projectsModal.classList.remove('is-open');
    projectsModal.setAttribute('aria-hidden', 'true');
    if (typeof showProjectList === 'function') showProjectList();
    document.body.classList.remove('modal-open');
    navProjects.classList.remove('is-active');
  }

  navProjects.addEventListener('click', openProjects);
  heroOpenProjects.addEventListener('click', openProjects);
  openProjectsFromModal.addEventListener('click', openProjects);
  projectsClose.addEventListener('click', closeProjects);
  projectsModal.addEventListener('click', e => {
    if (e.target === projectsModal) closeProjects();
  });

  /* In-page project detail view (replaces external links) */
  const projectDetail = document.getElementById('projectDetail');
  const projectsGrid = document.getElementById('projectsGrid');
  const projectsFoot = document.querySelector('.projects-foot');
  const projectsBody = document.querySelector('.projects-body');
  function showProject(slug) {
    projectDetail.querySelectorAll('.pdetail__item').forEach(a => { a.hidden = a.id !== 'pd-' + slug; });
    projectDetail.hidden = false;
    projectsGrid.hidden = true;
    if (projectsFoot) projectsFoot.hidden = true;
    projectsBody.scrollTop = 0;
  }
  function showProjectList() {
    projectDetail.hidden = true;
    projectsGrid.hidden = false;
    if (projectsFoot) projectsFoot.hidden = false;
    projectsBody.scrollTop = 0;
  }
  document.querySelectorAll('.pcard').forEach(card => {
    card.addEventListener('click', () => showProject(card.dataset.project));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showProject(card.dataset.project); }
    });
  });
  document.getElementById('projectDetailBack').addEventListener('click', showProjectList);

  const filterBtns = [...document.querySelectorAll('.filter-btn')];
  const pcards = [...document.querySelectorAll('.pcard')];
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      pcards.forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.cat !== f));
    });
  });

  /* ── 5 Custom Harsh Die-Cut Promo Stickers (Exact Glitch Pulse Shapes in Harsh Colors!) ── */
  const STICKER_TEMPLATES = [
    // 1. Electric Neon Blue Oval: AVAILABLE ★ NOW
    {
      w: 184,
      baseRot: -4,
      svg: `<svg viewBox="0 0 228 124" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="114" cy="62" rx="111" ry="59" fill="#1860dc" stroke="#b8ecff" stroke-width="2.4"/>
        <ellipse cx="114" cy="62" rx="104" ry="52" fill="none" stroke="rgba(240,229,196,0.72)" stroke-width="1.6"/>
        <text x="26" y="57" fill="#f6f4ef" font-family="'Helvetica Neue', Arial, sans-serif" font-weight="800" font-size="25" letter-spacing="0.8">OPEN</text>
        <g transform="translate(148, 42)">
          <polygon points="0,-24 4.5,-6 21,-13 7,0 21,13 4.5,6 0,24 -4.5,6 -21,13 -7,0 -21,-13 -4.5,-6" fill="#f0e5c4"/>
        </g>
        <text x="114" y="88" text-anchor="middle" fill="#f0e5c4" font-family="'Helvetica Neue', Arial, sans-serif" font-weight="800" font-size="24" letter-spacing="1.4">FOR WORK</text>
      </svg>`
    },
    // 2. Warm Harsh Cream Circle: 10+ PROJECTS / SHIPPED / LIVE [2026]
    {
      w: 162,
      baseRot: 6,
      svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="100" r="96" fill="#f0e5c4" stroke="#f6f4ef" stroke-width="2.2"/>
        <circle cx="100" cy="100" r="90" fill="none" stroke="#050505" stroke-width="2"/>
        <g transform="translate(100, 39) rotate(4)">
          <polygon points="0,-16 16,12 -16,12" fill="#2f8bff" stroke="#0b2459" stroke-width="1.3"/>
          <rect x="-1.8" y="-7" width="3.6" height="10" rx="1" fill="#f6f4ef"/>
          <circle cx="0" cy="7.5" r="2" fill="#f6f4ef"/>
        </g>
        <g transform="rotate(6 100 100)" fill="#050505" font-family="'Helvetica Neue', Arial, sans-serif" font-weight="900">
          <text x="98" y="85" text-anchor="middle" font-size="22" letter-spacing="0.4">PROJECTS</text>
          <text x="88" y="113" text-anchor="middle" font-size="22" letter-spacing="0.4">SHIPPED</text>
          <text x="64" y="140" text-anchor="middle" font-size="21" letter-spacing="0.3">&amp; LIVE</text>
        </g>
        <g transform="translate(132, 134) rotate(-5)">
          <rect x="-34" y="-17" width="68" height="33" rx="2.5" fill="#1860dc"/>
          <text x="0" y="9" text-anchor="middle" fill="#f0e5c4" font-family="Impact, 'Arial Black', sans-serif" font-weight="900" font-size="26" letter-spacing="0.4">10+</text>
        </g>
      </svg>`
    },
    // 3. Obsidian-Cyan Tilted Square Stamp: REAL / CODE
    {
      w: 148,
      baseRot: 14,
      svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="168" height="168" rx="4" fill="#081226" stroke="#5cc8ff" stroke-width="4.5"/>
        <rect x="13" y="13" width="154" height="154" rx="2" fill="none" stroke="rgba(240,229,196,0.45)" stroke-width="1.5"/>
        <text x="92" y="88" text-anchor="middle" fill="#5cc8ff" transform="skewX(-9) translate(8,0)"
              font-family="Impact, 'Arial Narrow', sans-serif" font-weight="900" font-size="76"
              textLength="140" lengthAdjust="spacingAndGlyphs">FAST</text>
        <text x="92" y="152" text-anchor="middle" fill="#f0e5c4" transform="skewX(-9) translate(16,0)"
              font-family="Impact, 'Arial Narrow', sans-serif" font-weight="900" font-size="56"
              textLength="140" lengthAdjust="spacingAndGlyphs">SHIPPING</text>
      </svg>`
    },
    // 4. Ink-White & Neon Blue Circle: NEXT.JS / & AI
    {
      w: 158,
      baseRot: -8,
      svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="100" r="96" fill="#f6f4ef" stroke="#b8ecff" stroke-width="3"/>
        <circle cx="100" cy="100" r="89" fill="none" stroke="#1860dc" stroke-width="4.5"/>
        <text x="102" y="96" text-anchor="middle" fill="#0b1f4a" transform="skewX(-7) translate(8,0)"
              font-family="Impact, 'Arial Narrow', sans-serif" font-weight="900" font-size="72"
              textLength="138" lengthAdjust="spacingAndGlyphs">IDEA→</text>
        <text x="102" y="154" text-anchor="middle" fill="#1860dc" transform="skewX(-7) translate(14,0)"
              font-family="Impact, 'Arial Narrow', sans-serif" font-weight="900" font-size="58"
              textLength="142" lengthAdjust="spacingAndGlyphs">LAUNCH</text>
      </svg>`
    },
    // 5. Soft Ice-Blue Circle: WEB · APPS / & AI
    {
      w: 154,
      baseRot: -11,
      svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="100" r="96" fill="#b8ecff" stroke="#f6f4ef" stroke-width="4"/>
        <circle cx="100" cy="100" r="88" fill="none" stroke="#1450bd" stroke-width="2.4" opacity="0.55"/>
        <g transform="rotate(-10 100 100)">
          <text x="106" y="92" text-anchor="middle" fill="#050b18" transform="skewX(-8) translate(6,0)"
                font-family="Impact, 'Arial Black', sans-serif" font-weight="900" font-size="56"
                textLength="128" lengthAdjust="spacingAndGlyphs">REACT</text>
          <text x="114" y="150" text-anchor="middle" fill="#1450bd" transform="skewX(-8) translate(10,0)"
                font-family="Impact, 'Arial Black', sans-serif" font-weight="900" font-size="66"
                textLength="122" lengthAdjust="spacingAndGlyphs">+ AI</text>
        </g>
      </svg>`
    }
  ];

  let stickerIdx = 0;
  let lastTrailX = -999;
  let lastTrailY = -999;
  const activeStickers = [];
  const MAX_TRAIL = 8;

  function spawnSticker(x, y, force = false) {
    if (reducedMotion && !force) return;
    if (projectsModal.classList.contains('is-open')) return;
    const ae = document.activeElement;
    if (!force && ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA')) return;
    if (!force && feedbackWrap.classList.contains('is-live') && !feedbackCard.classList.contains('is-hidden')) {
      const r = feedbackCard.getBoundingClientRect();
      if (x > r.left + 12 && x < r.right - 12 && y > r.top + 12 && y < r.bottom - 12) return;
    }

    const tpl = STICKER_TEMPLATES[stickerIdx % STICKER_TEMPLATES.length];
    stickerIdx++;

    const scaleBase = window.innerWidth < 720 ? 0.62 : clamp(window.innerWidth / 1280, 0.78, 1.1);
    const size = Math.round((tpl.w * scaleBase) / 5);
    const rot = tpl.baseRot + (Math.random() - 0.5) * 18;
    const jx = (Math.random() - 0.5) * 8;
    const jy = (Math.random() - 0.5) * 8;

    const el = document.createElement('div');
    el.className = 'trail-sticker';
    el.style.width = size + 'px';
    el.style.left = (x + jx - size / 2) + 'px';
    el.style.top = (y + jy - size / 2) + 'px';
    el.style.opacity = '0';
    el.style.transform = `scale(0.28) rotate(${rot - 14}deg)`;
    el.innerHTML = tpl.svg;
    trailLayer.appendChild(el);

    const record = { el, dead: false };
    activeStickers.push(record);

    requestAnimationFrame(() => {
      el.style.transition = 'transform 260ms cubic-bezier(0.2, 1.55, 0.38, 1), opacity 140ms ease-out';
      el.style.opacity = '1';
      el.style.transform = `scale(1) rotate(${rot}deg)`;
    });

    const removeSticker = (rec) => {
      if (rec.dead) return;
      rec.dead = true;
      rec.el.style.transition = 'transform 460ms cubic-bezier(0.4, 0, 0.2, 1), opacity 420ms ease-in';
      rec.el.style.opacity = '0';
      rec.el.style.transform = `scale(0.84) rotate(${rot + 8}deg)`;
      setTimeout(() => rec.el.remove(), 480);
    };

    while (activeStickers.length > MAX_TRAIL) removeSticker(activeStickers.shift());

    setTimeout(() => {
      const idx = activeStickers.indexOf(record);
      if (idx >= 0) activeStickers.splice(idx, 1);
      removeSticker(record);
    }, 1550);
  }

  let pointerNX = 0, pointerNY = 0;

  window.addEventListener('pointermove', e => {
    pointerNX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    pointerNY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    if (astralDragging) return;
    if (lastTrailX < -500) { lastTrailX = e.clientX; lastTrailY = e.clientY; return; }
    const dist = Math.hypot(e.clientX - lastTrailX, e.clientY - lastTrailY);
    const threshold = window.innerWidth < 720 ? 64 : 98;
    if (dist >= threshold) {
      lastTrailX = e.clientX;
      lastTrailY = e.clientY;
      spawnSticker(e.clientX, e.clientY);
    }
  }, { passive: true });

  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('button, a, input, textarea, .feedback-card, .sticker-astral, .projects-modal')) return;
    spawnSticker(e.clientX, e.clientY, true);
  });

  /* ── Draggable Floating Astral Sticker ───────────────────────────────── */
  let astralDragging = false;
  let astralOX = 0, astralOY = 0, astralDX = 0, astralDY = 0;

  astralSticker.addEventListener('pointerdown', e => {
    e.stopPropagation();
    astralDragging = true;
    astralOX = e.clientX - astralDX;
    astralOY = e.clientY - astralDY;
    astralSticker.setPointerCapture(e.pointerId);
    astralSticker.style.animation = 'none';
  });
  astralSticker.addEventListener('pointermove', e => {
    if (!astralDragging) return;
    astralDX = clamp(e.clientX - astralOX, -80, window.innerWidth - 160);
    astralDY = clamp(e.clientY - astralOY, -140, window.innerHeight - 180);
    astralSticker.style.transform = `translate3d(${astralDX}px, ${astralDY}px, 0) scale(1.06) rotate(4deg)`;
  });
  const endAstralDrag = () => {
    if (!astralDragging) return;
    astralDragging = false;
    astralSticker.style.transform = `translate3d(${astralDX}px, ${astralDY}px, 0)`;
  };
  astralSticker.addEventListener('pointerup', endAstralDrag);
  astralSticker.addEventListener('pointercancel', endAstralDrag);

  /* ── Contact Modal Controls & Service Chips ──────────────────────────── */
  let modalDismissed = false;
  function openFeedbackModal() {
    modalDismissed = false;
    feedbackCard.classList.remove('is-hidden');
    feedbackReopen.classList.remove('is-visible');
  }
  function closeFeedbackModal() {
    modalDismissed = true;
    feedbackCard.classList.add('is-hidden');
    feedbackReopen.classList.add('is-visible');
  }
  feedbackClose.addEventListener('click', closeFeedbackModal);
  feedbackReopen.addEventListener('click', openFeedbackModal);

  const chips = [...document.querySelectorAll('.service-chip')];
  chips.forEach(c => c.addEventListener('click', () => c.classList.toggle('is-on')));

  function jumpToProgress(p) {
    closeProjects();
    const maxScroll = Math.max(1, scrolly.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: Math.round(maxScroll * clamp(p)),
      behavior: reducedMotion ? 'auto' : 'smooth'
    });
  }

  jumpBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.openContact) openFeedbackModal();
      jumpToProgress(parseFloat(btn.dataset.jump || '0'));
    });
  });

  window.addEventListener('keydown', e => {
    const tag = (document.activeElement?.tagName || '').toUpperCase();
    if (e.key === 'Escape') {
      if (projectsModal.classList.contains('is-open')) { if (!projectDetail.hidden) { showProjectList(); return; } closeProjects(); return; }
      if (curP > 0.85 && !modalDismissed) { closeFeedbackModal(); return; }
    }
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === '1') jumpToProgress(0);
    else if (e.key === '2') jumpToProgress(0.37);
    else if (e.key === '3') jumpToProgress(0.74);
    else if (e.key === '4') { openFeedbackModal(); jumpToProgress(1); }
    else if (e.key.toLowerCase() === 'p') openProjects();
  });

  /* ── Contact Form Submission (Local draft + direct mailto support) ───── */
  const STORAGE_KEY = 'harsh-dev-inquiries-v1';
  const MAIL_TO = 'hello.harshweb@gmail.com';
  // PASTE YOUR FORMSPREE URL HERE, e.g. 'https://formspree.io/f/abcdwxyz'
  // (formspree.io -> sign up with hello.harshweb@gmail.com -> New Form -> copy endpoint)
  const FORM_ENDPOINT = '';
  feedbackForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('fbName').value.trim();
    const email = document.getElementById('fbEmail').value.trim();
    const message = document.getElementById('fbMessage').value.trim();
    const services = chips.filter(c => c.classList.contains('is-on')).map(c => c.dataset.service);

    fbStatus.classList.remove('is-error');
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      fbStatus.textContent = '> ERR: ENTER YOUR NAME & VALID EMAIL.';
      fbStatus.classList.add('is-visible', 'is-error');
      triggerGlitch();
      return;
    }

    const submitBtn = document.getElementById('fbSubmit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'TRANSMITTING...';
    fbStatus.textContent = '> ROUTING TO HELLO.HARSHWEB@GMAIL.COM...';
    fbStatus.classList.add('is-visible');
    triggerGlitch();

    const resetBtn = () => { submitBtn.disabled = false; submitBtn.textContent = 'LAUNCH TRANSMISSION'; };
    const fail = (msg) => {
      fbStatus.textContent = msg;
      fbStatus.classList.add('is-visible', 'is-error');
      triggerGlitch();
      resetBtn();
    };
    const succeed = (msg, label) => {
      fbStatus.classList.remove('is-error');
      fbStatus.textContent = msg;
      submitBtn.textContent = label;
      feedbackForm.reset();
      setTimeout(resetBtn, 3000); // stays disabled meanwhile -> no duplicate sends
    };

    // Local backup copy (never blocks sending)
    try {
      const prev = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      prev.push({ name, email, services, message, ts: new Date().toISOString() });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prev.slice(-20)));
    } catch (_) {}

    if (FORM_ENDPOINT) {
      // Real delivery: Formspree emails the submission to the inbox you registered.
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name, email, message,
          services: services.join(', ') || 'Not specified',
          _replyto: email,
          _subject: `New project inquiry from ${name}`
        })
      }).then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        succeed(`> SENT // THANKS ${name.toUpperCase()} — HARSH WILL REPLY TO ${email.toUpperCase()}.`, 'SENT ✓');
      }).catch(() => {
        fail('> ERR: COULD NOT SEND. CHECK CONNECTION OR EMAIL HELLO.HARSHWEB@GMAIL.COM DIRECTLY.');
      });
    } else {
      // Fallback until FORM_ENDPOINT is set: open a pre-filled email draft to Harsh.
      const body = `Name: ${name}\nEmail: ${email}\nServices: ${services.join(', ') || 'Not specified'}\n\n${message}`;
      window.location.href = 'mailto:' + MAIL_TO +
        '?subject=' + encodeURIComponent('New project inquiry from ' + name) +
        '&body=' + encodeURIComponent(body);
      succeed('> EMAIL DRAFT OPENED — PRESS SEND IN YOUR EMAIL APP TO FINISH.', 'DRAFT OPENED ✓');
    }
  });

  /* ── Scroll-Driven 4-Act Animation Loop ──────────────────────────────── */
  let curP = 0;
  let lastAct = 1;
  let parX = 0, parY = 0;

  function getTargetP() {
    const maxScroll = Math.max(1, scrolly.offsetHeight - window.innerHeight);
    return clamp(window.scrollY / maxScroll);
  }

  function render(now) {
    const tSec = now * 0.001;
    const targetP = getTargetP();
    const vel = Math.abs(targetP - curP);
    curP = reducedMotion ? targetP : curP + (targetP - curP) * 0.18;
    if (Math.abs(targetP - curP) < 0.0002) curP = targetP;

    const p = curP;
    const vh = window.innerHeight;
    const vw = window.innerWidth;

    const pFactor = reducedMotion ? 0 : 1;
    parX += (pointerNX * 10 * pFactor - parX) * 0.08;
    parY += (pointerNY * 7 * pFactor - parY) * 0.08;

    const act = p < 0.21 ? 1 : p < 0.63 ? 2 : p < 0.85 ? 3 : 4;
    if (act !== lastAct && vel > 0.003) triggerGlitch();
    lastAct = act;

    if (!projectsModal.classList.contains('is-open')) {
      navLinks.forEach((lnk, i) => {
        const on =
          (i === 1 && p >= 0.21 && p < 0.63) ||
          (i === 2 && p >= 0.63 && p < 0.86) ||
          (i === 3 && p >= 0.86);
        lnk.classList.toggle('is-active', on);
      });
    }

    // 1. Background cyclorama & lit neon studio floor reveal (Acts 3 & 4)
    bgWallAct3.style.opacity = smooth(0.57, 0.72, p).toFixed(3);
    const floorAmt = smooth(0.61, 0.73, p);
    bgFloor.style.opacity = floorAmt.toFixed(3);
    bgFloor.style.transform = `translate3d(0, ${((1 - floorAmt) * 20).toFixed(2)}%, 0)`;

    // 2. Act 1 Hero Headline
    const hOut = smooth(0.175, 0.245, p);
    const hOp = 1 - hOut;
    heroWrap.style.opacity = hOp.toFixed(3);
    heroWrap.style.pointerEvents = hOp > 0.2 ? 'auto' : 'none';
    heroWrap.style.transform = `translate3d(0, ${(-hOut * 34).toFixed(1)}px, 0)`;

    const eraseT = invLerp(0.11, 0.17, p);
    const charsLeft = Math.round(WORD3_FULL.length * (1 - eraseT));
    const shownWord = WORD3_FULL.slice(0, charsLeft);
    if (heroWord3.textContent !== shownWord) heroWord3.textContent = shownWord;
    heroLine1.style.opacity = (1 - smooth(0.195, 0.245, p)).toFixed(3);
    heroLine2.style.opacity = (1 - smooth(0.18, 0.23, p)).toFixed(3);

    // 3. Act 2 Scrolling Harsh Portfolio Manifesto
    const mVis = band(0.21, 0.25, 0.63, 0.675, p);
    manifestoBlock.style.opacity = mVis.toFixed(3);
    const mProg = invLerp(0.21, 0.67, p);
    const mHeight = manifestoBlock.offsetHeight || 2200;
    const mStartY = vh * 0.96;
    const mEndY = -mHeight - vh * 0.06;
    manifestoBlock.style.transform = `translate3d(0, ${(mStartY + (mEndY - mStartY) * mProg).toFixed(1)}px, 0)`;

    // 4. Act 3 About Harsh side callout
    const a3Op = band(0.645, 0.69, 0.785, 0.835, p);
    const a3Y = (1 - smooth(0.645, 0.70, p)) * 22 - smooth(0.785, 0.835, p) * 20;
    act3Callout.style.opacity = a3Op.toFixed(3);
    act3Callout.style.transform = `translate3d(0, ${a3Y.toFixed(1)}px, 0)`;

    // 5. Character 6-Pose Choreography (Neon-Blue Relit Cyan-Masked Rig!)
    const idleBob = reducedMotion ? 0 : Math.sin(tSec * 2.1) * 4.5;
    const typeBob = reducedMotion ? 0 : Math.sin(tSec * 14.5) * 1.6;

    const op1 = 1 - smooth(0.16, 0.23, p);
    const sc1 = 1 + smooth(0.14, 0.23, p) * 0.035;
    poses.p1.style.opacity = op1.toFixed(3);
    poses.p1.style.pointerEvents = op1 > 0.35 ? 'auto' : 'none';
    poses.p1.style.transform = `translate3d(${(parX * 0.85).toFixed(1)}px, ${(idleBob + parY * 0.6).toFixed(1)}px, 0) scale(${sc1.toFixed(4)})`;

    const op2 = band(0.175, 0.235, 0.295, 0.34, p);
    const p2Shift = (1 - smooth(0.175, 0.25, p)) * 28;
    poses.p2.style.opacity = op2.toFixed(3);
    poses.p2.style.transform = `translate3d(${(parX * 0.8 + p2Shift).toFixed(1)}px, ${(idleBob * 0.7 + parY * 0.5).toFixed(1)}px, 0)`;

    const op3 = band(0.295, 0.335, 0.595, 0.65, p);
    const p3Scale = 1 - smooth(0.585, 0.65, p) * 0.12;
    poses.p3.style.opacity = op3.toFixed(3);
    // Typing pose is held perfectly still (no bob / typing jitter / mouse parallax) to avoid shaking
    poses.p3.style.transform = `translate3d(0, 0, 0) scale(${p3Scale.toFixed(4)})`;

    const op4 = band(0.605, 0.655, 0.695, 0.735, p);
    const p4Scale = 1.12 - smooth(0.605, 0.67, p) * 0.12;
    poses.p4.style.opacity = op4.toFixed(3);
    poses.p4.style.transform = `translate3d(${(parX * 0.65).toFixed(1)}px, ${(idleBob * 0.35).toFixed(1)}px, 0) scale(${p4Scale.toFixed(4)})`;

    const op5 = band(0.695, 0.735, 0.765, 0.80, p);
    const jumpT = invLerp(0.70, 0.795, p);
    const jumpArc = Math.sin(jumpT * Math.PI) * -46;
    const jumpRot = Math.sin(jumpT * Math.PI) * -2.8;
    poses.p5.style.opacity = op5.toFixed(3);
    poses.p5.style.transform = `translate3d(${(parX * 0.55).toFixed(1)}px, ${jumpArc.toFixed(1)}px, 0) rotate(${jumpRot.toFixed(2)}deg)`;

    const op6 = band(0.765, 0.795, 0.86, 0.90, p);
    const rideT = invLerp(0.785, 0.895, p);
    const rideEase = rideT * rideT * (2.2 - 1.2 * rideT);
    const rideX = rideEase * (vw * 0.78);
    const rideLean = rideEase * 7.5;
    poses.p6.style.opacity = op6.toFixed(3);
    poses.p6.style.transform = `translate3d(${(rideX + parX * 0.4).toFixed(1)}px, ${(rideEase * 8).toFixed(1)}px, 0) rotate(${rideLean.toFixed(2)}deg)`;

    // Dynamic Studio Ground Shadow
    const shadowBaseOp = band(0.61, 0.665, 0.855, 0.89, p);
    const shadowJumpDim = 1 - Math.sin(jumpT * Math.PI) * op5 * 0.38;
    const shadowScaleX = 0.82 * op4 + (1.12 - Math.sin(jumpT * Math.PI) * 0.25) * op5 + 1.08 * op6 + 0.01;
    const shadowOffsetX = (vw < 720 ? 0 : vw * 0.14) + rideX * (op6 > 0.05 ? 1 : 0);
    groundShadow.style.opacity = (shadowBaseOp * shadowJumpDim).toFixed(3);
    groundShadow.style.transform = `translate3d(calc(-50% + ${shadowOffsetX.toFixed(1)}px), 0, 0) scaleX(${clamp(shadowScaleX, 0.65, 1.35).toFixed(3)})`;

    // 6. Act 4 Contact Terminal Pop-Up
    const fbIn = smooth(0.835, 0.925, p);
    const fbLive = fbIn > 0.6;
    feedbackWrap.style.opacity = clamp(fbIn * 1.25).toFixed(3);
    feedbackWrap.classList.toggle('is-live', fbLive);
    feedbackWrap.setAttribute('aria-hidden', fbLive ? 'false' : 'true');

    const fbY = (1 - fbIn) * (vh * 0.56);
    const fbRot = (1 - smooth(0.86, 0.955, p)) * 3.2;
    const fbScale = 0.92 + fbIn * 0.08;
    feedbackCard.style.transform = `translate3d(0, ${fbY.toFixed(1)}px, 0) rotate(${fbRot.toFixed(2)}deg) scale(${fbScale.toFixed(4)})`;

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
})();
