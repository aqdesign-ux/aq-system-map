/* Shared helpers used by every page: escaping, icons, the detail sheet. */
window.AQ = window.AQ || {};
{
  const $ = id => document.getElementById(id);

  // Text from the data files is never trusted as markup.
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Takes the focus without scrolling. Inside another site's frame only after a first click or key press there: a page that loads must not take it.
  const focus = el => { if (window === top || navigator.userActivation?.hasBeenActive !== false) el.focus({ preventScroll: true }); };

  // Text whose line breaks fall between two sentences, wherever a whole sentence fits on a line.
  AQ.sentences = text => text.split(/(?<=\.) /).map(s => `<span class="whole">${esc(s)}</span>`).join(' ');

  // icon('shield-check') is a filled glyph; icon('ui-x') is a bold outline for controls.
  const icon = (name, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 256 256" aria-hidden="true"><path d="${AQ.icons[name] || ''}"/></svg>`;

  // Coloured rounded square with a white glyph. colour: path, check, a group of the map (knowledge, lab, team, foundation, safety, results) or grey.
  const tile = (name, colour = 'path', size) => `<span class="tile" style="--c:var(--c-${colour})${size ? `;--s:${size}px` : ''}">${icon(name)}</span>`;

  const state = (word, kind = '') => `<span class="state ${kind}">${esc(word)}</span>`;
  const chevron = () => icon('ui-caret-right', 'go');
  // One credit and one date line for the whole site, so pages never disagree.
  const foot = () => '<footer class="foot"><b>Designed and built by Ajay Qi</b><span>Snapshot from summer 2026. The project is paused.</span><span>' + AQ.sentences('Personal research project. Not a fund, and not investment advice.') + '</span></footer>';

  // Score out of five, spoken as words for screen readers.
  const meter = (label, n, max = 5) => `<span class="meter" role="img" aria-label="${esc(label)}: ${n} of ${max}">${esc(label)}<i>${Array.from({ length: max }, (_, i) => `<b${i < n ? ' class="f"' : ''}></b>`).join('')}</i></span>`;

  /* ---- Detail sheet ----
     open({ html, foot, key, onClose }) shows it; the html must contain one element with id="sheet-title".
     It is not modal: the page beside it stays usable. Escape closes it and focus returns to the opener. */
  const el = $('sheet'), body = $('sheet-body'), footEl = $('sheet-foot');
  let onClose = null, opener = null, key = null;
  // The page slides aside and back under a mouse that rests. What comes to lie below it stays quiet until the mouse moves: .settling in base.css
  let mouse = null;
  const root = document.documentElement, settling = yes => root.classList.toggle('settling', yes);
  addEventListener('pointermove', e => { const at = e.pointerType === 'mouse' ? e.clientX + ' ' + e.clientY : null; if (at !== mouse) { mouse = at; settling(false); } }, true);
  addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { mouse = null; settling(false); } }, true);      // a finger on a laptop
  const sheet = {
    get isOpen() { return el.classList.contains('open'); },
    get settling() { return root.classList.contains('settling'); },
    get key() { return key; },
    open(o) {
      if (!sheet.isOpen) opener = document.activeElement;
      onClose = o.onClose || null; key = o.key || null;
      body.innerHTML = o.html; footEl.innerHTML = o.foot || ''; body.scrollTop = 0;
      el.style.transform = ''; el.classList.add('open'); el.setAttribute('aria-hidden', 'false');
      root.classList.add('has-sheet'); settling(!!mouse);
      if (o.focus !== false) focus(body);
    },
    close(silent) {
      if (!sheet.isOpen) return;
      el.classList.remove('open'); el.style.transform = ''; el.setAttribute('aria-hidden', 'true'); key = null;
      root.classList.remove('has-sheet'); settling(!!mouse);
      const f = onClose, o = opener; onClose = opener = null;
      if (!silent && f) f();
      if (!silent && o && o.isConnected && o !== document.body) o.focus({ preventScroll: true });
    }
  };
  // The second half of a double click has no effect. A later click without any movement counts for what lies below the mouse by now
  addEventListener('click', e => {
    if (!sheet.settling || e.detail !== 1) return;
    settling(false);
    const b = document.elementFromPoint(e.clientX, e.clientY)?.closest('button, a, summary');
    if (b && !b.contains(e.target)) { e.stopPropagation(); e.preventDefault(); b.click(); }
  }, true);

  $('sheet-close').innerHTML = icon('ui-x');
  $('sheet-close').addEventListener('click', () => sheet.close());
  addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.isOpen && !$('find').open) { e.preventDefault(); sheet.close(); } });

  // Phone: drag the grabber down to dismiss.
  { const grab = $('sheet-grab'); let y0 = null;
    grab.addEventListener('pointerdown', e => { y0 = e.clientY; grab.setPointerCapture(e.pointerId); el.style.transition = 'none'; });
    grab.addEventListener('pointermove', e => { if (y0 !== null) el.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; });
    const end = e => { if (y0 === null) return; const dy = e.clientY - y0; y0 = null; el.style.transition = ''; if (dy > 90) sheet.close(); else el.style.transform = ''; };
    grab.addEventListener('pointerup', end); grab.addEventListener('pointercancel', end); }

  AQ.ui = { $, esc, icon, tile, state, chevron, meter, foot, focus, sheet };
  AQ.pages = {};   // page id -> { render(root), open(item), ... }
}
