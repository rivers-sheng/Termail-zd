/* ============================================================
   theme.js · 主题与主题色
   依赖：core.js
   挂载点：#themeBtn、#accentBtn
   ============================================================ */
(function(){
  const root = document.documentElement;
  const themeBtn = TZ.$('#themeBtn');
  const accentBtn = TZ.$('#accentBtn');

  const savedTheme = TZ.store.get('theme', 'dark');
  const savedAccent = TZ.store.get('accent', 'green');
  root.setAttribute('data-theme', savedTheme);
  root.setAttribute('data-accent', savedAccent);

  const ACCENTS = ['green', 'blue', 'purple', 'orange'];
  const ACCENT_LABEL = { green:'绿色', blue:'蓝色', purple:'紫色', orange:'橙色' };
  const ACCENT_ICON  = { green:'🟢', blue:'🔵', purple:'🟣', orange:'🟠' };

  const syncTheme = () => {
    if (themeBtn) themeBtn.textContent = root.getAttribute('data-theme') === 'dark' ? '◐' : '☀';
  };
  const syncAccent = () => {
    if (accentBtn) accentBtn.textContent = ACCENT_ICON[root.getAttribute('data-accent')] || '🎨';
  };

  const toggleTheme = () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    TZ.store.set('theme', next);
    syncTheme();
    TZ.toast('主题: ' + (next === 'dark' ? '深色' : '浅色'));
  };

  const cycleAccent = () => {
    const cur = root.getAttribute('data-accent');
    const next = ACCENTS[(ACCENTS.indexOf(cur) + 1) % ACCENTS.length];
    root.setAttribute('data-accent', next);
    TZ.store.set('accent', next);
    syncAccent();
    TZ.toast('主题色: ' + ACCENT_LABEL[next]);
  };

  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  if (accentBtn) accentBtn.addEventListener('click', cycleAccent);
  syncTheme();
  syncAccent();

  window.__toggleTheme = toggleTheme;
  window.__cycleAccent = cycleAccent;
})();