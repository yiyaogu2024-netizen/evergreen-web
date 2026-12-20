(() => {
  const key = 'greyhaven.uiLanguage';
  const param = 'uiLang';
  const valid = v => v === 'zh' || v === 'en';
  const read = () => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = v => { try { localStorage.setItem(key, v); } catch {} };
  const current = () => document.body.classList.contains('bilingual') ? 'zh' : 'en';
  const controls = '#lang, #language, #lang2, #langBtn';
  const fromUrl = new URL(location.href).searchParams.get(param);
  let chosen = valid(fromUrl) ? fromUrl : valid(read()) ? read() : current();

  // Use each page's existing switch so its translated dynamic content stays in sync.
  function apply(v) {
    if (current() !== v) {
      const button = document.querySelector(controls);
      if (button) button.click();
      else document.body.classList.toggle('bilingual', v === 'zh');
    }
    document.documentElement.lang = v;
    chosen = v;
  }
  function localUrl(value) {
    try {
      const u = new URL(value, location.href);
      if (!/^(file:|https?:)$/.test(u.protocol) || u.protocol !== location.protocol ||
          u.host !== location.host || !/\.html?$/i.test(u.pathname)) return null;
      return u;
    } catch { return null; }
  }
  function siteFamily(u) {
    const name = u.pathname.split('/').pop().toLowerCase();
    if (name === 'greyhaven-game-home.html' || name === 'index.html') return 'game';
    if (/^greyhaven-research(?:-.*)?\.html$/.test(name)) return 'research';
    if (/^greyhaven-.*\.html$/.test(name)) return 'gazette';
    if (/^st-alder(?:-.*)?\.html$/.test(name)) return 'parish';
    if (/^growup(?:-.*)?\.html$/.test(name)) return 'growup';
    if (/^verdant-.*\.html$/.test(name) || name === 'evergreen-home.html' || name === 'evergreen-prototype.html') return 'verdant';
    if (name === 'gloogle.html') return 'gloogle';
    if (name === 'jamie-notes.html') return 'journal';
    if (name === 'final-investigation.html' || name === 'after-the-fog.html') return 'investigation';
    return null;
  }
  const thisFamily = siteFamily(new URL(location.href));
  function setDestinationTab(element, u) {
    const destination = siteFamily(u);
    if (!thisFamily || !destination || thisFamily === destination) return;
    element.target = '_blank';
    const rel = new Set((element.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
    rel.add('noopener');
    element.setAttribute('rel', [...rel].join(' '));
  }
  function decorate(root = document) {
    root.querySelectorAll('a[href]').forEach(a => {
      const raw = a.getAttribute('href');
      if (!raw || raw.startsWith('#')) return;
      const u = localUrl(raw);
      if (u) { u.searchParams.set(param, chosen); a.href = u.href; setDestinationTab(a, u); }
    });
    root.querySelectorAll('form').forEach(form => {
      const u = localUrl(form.getAttribute('action') || location.href);
      if (!u || (form.method || 'get').toLowerCase() !== 'get') return;
      let field = form.querySelector('input[name="' + param + '"]');
      if (!field) {
        field = document.createElement('input');
        field.type = 'hidden'; field.name = param; form.append(field);
      }
      field.value = chosen;
      setDestinationTab(form, u);
    });
  }
  apply(chosen);
  save(chosen);
  decorate();
  function prepareLink(e) {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || (a.getAttribute('href') || '').startsWith('#')) return;
    const u = localUrl(a.getAttribute('href'));
    if (u) { u.searchParams.set(param, chosen); a.href = u.href; setDestinationTab(a, u); }
  }
  ['click', 'auxclick', 'contextmenu'].forEach(type =>
    document.addEventListener(type, prepareLink, true));
  document.addEventListener('click', e => {
    if (!e.target.closest(controls)) return;
    // Existing page handlers run before this bubbling listener.
    chosen = current();
    save(chosen);
    try {
      const u = new URL(location.href);
      u.searchParams.set(param, chosen);
      history.replaceState(history.state, '', u.href);
    } catch {}
    decorate();
  });
  document.addEventListener('submit', e => {
    const field = e.target.querySelector('input[name="' + param + '"]');
    if (field) field.value = chosen;
  }, true);
  window.addEventListener('storage', e => {
    if (e.key === key && valid(e.newValue)) {
      apply(e.newValue); decorate();
    }
  });
  window.addEventListener('pageshow', e => {
    if (e.persisted) {
      const stored = read();
      if (valid(stored)) { apply(stored); decorate(); }
    }
  });
})();
