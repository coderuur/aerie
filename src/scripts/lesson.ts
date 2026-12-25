const TTS_CONFIG: Record<string, { lang: string; rate: number }> = {
  speakDe: { lang: 'de-DE', rate: 0.92 },
  speakEn: { lang: 'en-US', rate: 0.92 },
  speakAr: { lang: 'ar-SA', rate: 0.85 },
  speakKo: { lang: 'ko-KR', rate: 0.88 },
};

export function initLesson(): void {
  const article = document.querySelector<HTMLElement>('[data-article]');
  const progBar = document.querySelector<HTMLElement>('.progress span');
  const headings = [...document.querySelectorAll<HTMLElement>('[data-article] h2.sec')];
  const pdfBar = document.querySelector<HTMLElement>('.pdf-bar');
  const pdfCard = document.querySelector<HTMLElement>('[data-pdf-card]');

  const slug = article?.dataset.slug ?? '';
  const readKey = article?.dataset.readKey ?? slug;
  const title = article?.dataset.title ?? '';

  const readProgress = () => {
    if (!article) return 0;
    const r = article.getBoundingClientRect();
    const total = r.height - window.innerHeight * 0.6;
    return Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
  };

  const currentSection = () => {
    let cur: HTMLElement | undefined;
    for (const h of headings) {
      if (h.getBoundingClientRect().top - 96 <= 0) cur = h;
    }
    return cur;
  };

  const canResume = () => {
    try {
      const c = JSON.parse(localStorage.getItem('aerie:consent') ?? 'null');
      return c?.resume === true;
    } catch {
      return false;
    }
  };

  const readAll = () => {
    try {
      return JSON.parse(localStorage.getItem('aerie:read') ?? '{}');
    } catch {
      return {};
    }
  };

  let done = Boolean(readKey && readAll()[readKey]?.done);
  let dirty = false;

  const persist = () => {
    if (!readKey || !dirty || !canResume()) return;
    const p = readProgress();
    const sec = currentSection();
    if (p > 0.92) done = true;
    try {
      const all = readAll();
      all[readKey] = {
        title,
        sec: sec?.id,
        secTitle: sec?.querySelector('.sec-title')?.textContent?.trim(),
        p,
        done,
        t: Date.now(),
      };
      localStorage.setItem('aerie:read', JSON.stringify(all));
      if (slug) localStorage.setItem('aerie:last', slug);
    } catch {}
  };

  const syncProgressBar = () => {
    progBar?.style.setProperty('--p', readProgress().toFixed(4));
  };

  let saveTimer = 0;
  window.addEventListener(
    'scroll',
    () => {
      syncProgressBar();
      dirty = true;
      window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(persist, 350);
    },
    { passive: true }
  );
  window.addEventListener('resize', syncProgressBar, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') persist();
  });
  syncProgressBar();

  // Grammar Marker Tooltip Popover (.mk)
  const pop = document.getElementById('mk-pop');
  let activeMk: HTMLElement | null = null;

  const closePop = () => {
    if (pop && activeMk) {
      pop.hidden = true;
      activeMk.setAttribute('aria-expanded', 'false');
      activeMk = null;
    }
  };

  const openPop = (el: HTMLElement) => {
    if (!pop) return;
    if (activeMk === el) return closePop();
    closePop();
    const s = pop.querySelector('strong');
    const sp = pop.querySelector('span');
    if (s) s.textContent = el.dataset.name ?? '';
    if (sp) sp.textContent = el.dataset.tip ?? '';
    pop.hidden = false;
    const rect = el.getBoundingClientRect();
    const pw = pop.offsetWidth;
    const ph = pop.offsetHeight;
    const left = Math.min(Math.max(16, rect.left + rect.width / 2 - pw / 2), window.innerWidth - pw - 16);
    const below = rect.bottom + 8 + ph < window.innerHeight - 90;
    pop.style.left = `${left}px`;
    pop.style.top = `${below ? rect.bottom + 8 : rect.top - ph - 8}px`;
    el.setAttribute('aria-expanded', 'true');
    activeMk = el;
  };

  if (pop) {
    document.addEventListener('click', (e) => {
      const t = e.target as HTMLElement | null;
      const mk = t?.closest<HTMLElement>('.mk');
      if (mk) {
        e.stopPropagation();
        openPop(mk);
      } else if (!t?.closest('#mk-pop')) {
        closePop();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closePop();
    });
    window.addEventListener('scroll', closePop, { passive: true });
  }

  // Arabic Hareke Toggle
  let voweled = true;
  const arToggle = document.querySelector<HTMLButtonElement>('[data-ar-toggle]');
  arToggle?.addEventListener('click', () => {
    voweled = !voweled;
    arToggle.setAttribute('aria-pressed', String(voweled));
    arToggle.textContent = voweled ? 'Harekeler: Açık' : 'Harekeler: Gizli';
    document.querySelectorAll<HTMLElement>('[data-ar-word]').forEach((el) => {
      el.textContent = voweled ? (el.dataset.voweled ?? '') : (el.dataset.plain ?? '');
    });
  });

  // Delegated Web Speech TTS (de-DE, en-US, ar-SA, ko-KR)
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>(
      '[data-speak-de],[data-speak-en],[data-speak-ar],[data-speak-ko]'
    );
    if (!btn || !('speechSynthesis' in window)) return;
    for (const [key, cfg] of Object.entries(TTS_CONFIG)) {
      const text = btn.dataset[key];
      if (text) {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(text);
        utt.lang = cfg.lang;
        utt.rate = cfg.rate;
        window.speechSynthesis.speak(utt);
        return;
      }
    }
  });

  // Interactive Mini Quizzes
  document.querySelectorAll<HTMLElement>('[data-q-idx]').forEach((box) => {
    const correct = Number(box.dataset.correct);
    const exp = box.dataset.exp ?? '';
    const fb = box.querySelector<HTMLElement>('[data-fb]');
    const btns = [...box.querySelectorAll<HTMLButtonElement>('[data-opt]')];
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.opt);
        btns.forEach((b, i) => {
          b.classList.remove('is-right', 'is-wrong');
          if (i === correct) b.classList.add('is-right');
          else if (i === picked) b.classList.add('is-wrong');
        });
        if (fb) {
          fb.textContent = (picked === correct ? 'Doğru! ' : 'Tekrar bak: ') + exp;
          fb.hidden = false;
        }
      });
    });
  });

  // Print / PDF
  document.querySelectorAll('[data-print-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });

  // Sticky PDF bar + Resume Pill (German long-form lessons)
  if (pdfBar) {
    let sheetOpen = false;
    let cardVis = false;
    let scrollingDown = false;
    const syncBar = () => pdfBar.classList.toggle('is-hidden', sheetOpen || cardVis || scrollingDown);
    document.addEventListener('sheet', (e) => {
      sheetOpen = Boolean((e as CustomEvent).detail);
      syncBar();
    });
    if (pdfCard) {
      new IntersectionObserver(([entry]) => {
        cardVis = entry.isIntersecting;
        if (cardVis) {
          done = true;
          dirty = true;
          persist();
        }
        syncBar();
      }).observe(pdfCard);
    }
    let lastY = window.scrollY;
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        if (Math.abs(y - lastY) >= 8) {
          scrollingDown = y > lastY && y > 160;
          lastY = y;
          syncBar();
        }
      },
      { passive: true }
    );
  }

  const saved = readKey ? readAll()[readKey] : null;
  const pill = document.querySelector<HTMLElement>('[data-resume-pill]');
  if (pill && saved?.sec && !saved.done && !location.hash && saved.p > 0.05) {
    const t = pill.querySelector('[data-t]');
    if (t) t.textContent = saved.secTitle ?? '';
    pill.hidden = false;
    pill.querySelector('[data-go]')?.addEventListener('click', () => {
      pill.hidden = true;
      document.getElementById(saved.sec)?.scrollIntoView({ behavior: 'smooth' });
    });
    pill.querySelector('[data-close-pill]')?.addEventListener('click', () => {
      pill.hidden = true;
    });
  }
}
