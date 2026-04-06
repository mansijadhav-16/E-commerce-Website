/* ============================================================
   PRINTORA — Customize Page JS
   Live Product Mockup · Color Sync · Design Upload · Backend
   ============================================================ */
(function () {
  'use strict';

  /* ── Global State ── */
  const state = {
    currentStep: 1,
    product: null,
    color: 'White',
    colorHex: '#ffffff',
    view: 'front',
    designs: { front: null, back: null },
  };
  const TOTAL_STEPS = 5;

  const form = document.getElementById('custForm');
  const progressFill = document.getElementById('custProgress');
  const progressLbl = document.getElementById('custProgressLabel');
  const btnBack = document.getElementById('btnBack');
  const btnNext = document.getElementById('btnNext');
  const btnSubmit = document.getElementById('btnSubmit');

  window.addEventListener('scroll', () => {
    document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ════════ COLOR MAP ════════ */
  const COLOR_MAP = {
    'White': '#ffffff', 'Black': '#1a1a1a', 'Red': '#e60000',
    'Navy Blue': '#1e3a8a', 'Green': '#15803d', 'Yellow': '#f59e0b',
    'Purple': '#7c3aed', 'Orange': '#ea580c', 'Grey': '#64748b', 'Custom': '#aabbcc'
  };

  /* ════════ PRODUCT SVG PATHS ════════
     viewBox="0 0 300 360"
     .shirt-body  → fill changes with color
     .shirt-dark  → slightly darker accent (collar, waistband)
  ═══════════════════════════════════ */
  const PRODUCTS = {
    'Cotton T-Shirt': {
      designArea: { front: { x: 97, y: 148, w: 106, h: 110 }, back: { x: 92, y: 128, w: 116, h: 130 } },
      front: `<path d="M77,67 Q150,100 223,67 L270,93 L246,148 L224,137 L224,330 Q224,336 218,336 L82,336 Q76,336 76,330 L76,137 L54,148 L30,93 Z" fill="rgba(0,0,0,0.06)" transform="translate(4,5)"/>
<path class="shirt-body" d="M77,67 Q150,100 223,67 L270,93 L246,148 L224,137 L224,330 Q224,336 218,336 L82,336 Q76,336 76,330 L76,137 L54,148 L30,93 Z"/>
<path d="M77,67 Q150,100 223,67 Q188,89 150,91 Q112,89 77,67" fill="rgba(0,0,0,0.08)"/>
<line x1="54" y1="148" x2="76" y2="137" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>
<line x1="246" y1="148" x2="224" y2="137" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>`,
      back: `<path d="M77,67 Q150,55 223,67 L270,93 L246,148 L224,137 L224,330 Q224,336 218,336 L82,336 Q76,336 76,330 L76,137 L54,148 L30,93 Z" fill="rgba(0,0,0,0.06)" transform="translate(4,5)"/>
<path class="shirt-body" d="M77,67 Q150,55 223,67 L270,93 L246,148 L224,137 L224,330 Q224,336 218,336 L82,336 Q76,336 76,330 L76,137 L54,148 L30,93 Z"/>
<path d="M77,67 Q150,55 223,67 Q188,62 150,63 Q112,62 77,67" fill="rgba(0,0,0,0.05)"/>
<line x1="150" y1="63" x2="150" y2="336" stroke="rgba(0,0,0,0.04)" stroke-width="1"/>
<line x1="54" y1="148" x2="76" y2="137" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>
<line x1="246" y1="148" x2="224" y2="137" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>`
    },

    'Sports Jersey': {
      designArea: { front: { x: 97, y: 155, w: 106, h: 100 }, back: { x: 85, y: 128, w: 130, h: 130 } },
      front: `<path d="M77,67 L110,67 L150,110 L190,67 L223,67 L270,93 L246,148 L224,137 L224,330 Q224,336 218,336 L82,336 Q76,336 76,330 L76,137 L54,148 L30,93 Z" fill="rgba(0,0,0,0.06)" transform="translate(4,5)"/>
<path class="shirt-body" d="M77,67 L110,67 L150,110 L190,67 L223,67 L270,93 L246,148 L224,137 L224,330 Q224,336 218,336 L82,336 Q76,336 76,330 L76,137 L54,148 L30,93 Z"/>
<path d="M110,67 L150,110 L190,67 Q170,74 150,77 Q130,74 110,67" fill="rgba(0,0,0,0.09)"/>
<line x1="54" y1="148" x2="76" y2="137" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>
<line x1="246" y1="148" x2="224" y2="137" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>`,
      back: `<path d="M77,67 Q150,55 223,67 L270,93 L246,148 L224,137 L224,330 Q224,336 218,336 L82,336 Q76,336 76,330 L76,137 L54,148 L30,93 Z" fill="rgba(0,0,0,0.06)" transform="translate(4,5)"/>
<path class="shirt-body" d="M77,67 Q150,55 223,67 L270,93 L246,148 L224,137 L224,330 Q224,336 218,336 L82,336 Q76,336 76,330 L76,137 L54,148 L30,93 Z"/>
<path d="M77,67 Q150,55 223,67 Q188,62 150,63 Q112,62 77,67" fill="rgba(0,0,0,0.05)"/>
<line x1="150" y1="63" x2="150" y2="336" stroke="rgba(0,0,0,0.04)" stroke-width="1"/>
<line x1="54" y1="148" x2="76" y2="137" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>
<line x1="246" y1="148" x2="224" y2="137" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>`
    },

    'Polo T-Shirt': {
      designArea: { front: { x: 100, y: 168, w: 100, h: 100 }, back: { x: 92, y: 128, w: 116, h: 130 } },
      front: `<path d="M77,67 Q150,82 223,67 L270,93 L246,148 L224,137 L224,330 Q224,336 218,336 L82,336 Q76,336 76,330 L76,137 L54,148 L30,93 Z" fill="rgba(0,0,0,0.06)" transform="translate(4,5)"/>
<path class="shirt-body" d="M77,67 Q150,82 223,67 L270,93 L246,148 L224,137 L224,330 Q224,336 218,336 L82,336 Q76,336 76,330 L76,137 L54,148 L30,93 Z"/>
<path class="shirt-dark" d="M77,67 Q105,84 120,82 L132,68 L140,84 Q143,90 150,92 L140,68 Q118,62 100,62 Q86,62 77,67" opacity="0.22"/>
<path class="shirt-dark" d="M223,67 Q195,84 180,82 L168,68 L160,84 Q157,90 150,92 L160,68 Q182,62 200,62 Q214,62 223,67" opacity="0.22"/>
<line x1="150" y1="90" x2="150" y2="158" stroke="rgba(0,0,0,0.13)" stroke-width="2"/>
<circle cx="150" cy="105" r="2.5" fill="rgba(0,0,0,0.15)"/>
<circle cx="150" cy="120" r="2.5" fill="rgba(0,0,0,0.15)"/>
<circle cx="150" cy="135" r="2.5" fill="rgba(0,0,0,0.15)"/>
<line x1="54" y1="148" x2="76" y2="137" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>
<line x1="246" y1="148" x2="224" y2="137" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>`,
      back: `<path d="M77,67 Q150,55 223,67 L270,93 L246,148 L224,137 L224,330 Q224,336 218,336 L82,336 Q76,336 76,330 L76,137 L54,148 L30,93 Z" fill="rgba(0,0,0,0.06)" transform="translate(4,5)"/>
<path class="shirt-body" d="M77,67 Q150,55 223,67 L270,93 L246,148 L224,137 L224,330 Q224,336 218,336 L82,336 Q76,336 76,330 L76,137 L54,148 L30,93 Z"/>
<path d="M77,67 Q150,55 223,67 Q188,62 150,63 Q112,62 77,67" fill="rgba(0,0,0,0.05)"/>
<line x1="150" y1="63" x2="150" y2="336" stroke="rgba(0,0,0,0.04)" stroke-width="1"/>
<line x1="54" y1="148" x2="76" y2="137" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>
<line x1="246" y1="148" x2="224" y2="137" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>`
    },

    'Athletic Shorts': {
      designArea: { front: { x: 78, y: 115, w: 144, h: 100 }, back: { x: 78, y: 105, w: 144, h: 110 } },
      front: `<rect x="48" y="45" width="204" height="50" rx="4" fill="rgba(0,0,0,0.07)" transform="translate(4,5)"/>
<rect class="shirt-dark" x="48" y="45" width="204" height="50" rx="4"/>
<rect x="48" y="82" width="204" height="10" fill="rgba(0,0,0,0.1)" rx="2"/>
<path d="M118,60 Q150,70 182,60" stroke="rgba(0,0,0,0.2)" stroke-width="2" fill="none"/>
<circle cx="118" cy="60" r="4" fill="rgba(0,0,0,0.15)"/>
<circle cx="182" cy="60" r="4" fill="rgba(0,0,0,0.15)"/>
<path d="M48,95 L148,95 L65,340 Q63,347 57,347 L40,347 Q34,347 36,340 Z" fill="rgba(0,0,0,0.06)" transform="translate(4,5)"/>
<path class="shirt-body" d="M48,95 L148,95 L65,340 Q63,347 57,347 L40,347 Q34,347 36,340 Z"/>
<path d="M152,95 L252,95 L235,340 Q233,347 227,347 L210,347 Q204,347 202,340 Z" fill="rgba(0,0,0,0.06)" transform="translate(4,5)"/>
<path class="shirt-body" d="M152,95 L252,95 L235,340 Q233,347 227,347 L210,347 Q204,347 202,340 Z"/>
<path d="M148,95 Q150,118 152,95" stroke="rgba(0,0,0,0.1)" stroke-width="1.5" fill="none"/>`,
      back: `<rect x="48" y="45" width="204" height="50" rx="4" fill="rgba(0,0,0,0.07)" transform="translate(4,5)"/>
<rect class="shirt-dark" x="48" y="45" width="204" height="50" rx="4"/>
<rect x="48" y="82" width="204" height="10" fill="rgba(0,0,0,0.1)" rx="2"/>
<path d="M48,95 L148,95 L65,340 Q63,347 57,347 L40,347 Q34,347 36,340 Z" fill="rgba(0,0,0,0.06)" transform="translate(4,5)"/>
<path class="shirt-body" d="M48,95 L148,95 L65,340 Q63,347 57,347 L40,347 Q34,347 36,340 Z"/>
<path d="M152,95 L252,95 L235,340 Q233,347 227,347 L210,347 Q204,347 202,340 Z" fill="rgba(0,0,0,0.06)" transform="translate(4,5)"/>
<path class="shirt-body" d="M152,95 L252,95 L235,340 Q233,347 227,347 L210,347 Q204,347 202,340 Z"/>
<line x1="150" y1="95" x2="150" y2="347" stroke="rgba(0,0,0,0.04)" stroke-width="1"/>`
    },

    'Gym Sando': {
      designArea: { front: { x: 88, y: 125, w: 124, h: 125 }, back: { x: 88, y: 110, w: 124, h: 145 } },
      front: `<path d="M90,36 Q76,50 74,96 L88,96 L88,335 L212,335 L212,96 L226,96 Q224,50 210,36 Q185,50 150,56 Q115,50 90,36 Z" fill="rgba(0,0,0,0.06)" transform="translate(4,5)"/>
<path class="shirt-body" d="M90,36 Q76,50 74,96 L88,96 L88,335 L212,335 L212,96 L226,96 Q224,50 210,36 Q185,50 150,56 Q115,50 90,36 Z"/>
<path d="M90,36 Q115,50 150,56 Q185,50 210,36 Q185,52 150,58 Q115,52 90,36" fill="rgba(0,0,0,0.08)"/>
<path d="M74,96 Q62,50 90,36" fill="rgba(255,255,255,0.08)" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>
<path d="M226,96 Q238,50 210,36" fill="rgba(255,255,255,0.08)" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>
<line x1="88" y1="96" x2="88" y2="335" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>
<line x1="212" y1="96" x2="212" y2="335" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>`,
      back: `<path d="M90,36 Q76,50 74,96 L88,96 L88,335 L212,335 L212,96 L226,96 Q224,50 210,36 Q185,28 150,26 Q115,28 90,36 Z" fill="rgba(0,0,0,0.06)" transform="translate(4,5)"/>
<path class="shirt-body" d="M90,36 Q76,50 74,96 L88,96 L88,335 L212,335 L212,96 L226,96 Q224,50 210,36 Q185,28 150,26 Q115,28 90,36 Z"/>
<path d="M90,36 Q115,28 150,26 Q185,28 210,36 Q185,34 150,33 Q115,34 90,36" fill="rgba(0,0,0,0.05)"/>
<path d="M74,96 Q62,50 90,36" fill="rgba(255,255,255,0.08)" stroke="rgba(0,0,0,0.07)" stroke-width="1"/>
<path d="M226,96 Q238,50 210,36" fill="rgba(255,255,255,0.08)" stroke="rgba(0,0,0,0.07)" stroke-width="1"/>
<line x1="150" y1="30" x2="150" y2="335" stroke="rgba(0,0,0,0.04)" stroke-width="1"/>
<line x1="88" y1="96" x2="88" y2="335" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>
<line x1="212" y1="96" x2="212" y2="335" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>`
    },

    'Zipper Hoodie': {
      designArea: { front: { x: 90, y: 180, w: 116, h: 110 }, back: { x: 82, y: 130, w: 136, h: 145 } },
      front: `<path class="shirt-dark" d="M65,52 Q70,25 150,20 Q230,25 235,52 Q202,58 150,63 Q98,58 65,52 Z" opacity="0.6"/>
<path d="M65,52 Q98,58 150,63 Q202,58 235,52 Q218,68 200,74 L150,77 L100,74 Q82,68 65,52 Z" fill="rgba(0,0,0,0.08)"/>
<path d="M68,70 Q100,76 150,80 Q200,76 232,70 L278,97 L254,152 L230,140 L230,342 Q230,350 222,350 L78,350 Q70,350 70,342 L70,140 L46,152 L22,97 Z" fill="rgba(0,0,0,0.07)" transform="translate(4,5)"/>
<path class="shirt-body" d="M68,70 Q100,76 150,80 Q200,76 232,70 L278,97 L254,152 L230,140 L230,342 Q230,350 222,350 L78,350 Q70,350 70,342 L70,140 L46,152 L22,97 Z"/>
<line x1="150" y1="80" x2="150" y2="342" stroke="rgba(0,0,0,0.18)" stroke-width="2.5"/>
<rect x="144" y="80" width="12" height="9" rx="2" fill="rgba(0,0,0,0.25)"/>
<path d="M72,282 L72,342 L140,342" stroke="rgba(0,0,0,0.12)" stroke-width="2" fill="none"/>
<path d="M228,282 L228,342 L160,342" stroke="rgba(0,0,0,0.12)" stroke-width="2" fill="none"/>
<line x1="46" y1="152" x2="70" y2="140" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>
<line x1="254" y1="152" x2="230" y2="140" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>`,
      back: `<path class="shirt-dark" d="M65,52 Q70,25 150,20 Q230,25 235,52 Q202,58 150,63 Q98,58 65,52 Z" opacity="0.6"/>
<path d="M65,52 Q98,58 150,63 Q202,58 235,52 Q218,75 200,80 L150,84 L100,80 Q82,75 65,52 Z" fill="rgba(0,0,0,0.06)"/>
<path d="M68,70 Q100,76 150,80 Q200,76 232,70 L278,97 L254,152 L230,140 L230,342 Q230,350 222,350 L78,350 Q70,350 70,342 L70,140 L46,152 L22,97 Z" fill="rgba(0,0,0,0.07)" transform="translate(4,5)"/>
<path class="shirt-body" d="M68,70 Q100,76 150,80 Q200,76 232,70 L278,97 L254,152 L230,140 L230,342 Q230,350 222,350 L78,350 Q70,350 70,342 L70,140 L46,152 L22,97 Z"/>
<line x1="150" y1="84" x2="150" y2="342" stroke="rgba(0,0,0,0.04)" stroke-width="1"/>
<line x1="46" y1="152" x2="70" y2="140" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>
<line x1="254" y1="152" x2="230" y2="140" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>`
    }
  };


  /* ════════ OVERLAY POSITION STATE (% of frame, per side) ════════ */
  const overlayPos = {
    front: { xPct: 0.22, yPct: 0.28, wPct: 0.56, hPct: 0.40 },
    back: { xPct: 0.22, yPct: 0.26, wPct: 0.56, hPct: 0.42 }
  };

  function applyOverlayPosition() {
    const wrap = document.getElementById('designOverlayWrap');
    const frame = document.getElementById('mockupFrame');
    if (!wrap || !frame) return;
    const fr = frame.getBoundingClientRect();
    const p = overlayPos[state.view];
    wrap.style.left = (p.xPct * fr.width) + 'px';
    wrap.style.top = (p.yPct * fr.height) + 'px';
    wrap.style.width = (p.wPct * fr.width) + 'px';
    wrap.style.height = (p.hPct * fr.height) + 'px';
  }

  /* ════════ RENDER MOCKUP SVG ════════ */
  function renderMockup() {
    const container = document.getElementById('mockupSvgWrap');
    if (!container) return;

    if (!state.product || !PRODUCTS[state.product]) {
      container.innerHTML = `<div class="mockup-placeholder-msg">
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="rgba(230,0,0,0.35)" stroke-width="1.5">
          <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z"/>
        </svg>
        <p>Select a product in Step 1<br>to see a live preview</p>
      </div>`;
      updateOverlayImage();
      return;
    }

    const cfg = PRODUCTS[state.product];
    const svgContent = state.view === 'front' ? cfg.front : cfg.back;
    const hex = state.colorHex;
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    const dr = Math.max(0, r - 35), dg = Math.max(0, g - 35), db = Math.max(0, b - 35);
    const darkHex = `#${dr.toString(16).padStart(2, '0')}${dg.toString(16).padStart(2, '0')}${db.toString(16).padStart(2, '0')}`;

    container.innerHTML = `<svg viewBox="0 0 300 360" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">
      <style>.shirt-body{fill:${state.colorHex};}.shirt-dark{fill:${darkHex};}</style>
      ${svgContent}
    </svg>`;

    updateOverlayImage();
  }

  function updateOverlayImage() {
    const wrap = document.getElementById('designOverlayWrap');
    const img = document.getElementById('designOverlayImg');
    if (!wrap || !img) return;
    const src = state.designs[state.view];
    if (src) {
      img.src = src;
      wrap.style.display = 'block';
      // Small delay to let frame settle before positioning
      requestAnimationFrame(applyOverlayPosition);
    } else {
      img.src = '';
      wrap.style.display = 'none';
    }
  }

  /* ════════ DRAG & RESIZE ════════ */
  function initDragResize() {
    const wrap = document.getElementById('designOverlayWrap');
    const frame = document.getElementById('mockupFrame');
    if (!wrap || !frame) return;
    if (wrap.dataset.dragInit === 'true') return;
    wrap.dataset.dragInit = 'true';

    let mode = null;
    let startX, startY, snapX, snapY, snapW, snapH;
    const MIN = 40;

    function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

    function beginInteraction(cx, cy, target) {
      startX = cx; startY = cy;
      const fr = frame.getBoundingClientRect();
      const p = overlayPos[state.view];
      snapX = p.xPct * fr.width; snapY = p.yPct * fr.height;
      snapW = p.wPct * fr.width; snapH = p.hPct * fr.height;
      if (target && target.classList.contains('resize-handle')) {
        const cls = Array.from(target.classList).find(c => c.startsWith('resize-') && c !== 'resize-handle');
        mode = cls || 'drag';
      } else {
        mode = 'drag';
      }
    }

    function moveInteraction(cx, cy) {
      if (!mode) return;
      const dx = cx - startX, dy = cy - startY;
      const fr = frame.getBoundingClientRect();
      const p = overlayPos[state.view];

      if (mode === 'drag') {
        p.xPct = clamp(snapX + dx, 0, fr.width - snapW) / fr.width;
        p.yPct = clamp(snapY + dy, 0, fr.height - snapH) / fr.height;
      } else {
        let nX = snapX, nY = snapY, nW = snapW, nH = snapH;
        if (mode === 'resize-br') { nW = Math.max(MIN, snapW + dx); nH = Math.max(MIN, snapH + dy); }
        if (mode === 'resize-bl') { nW = Math.max(MIN, snapW - dx); nX = clamp(snapX + dx, 0, snapX + snapW - MIN); nH = Math.max(MIN, snapH + dy); }
        if (mode === 'resize-tr') { nW = Math.max(MIN, snapW + dx); nH = Math.max(MIN, snapH - dy); nY = clamp(snapY + dy, 0, snapY + snapH - MIN); }
        if (mode === 'resize-tl') { nW = Math.max(MIN, snapW - dx); nX = clamp(snapX + dx, 0, snapX + snapW - MIN); nH = Math.max(MIN, snapH - dy); nY = clamp(snapY + dy, 0, snapY + snapH - MIN); }
        p.xPct = nX / fr.width; p.yPct = nY / fr.height; p.wPct = nW / fr.width; p.hPct = nH / fr.height;
      }
      applyOverlayPosition();
    }

    // Mouse events
    wrap.addEventListener('mousedown', e => { beginInteraction(e.clientX, e.clientY, e.target); e.preventDefault(); });
    document.addEventListener('mousemove', e => moveInteraction(e.clientX, e.clientY));
    document.addEventListener('mouseup', () => { mode = null; });

    // Touch events
    wrap.addEventListener('touchstart', e => {
      const t = e.touches[0];
      beginInteraction(t.clientX, t.clientY, document.elementFromPoint(t.clientX, t.clientY));
      e.preventDefault();
    }, { passive: false });
    document.addEventListener('touchmove', e => {
      if (mode) { moveInteraction(e.touches[0].clientX, e.touches[0].clientY); e.preventDefault(); }
    }, { passive: false });
    document.addEventListener('touchend', () => { mode = null; });
  }

  /* ════════ SAMPLE DESIGNS — /assets/sample1.png … sample10.png ════════ */
  const SAMPLES = [
    { name: 'Sample 1', src: '/assets/sample1.jpg' },
    { name: 'Sample 2', src: '/assets/sample2.jpg' },
    { name: 'Sample 3', src: '/assets/sample3.jpg' },
    { name: 'Sample 4', src: '/assets/sample4.jpg' },
    { name: 'Sample 5', src: '/assets/sample5.jpg' },
    { name: 'Sample 6', src: '/assets/sample6.jpg' },
    { name: 'Sample 7', src: '/assets/sample7.jpg' },
    { name: 'Sample 8', src: '/assets/sample8.jpg' },
    { name: 'Sample 9', src: '/assets/sample9.jpg' },
    { name: 'Sample 10', src: '/assets/sample10.jpg' }
  ];

  function initStaticSampleDesigns() {
    document.querySelectorAll('.sample-design-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const src = btn.dataset.src;
        document.querySelectorAll('.sample-design-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.designs[state.view] = src;
        
        const imgMin = document.getElementById(state.view === 'front' ? 'imgFrontMin' : 'imgBackMin');
        const uiEl = document.getElementById(state.view === 'front' ? 'uiFront' : 'uiBack');
        const prevEl = document.getElementById(state.view === 'front' ? 'prevFront' : 'prevBack');
        
        if (imgMin) imgMin.src = src;
        if (uiEl) uiEl.style.display = 'none';
        if (prevEl) prevEl.style.display = 'flex';
        renderMockup();
      });
    });
  }

  /* ════════ STEP NAVIGATION ════════ */
  function showStep(n, scroll = true) {
    document.querySelectorAll('.cust-step-panel').forEach(p => p.classList.remove('active'));
    document.querySelector(`.cust-step-panel[data-step="${n}"]`).classList.add('active');
    progressFill.style.width = ((n / TOTAL_STEPS) * 100) + '%';
    progressLbl.textContent = `Step ${n} of ${TOTAL_STEPS}`;
    btnBack.style.display = n > 1 ? 'inline-flex' : 'none';
    btnNext.style.display = n < TOTAL_STEPS ? 'inline-flex' : 'none';
    btnSubmit.style.display = n === TOTAL_STEPS ? 'inline-flex' : 'none';
    if (n === TOTAL_STEPS) buildSummary();
    if (n === 4) {
      setTimeout(() => {
        renderMockup();
        initDragResize();  // safe to call multiple times — checks for existing listener via mode reset
      }, 50);
    }
    if (scroll) document.querySelector('.cust-progress-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  btnNext?.addEventListener('click', () => {
    if (!validateStep(state.currentStep)) return;
    state.currentStep++;
    showStep(state.currentStep);
  });
  btnBack?.addEventListener('click', () => {
    state.currentStep--;
    showStep(state.currentStep);
  });

  /* ════════ VALIDATION ════════ */
  function validateStep(step) {
    clearErrors();
    if (step === 1 && !form.querySelector('[name="product"]:checked')) {
      showError('err-product', 'Please select a product to continue.'); return false;
    }
    if (step === 2 && !form.querySelector('[name="color"]:checked')) {
      showError('err-color', 'Please choose a color.'); return false;
    }
    if (step === 3) {
      const qty = parseInt(document.getElementById('quantityInput').value);
      if (!qty || qty < 1) { showError('err-qty', 'Please set a valid quantity.'); return false; }
    }
    if (step === 5) {
      const name = document.getElementById('custName').value.trim();
      const phone = document.getElementById('custPhone').value.trim();
      if (!name) { showError('err-details', 'Please enter your name.'); return false; }
      if (!phone) { showError('err-details', 'Please enter your phone number.'); return false; }
    }
    return true;
  }
  function showError(id, msg) { const el = document.getElementById(id); if (el) el.textContent = msg; }
  function clearErrors() { document.querySelectorAll('.step-error').forEach(e => e.textContent = ''); }

  /* ════════ STEP 1: PRODUCT SELECTION → update state ════════ */
  document.querySelectorAll('.prod-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.prod-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.product = card.dataset.product;
    });
  });

  /* ════════ STEP 2: COLOR SELECTION → update state + live preview ════════ */
  document.querySelectorAll('input[name="color"]').forEach(radio => {
    radio.addEventListener('change', () => {
      const label = radio.closest('.color-swatch');
      state.color = radio.value;
      state.colorHex = label.style.getPropertyValue('--clr').trim() || '#ffffff';
      // If already on step 4, re-render
      if (state.currentStep === 4) renderMockup();
    });
  });

  /* ════════ STEP 3: QUANTITY ════════ */
  const qtyDisplay = document.getElementById('qtyValue');
  const qtyInput = document.getElementById('quantityInput');
  let qty = 10;
  function setQty(n) {
    qty = Math.max(1, n);
    if (qtyDisplay) qtyDisplay.textContent = qty;
    if (qtyInput) qtyInput.value = qty;
    updateBulkNotice(qty);
    document.querySelectorAll('.qty-preset').forEach(btn => btn.classList.toggle('active', parseInt(btn.dataset.qty) === qty));
  }
  document.getElementById('qtyMinus')?.addEventListener('click', () => setQty(qty - 1));
  document.getElementById('qtyPlus')?.addEventListener('click', () => setQty(qty + 1));
  document.querySelectorAll('.qty-preset').forEach(btn => btn.addEventListener('click', () => setQty(parseInt(btn.dataset.qty) || qty)));
  function updateBulkNotice(q) {
    const notice = document.getElementById('bulkNotice');
    const txt = document.getElementById('bulkNoticeText');
    if (!notice) return;
    let msg = '';
    if (q >= 500) msg = 'You qualify for 40% bulk discount on 500+ pieces!';
    else if (q >= 100) msg = 'You qualify for 30% bulk discount on 100+ pieces!';
    else if (q >= 50) msg = 'You qualify for 20% bulk discount on 50+ pieces!';
    notice.style.display = msg ? 'flex' : 'none';
    if (txt) txt.textContent = msg;
  }

  /* ════════ STEP 4: MOCKUP STUDIO ════════ */

  // Front / Back toggle
  document.querySelectorAll('.mockup-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.mockup-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.view = tab.dataset.side;
      renderMockup();
    });
  });

  // File upload setup
  function setupUpload(side) {
    const fileEl = document.getElementById(side === 'front' ? 'fileFront' : 'fileBack');
    const uiEl = document.getElementById(side === 'front' ? 'uiFront' : 'uiBack');
    const prevEl = document.getElementById(side === 'front' ? 'prevFront' : 'prevBack');
    const imgMin = document.getElementById(side === 'front' ? 'imgFrontMin' : 'imgBackMin');
    const dropZone = document.getElementById(side === 'front' ? 'dropFront' : 'dropBack');

    function applyFile(file) {
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = e => {
        state.designs[side] = e.target.result;
        imgMin.src = e.target.result;
        uiEl.style.display = 'none';
        prevEl.style.display = 'flex';
        // Switch to this side and re-render
        state.view = side;
        document.querySelectorAll('.mockup-tab').forEach(t => t.classList.toggle('active', t.dataset.side === side));
        renderMockup();
      };
      reader.readAsDataURL(file);
    }

    fileEl?.addEventListener('change', () => applyFile(fileEl.files[0]));

    prevEl?.querySelector('.remove-btn')?.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      fileEl.value = '';
      imgMin.src = '';
      state.designs[side] = null;
      uiEl.style.display = 'flex';
      prevEl.style.display = 'none';
      updateOverlayImage();
    });

    dropZone?.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('drag-over'); });
    dropZone?.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
    dropZone?.addEventListener('drop', e => {
      e.preventDefault(); dropZone.classList.remove('drag-over');
      if (e.dataTransfer.files[0]) { fileEl.files = e.dataTransfer.files; applyFile(e.dataTransfer.files[0]); }
    });
  }
  setupUpload('front');
  setupUpload('back');

  // Inject Sample Designs
  function buildSampleDesigns() {
    const grid = document.getElementById('sampleDesignsGrid');
    if (!grid || grid.children.length > 0) return;
    SAMPLES.forEach(s => {
      // Convert SVG string to a data URI that works everywhere
      const encoded = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.svg);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sample-design-btn';
      btn.title = s.name;
      btn.innerHTML = `<img src="${encoded}" alt="${s.name}"/><span>${s.name}</span>`;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.sample-design-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        // Apply to current view side
        state.designs[state.view] = encoded;
        // Update mini-preview for current side
        const imgMin = document.getElementById(state.view === 'front' ? 'imgFrontMin' : 'imgBackMin');
        const uiEl = document.getElementById(state.view === 'front' ? 'uiFront' : 'uiBack');
        const prevEl = document.getElementById(state.view === 'front' ? 'prevFront' : 'prevBack');
        if (imgMin) imgMin.src = encoded;
        if (uiEl) uiEl.style.display = 'none';
        if (prevEl) prevEl.style.display = 'flex';
        renderMockup();
      });
      grid.appendChild(btn);
    });
  }
  // Init drag/resize after DOM is fully ready
  document.addEventListener('DOMContentLoaded', () => { initStaticSampleDesigns(); initDragResize(); });
  setTimeout(() => { initStaticSampleDesigns(); initDragResize(); }, 120);

  // Re-render mockup + reposition overlay on resize
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => {
      if (state.currentStep === 4) { renderMockup(); applyOverlayPosition(); }
    });
    const frame = document.getElementById('mockupFrame');
    if (frame) ro.observe(frame);
  }
  window.addEventListener('resize', () => {
    if (state.currentStep === 4) setTimeout(() => { renderMockup(); applyOverlayPosition(); }, 60);
  }, { passive: true });

  /* ════════ STEP 5: ORDER SUMMARY ════════ */
  function buildSummary() {
    const rows = document.getElementById('summaryRows');
    if (!rows) return;
    const product = form.querySelector('[name="product"]:checked')?.value || '—';
    const color = form.querySelector('[name="color"]:checked')?.value || '—';
    const quantity = document.getElementById('quantityInput')?.value || '—';
    const printType = form.querySelector('[name="print_type"]:checked')?.value || '—';
    const desc = document.getElementById('designDesc')?.value.trim() || '—';
    const fFront = state.designs.front ? '✅ Uploaded' : '—';
    const fBack = state.designs.back ? '✅ Uploaded' : '—';
    const data = [
      ['Product', product], ['Color', color], ['Quantity', quantity + ' pieces'],
      ['Print Type', printType], ['Front Design', fFront], ['Back Design', fBack],
      ['Description', desc.length > 60 ? desc.slice(0, 60) + '…' : desc],
    ];
    rows.innerHTML = data.map(([k, v]) => `<div class="summary-row"><span>${k}</span><span>${v}</span></div>`).join('');
  }

  /* ════════ WHATSAPP SUBMIT ════════ */
  btnSubmit?.addEventListener('click', async () => {
    if (!validateStep(5)) return;

    const product = form.querySelector('[name="product"]:checked')?.value || '';
    const color = form.querySelector('[name="color"]:checked')?.value || '';
    const quantity = document.getElementById('quantityInput')?.value || '';
    const printType = form.querySelector('[name="print_type"]:checked')?.value || '';
    const desc = document.getElementById('designDesc')?.value.trim() || '';
    const custName = document.getElementById('custName')?.value.trim() || '';
    const phone = document.getElementById('custPhone')?.value.trim() || '';
    const email = document.getElementById('custEmail')?.value.trim() || '';
    const city = document.getElementById('custCity')?.value.trim() || '';
    const notes = document.getElementById('custNotes')?.value.trim() || '';

    const fileFrontEl = document.getElementById('fileFront');
    const fileBackEl = document.getElementById('fileBack');
    const fileFront = fileFrontEl?.files[0];
    const fileBack = fileBackEl?.files[0];

    // ── Backend save ──
    try {
      const fd = new FormData();
      fd.append('product', product); fd.append('color', color);
      fd.append('quantity', quantity); fd.append('print_type', printType);
      fd.append('description', desc); fd.append('name', custName);
      fd.append('phone', phone); fd.append('email', email);
      fd.append('city', city); fd.append('notes', notes);
      if (fileFront) fd.append('design_front', fileFront);
      if (fileBack) fd.append('design_back', fileBack);

      await fetch('/api/customize', { method: 'POST', body: fd });
    } catch (err) { console.error('Backend save failed:', err); }

    // ── WhatsApp message ──
    let msg = `🎽 *New Customization Order — Printora*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `📌 *Product:* ${product}\n`;
    msg += `🎨 *Color:* ${color}\n`;
    msg += `📦 *Quantity:* ${quantity} pieces\n`;
    msg += `🖨 *Print Type:* ${printType}\n`;
    if (desc) msg += `📝 *Design Notes:* ${desc}\n`;
    if (fileFront) msg += `📎 *Front Design:* ${fileFront.name} (will share on WhatsApp)\n`;
    if (fileBack) msg += `📎 *Back Design:* ${fileBack.name} (will share on WhatsApp)\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `👤 *Name:* ${custName}\n`;
    msg += `📞 *Phone:* ${phone}\n`;
    if (email) msg += `📧 *Email:* ${email}\n`;
    if (city) msg += `📍 *City:* ${city}\n`;
    if (notes) msg += `💬 *Notes:* ${notes}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `Please confirm pricing and delivery. Thank you!`;

    const waNum = document.querySelector('meta[name="wa-number"]')?.content || '918454954438';
    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, '_blank');

    // Show success
    document.querySelector('.cust-main').style.display = 'none';
    document.querySelector('.cust-progress-wrap').style.display = 'none';
    document.getElementById('custSuccess').style.display = 'flex';
  });

  /* ═══ TEXTAREA char counter ═══ */
  const descEl = document.getElementById('designDesc');
  const descCount = document.getElementById('descCount');
  descEl?.addEventListener('input', () => {
    const len = descEl.value.length;
    if (descCount) descCount.textContent = `${len} / 500`;
    if (len > 500) descEl.value = descEl.value.slice(0, 500);
  });

  /* ── Init ── */
  showStep(1, false);

})();
