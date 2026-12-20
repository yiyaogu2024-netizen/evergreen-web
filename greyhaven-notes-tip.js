(() => {
  const tip = document.getElementById('notes-tip');
  const close = document.getElementById('notes-tip-close');
  if (!tip || !close) return;
  const key = 'greyhaven.notesTipDismissed';
  let dismissed = false;
  try { dismissed = sessionStorage.getItem(key) === '1'; } catch {}
  if (!dismissed) window.setTimeout(() => { tip.hidden = false; }, 6000);
  close.addEventListener('click', () => {
    tip.hidden = true;
    try { sessionStorage.setItem(key, '1'); } catch {}
  });
})();
