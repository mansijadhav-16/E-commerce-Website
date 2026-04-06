/* ============================================
   PRINTORA — loader.js
   Cinematic Loader — Letters slam in one by one,
   red line grows, then loader fades out.
   ============================================ */

(function () {

  const loader   = document.getElementById('sd-loader');
  const linEl    = document.getElementById('loader-line');
  const tagEl    = document.getElementById('loader-tagline');
  const row      = document.getElementById('loader-word-row');

  if (!loader || !row) return;

  // ─── BYPASS LOADER IF ALREADY SEEN THIS SESSION ───────────────
  if (sessionStorage.getItem('loaderSeen')) {
    loader.style.display = 'none';
    const siteMain = document.getElementById('site-main');
    if (siteMain) siteMain.classList.add('revealed');
    return;
  }
  // ────────────────────────────────────────────────────────────────

  // ─── Dynamic Config from HTML data-attribute ─────────────────────
  const fullName = row.getAttribute('data-name') || "PRINTORA";
  const nameParts = fullName.toUpperCase().trim().split(' ');
  const WORD_1 = nameParts[0] || "PRINTORA";
  const WORD_2 = nameParts.length > 1 ? nameParts.slice(1).join(' ') : "";

  const LETTER_DELAY_MS = 160;     // delay between each letter (ms)
  const LINE_DELAY_MS   = 500;     // delay after last letter before line grows
  const TAG_DELAY_MS    = 900;     // delay after line before tagline appears
  const FADE_DELAY_MS   = 2400;    // delay after tagline before fade out
  // ────────────────────────────────────────────────────────────────

  // Build letter elements
  const allLetters = [];

  // Helper — create a letter span
  function makeLetter(char, isOrange) {
    const span = document.createElement('span');
    span.className = 'loader-letter' + (isOrange ? ' orange' : '');
    span.textContent = char;
    return span;
  }

  // Add WORD_1 letters
  [...WORD_1].forEach(ch => {
    const el = makeLetter(ch, false);
    row.appendChild(el);
    allLetters.push(el);
  });

  // Space
  const space = document.createElement('span');
  space.className = 'loader-space';
  row.appendChild(space);

  // Add WORD_2 letters
  [...WORD_2].forEach(ch => {
    const el = makeLetter(ch, true);
    row.appendChild(el);
    allLetters.push(el);
  });

  // ─── Slam letters one by one ──────────────────────────────────
  allLetters.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('slam');

      // After last letter → grow line
      if (i === allLetters.length - 1) {
        setTimeout(growLine, LINE_DELAY_MS);
      }
    }, i * LETTER_DELAY_MS + 600); // +600 initial pause
  });

  // ─── Grow the red line ────────────────────────────────────────
  function growLine() {
    linEl.classList.add('grow');

    // Show tagline
    setTimeout(() => {
      tagEl.classList.add('visible');
    }, TAG_DELAY_MS);

    // Fade loader out
    setTimeout(fadeOutLoader, FADE_DELAY_MS);
  }

  // ─── Fade loader & show site ──────────────────────────────────
  function fadeOutLoader() {
    sessionStorage.setItem('loaderSeen', 'true'); // Flag to prevent future loads
    loader.classList.add('fade-out');

    // Reveal site main content
    const siteMain = document.getElementById('site-main');
    if (siteMain) siteMain.classList.add('revealed');

    // Remove loader from DOM after animation ends
    loader.addEventListener('animationend', () => {
      loader.style.display = 'none';
    }, { once: true });
  }

})();
