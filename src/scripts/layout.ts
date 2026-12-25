export function initLayout(): void {
  const root = document.documentElement;
  const mqDark = window.matchMedia('(prefers-color-scheme: dark)');
  const themeBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  const header = document.querySelector('.site-header');

  const saveLocal = (key: string, val: string | null) => {
    try {
      if (val === null) localStorage.removeItem(key);
      else localStorage.setItem(key, val);
    } catch {}
  };

  const systemScheme = () => (mqDark.matches ? 'dark' : 'light');
  const currentScheme = () => root.dataset.theme ?? systemScheme();

  const checkRadio = (name: string, val: string) => {
    const el = document.querySelector<HTMLInputElement>(`input[name="${name}"][value="${val}"]`);
    if (el) el.checked = true;
  };

  const syncThemeUI = () => {
    const scheme = currentScheme();
    root.dataset.scheme = scheme;
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      m.setAttribute('content', scheme === 'dark' ? '#14090c' : '#fbf6f6');
    });
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(scheme === 'dark'));
      themeBtn.setAttribute(
        'aria-label',
        (scheme === 'dark' ? themeBtn.dataset.toLight : themeBtn.dataset.toDark) ?? ''
      );
    }
    checkRadio('aerie-theme', root.dataset.theme ?? 'system');
  };

  const setTheme = (val: string | null) => {
    if (val) root.dataset.theme = val;
    else delete root.dataset.theme;
    saveLocal('aerie:theme', val);
    syncThemeUI();
  };

  checkRadio('aerie-size', root.dataset.size ?? 'm');
  syncThemeUI();
  mqDark.addEventListener('change', syncThemeUI);

  themeBtn?.addEventListener('click', () => {
    const next = currentScheme() === 'dark' ? 'light' : 'dark';
    setTheme(next === systemScheme() ? null : next);
  });

  document.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement | null;
    if (!t) return;
    if (t.name === 'aerie-theme') {
      setTheme(t.value === 'light' || t.value === 'dark' ? t.value : null);
    } else if (t.name === 'aerie-size') {
      const v = t.value === 's' || t.value === 'l' ? t.value : null;
      if (v) root.dataset.size = v;
      else delete root.dataset.size;
      saveLocal('aerie:size', v);
      window.dispatchEvent(new Event('resize'));
    }
  });

  const syncScrollHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 4);
  syncScrollHeader();
  window.addEventListener('scroll', syncScrollHeader, { passive: true });

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const opener = target.closest<HTMLElement>('[data-open]');
    if (opener) {
      const dlg = document.getElementById(opener.dataset.open ?? '') as HTMLDialogElement | null;
      if (dlg) {
        dlg.showModal();
        document.dispatchEvent(new CustomEvent('sheet', { detail: true }));
      }
      return;
    }
    if (target.closest('[data-close]')) {
      target.closest('dialog')?.close();
      return;
    }
    if (target instanceof HTMLDialogElement && target.open) {
      const rect = target.getBoundingClientRect();
      const me = e as MouseEvent;
      if (me.clientX < rect.left || me.clientX > rect.right || me.clientY < rect.top || me.clientY > rect.bottom) {
        target.close();
      }
    }
  });

  document.querySelectorAll<HTMLDialogElement>('dialog[data-sheet]').forEach((d) => {
    d.addEventListener('close', () => {
      document.dispatchEvent(new CustomEvent('sheet', { detail: false }));
    });
  });

  const CONSENT_KEY = 'aerie:consent';
  const banner = document.querySelector<HTMLElement>('[data-consent]');
  const more = banner?.querySelector<HTMLElement>('[data-consent-more]');
  const settingsBtn = banner?.querySelector<HTMLButtonElement>('[data-consent-settings]');
  const defaultSettingsLabel = settingsBtn?.textContent ?? 'Ayarlar';

  const readConsent = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? 'null');
      return raw && typeof raw === 'object' ? { stats: raw.stats === true, resume: raw.resume === true } : null;
    } catch {
      return null;
    }
  };

  const writeConsent = (val: { stats: boolean; resume: boolean }) => {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...val, at: new Date().toISOString() }));
      if (!val.resume) {
        localStorage.removeItem('aerie:read');
        localStorage.removeItem('aerie:last');
      }
    } catch {}
    document.dispatchEvent(new CustomEvent('aerie:consent', { detail: val }));
  };

  const openConsent = () => {
    if (!banner) return;
    const c = readConsent();
    const rOpt = banner.querySelector<HTMLInputElement>('[data-consent-opt="resume"]');
    const sOpt = banner.querySelector<HTMLInputElement>('[data-consent-opt="stats"]');
    if (rOpt) rOpt.checked = c?.resume ?? true;
    if (sOpt) sOpt.checked = c?.stats ?? false;
    if (more) more.hidden = true;
    if (settingsBtn) settingsBtn.textContent = defaultSettingsLabel;
    banner.hidden = false;
  };

  if (!readConsent()) openConsent();
  document.addEventListener('click', (e) => {
    if ((e.target as HTMLElement | null)?.closest('[data-consent-open]')) openConsent();
  });
  banner?.querySelector('[data-consent-accept]')?.addEventListener('click', () => {
    writeConsent({ stats: true, resume: true });
    banner.hidden = true;
  });
  banner?.querySelector('[data-consent-reject]')?.addEventListener('click', () => {
    writeConsent({ stats: false, resume: false });
    banner.hidden = true;
  });
  settingsBtn?.addEventListener('click', () => {
    if (!more || !banner) return;
    if (more.hidden) {
      more.hidden = false;
      settingsBtn.textContent = settingsBtn.dataset.save ?? 'Kaydet';
    } else {
      const rOpt = banner.querySelector<HTMLInputElement>('[data-consent-opt="resume"]');
      const sOpt = banner.querySelector<HTMLInputElement>('[data-consent-opt="stats"]');
      writeConsent({ stats: Boolean(sOpt?.checked), resume: Boolean(rOpt?.checked) });
      banner.hidden = true;
    }
  });
}
