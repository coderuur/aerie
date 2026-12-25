export function initCatalog(): void {
  const input = document.querySelector<HTMLInputElement>('[data-catalog-search]');
  const blocks = [...document.querySelectorAll<HTMLElement>('[data-level]')];
  const emptyEl = document.querySelector<HTMLElement>('[data-empty]');
  const nav = document.querySelector<HTMLElement>('.level-nav');
  const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.level-nav a[href^="#"]')];

  input?.addEventListener('input', () => {
    const terms = input.value.toLocaleLowerCase('tr').split(/\s+/).filter(Boolean);
    let visibleBlocks = 0;
    for (const block of blocks) {
      let anyInBlock = false;
      for (const li of block.querySelectorAll<HTMLElement>('li[data-q]')) {
        const ok = terms.every((t) => (li.dataset.q ?? '').includes(t));
        li.hidden = !ok;
        if (ok) anyInBlock = true;
      }
      block.hidden = !anyInBlock;
      if (anyInBlock) visibleBlocks++;
    }
    if (emptyEl) emptyEl.style.display = visibleBlocks ? 'none' : 'block';
    if (nav) nav.hidden = terms.length > 0;
  });

  if (blocks.length && navLinks.length) {
    let rafId = 0;
    const syncActiveNav = () => {
      rafId = 0;
      let activeId = blocks[0]?.id;
      for (const b of blocks) {
        if (!b.hidden && b.getBoundingClientRect().top < 150) activeId = b.id;
      }
      for (const a of navLinks) {
        const active = a.hash === `#${activeId}`;
        if (active && a.getAttribute('aria-current') !== 'true') {
          nav?.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
        }
        a.setAttribute('aria-current', String(active));
      }
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!rafId) rafId = window.requestAnimationFrame(syncActiveNav);
      },
      { passive: true }
    );
    syncActiveNav();
  }

  // Hydrate local reading progress + optional German resume card
  try {
    const read = JSON.parse(localStorage.getItem('aerie:read') ?? '{}');
    const last = localStorage.getItem('aerie:last');
    const lastEntry = last ? read[last] : null;
    const card = document.querySelector<HTMLAnchorElement>('[data-resume-card]');
    const base = card?.dataset.base ?? '';
    if (card && last && lastEntry && !lastEntry.done && /^[a-z0-9-]+$/.test(last)) {
      const safeSec =
        typeof lastEntry.sec === 'string' && /^[a-z0-9-]+$/.test(lastEntry.sec) ? `#${lastEntry.sec}` : '';
      card.href = `${base}/almanca/${last}${safeSec}`;
      const t = card.querySelector('[data-t]');
      const s = card.querySelector('[data-s]');
      const bar = card.querySelector<HTMLElement>('[data-bar]');
      if (t) t.textContent = String(lastEntry.title ?? '');
      if (s) s.textContent = String(lastEntry.secTitle ?? '');
      if (bar) bar.style.setProperty('--p', String(Math.max(0.06, Number(lastEntry.p) || 0.1)));
      card.hidden = false;
    }

    document.querySelectorAll<HTMLElement>('li[data-read-key], li[data-slug]').forEach((li) => {
      const key = li.dataset.readKey ?? li.dataset.slug;
      const entry = key ? read[key] : null;
      if (!entry) return;
      const mark = li.querySelector<HTMLElement>('[data-mark]');
      if (!mark) return;
      mark.textContent = entry.done ? 'Okundu' : 'Yarım kaldı';
      mark.classList.add(entry.done ? 'chip-done' : 'chip-started');
      mark.hidden = false;
    });
  } catch {}
}
