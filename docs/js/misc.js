/* ============================================================
   misc.js · 杂项
   依赖：core.js
   功能：分享、数字滚动、FAQ 增强、本地访问计数
   ============================================================ */
(function(){

  /* ---------- 分享 ---------- */
  const shareBtn = TZ.$('#shareBtn');
  if (shareBtn) shareBtn.addEventListener('click', () => TZ.copy(location.href));

  /* ---------- 统计数字滚动 ---------- */
  const els = TZ.$$('.stat-item .num[data-count]');
  if (els.length && 'IntersectionObserver' in window){
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        obs.unobserve(el);
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const isFloat = !Number.isInteger(target);
        const start = performance.now();
        const duration = 900;
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = (isFloat ? val.toFixed(1) : Math.round(val)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, {threshold: 0.3});
    els.forEach(el => obs.observe(el));
  }

  /* ---------- FAQ 增强：只允许一个展开（可选） ---------- */
  const faqList = TZ.$$('#faq details');
  faqList.forEach(d => {
    d.addEventListener('toggle', () => {
      if (d.open){
        faqList.forEach(o => { if (o !== d) o.open = false; });
      }
    });
  });

  /* ---------- 本地访问计数（仅本地，不上报） ---------- */
  const count = TZ.store.get('visit-count', 0) + 1;
  TZ.store.set('visit-count', count);
  const visitEl = TZ.$('#visitCount');
  if (visitEl) visitEl.textContent = count;
})();