/* ============================================================
   keyboard.js · 快捷键 + 快捷键面板
   依赖：core.js
   挂载点：#kbdBtn、#kbdModal、#kbdModalClose、#cmdSearch
   ============================================================ */
(function(){
  const search = TZ.$('#cmdSearch');
  const kbdModal = TZ.$('#kbdModal');
  const kbdBtn = TZ.$('#kbdBtn');
  const kbdClose = TZ.$('#kbdModalClose');

  if (kbdBtn) kbdBtn.addEventListener('click', () => {
    if (kbdModal) kbdModal.classList.add('show');
  });
  if (kbdClose) kbdClose.addEventListener('click', () => kbdModal.classList.remove('show'));
  if (kbdModal) kbdModal.addEventListener('click', e => {
    if (e.target === kbdModal) kbdModal.classList.remove('show');
  });
  window.__openKbd = () => kbdModal && kbdModal.classList.add('show');

  document.addEventListener('keydown', e => {
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;

    if (e.key === '/' && !typing){
      e.preventDefault();
      if (search){
        search.focus();
        TZ.scrollTo(search, 120);
      }
      return;
    }
    if (e.key === 'Escape'){
      if (typing && search){
        search.value = '';
        search.dispatchEvent(new Event('input'));
        search.blur();
      }
      TZ.$$('.modal-backdrop.show').forEach(m => m.classList.remove('show'));
      return;
    }
    if (typing) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === 't' || e.key === 'T'){ window.__toggleTheme && window.__toggleTheme(); return; }
    if (e.key === 'c' || e.key === 'C'){ window.__cycleAccent && window.__cycleAccent(); return; }
    if (e.key === '?'){ window.__openKbd && window.__openKbd(); return; }
    if (e.key === 'r' || e.key === 'R'){
      const b = TZ.$('#randomCmd');
      if (b) b.click();
      return;
    }
    if (e.key === 'h' || e.key === 'H'){
      window.scrollTo({top:0, behavior:'smooth'});
      return;
    }
  });
})();