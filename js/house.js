/* Research site house style v0 (life-itself/design: incubator/research-site-style/house.js), for Flowershow:
   footnote cards ("Jump to note") and a contents rail in the left gutter, or an inline Contents block when
   there's no room. Loaded once per visit through config.json "head"; Flowershow then swaps pages without a
   reload, so it watches for each new page body and sets it up again. */
(() => {
  if (window.__houseStyle) return;
  window.__houseStyle = true;

  let cleanup = () => {};

  function setup(prose) {
    const off = [];
    const on = (target, type, fn, opts) => { target.addEventListener(type, fn, opts); off.push(() => target.removeEventListener(type, fn, opts)); };

    // Footnote card: click the number to open; click again, click outside, Escape or scroll away to close.
    let pop = null, ref = null, scrollStart = 0;
    const close = () => {
      if (!pop) return;
      pop.remove(); pop = null;
      ref?.setAttribute('aria-expanded', 'false'); ref = null;
    };
    const jump = id => {
      const li = document.getElementById(id);
      li.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      li.classList.remove('landed'); void li.offsetWidth; li.classList.add('landed');
    };
    on(prose, 'click', e => {
      const a = e.target.closest('sup a[data-footnote-ref]');
      if (!a) return;
      e.preventDefault();
      if (ref === a) return close();
      close();
      const id = decodeURIComponent(a.hash.slice(1));
      const source = document.getElementById(id);
      if (!source) return;
      const note = source.cloneNode(true);
      note.querySelectorAll('[data-footnote-backref]').forEach(x => x.remove());
      pop = document.createElement('div');
      pop.className = 'fn-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Footnote');
      pop.append(...note.childNodes);
      const btn = document.createElement('button');
      btn.textContent = 'Jump to note ↓';
      btn.addEventListener('click', () => { close(); jump(id); });
      pop.append(btn);
      document.body.append(pop);
      const r = a.getBoundingClientRect();
      pop.style.left = Math.min(Math.max(8, r.left + scrollX - 16), innerWidth - pop.offsetWidth - 8) + 'px';
      pop.style.top = (r.bottom + scrollY + 6) + 'px';
      ref = a; a.setAttribute('aria-expanded', 'true');
      scrollStart = scrollY;
    });
    on(document, 'click', e => { if (pop && !pop.contains(e.target) && !e.target.closest('sup a')) close(); });
    on(document, 'keydown', e => { if (e.key === 'Escape') { const r = ref; close(); r?.focus(); } });
    on(window, 'scroll', () => { if (pop && Math.abs(scrollY - scrollStart) > innerHeight / 3) close(); }, { passive: true });
    off.push(close);

    // Contents: Flowershow's own right-hand panel (the tick rail was dropped 2026-12-04, Rufus).
    return () => off.forEach(f => f());
  }

  function check() {
    const prose = document.querySelector('.rendered-mdx:not(.is-plain)');
    if (!prose) { cleanup(); cleanup = () => {}; return; }   // landing pages (layout: plain): drop any rail left from the last page
    if (prose.dataset.house) return;
    cleanup();
    prose.dataset.house = '1';
    cleanup = setup(prose);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check);
  else check();
  new MutationObserver(check).observe(document.documentElement, { childList: true, subtree: true });
})();
