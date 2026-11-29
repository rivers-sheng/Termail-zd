/* ============================================================
   changelog.js · 日志筛选 + 时间线定位
   依赖：core.js
   挂载点：#logFilter、.log-group、.tl-node
   ============================================================ */
(function(){
  const filter = TZ.$('#logFilter');
  const groups = TZ.$$('.log-group');

  if (filter){
    const btns = [...filter.querySelectorAll('button')];
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      const branch = b.dataset.branch;
      groups.forEach(g => {
        g.dataset.hidden = (branch !== 'all' && g.dataset.branch !== branch) ? 'true' : 'false';
      });
    }));
  }

  /* ---------- 时间线点击定位 ---------- */
  TZ.$$('.tl-node').forEach(node => {
    node.addEventListener('click', () => {
      const ver = node.dataset.ver;
      const items = TZ.$$('.log-item');
      for (const item of items){
        const verEl = item.querySelector('.log-ver');
        if (verEl && verEl.textContent.includes(ver.replace('v',''))){
          const details = item.closest('details.log-more');
          if (details) details.open = true;
          const group = item.closest('.log-group');
          if (group && group.dataset.hidden === 'true'){
            TZ.$$('#logFilter button').forEach(x => x.classList.remove('active'));
            TZ.$('#logFilter button[data-branch="all"]').classList.add('active');
            TZ.$$('.log-group').forEach(g => g.dataset.hidden = 'false');
          }
          setTimeout(() => {
            TZ.scrollTo(item, 120);
            item.style.transition = 'background .3s';
            item.style.background = 'var(--accent-soft)';
            setTimeout(() => item.style.background = '', 1500);
          }, 100);
          return;
        }
      }
      TZ.toast('未找到 ' + ver);
    });
  });
})();