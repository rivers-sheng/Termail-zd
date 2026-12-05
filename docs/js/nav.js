/* ============================================================
   nav.js · 进度条 / 导航高亮 / 回到顶部
   依赖：core.js
   挂载点：#progress、#nav、#toTop
   ============================================================ */
(function(){
  const bar = TZ.$('#progress');
  const nav = TZ.$('#nav');
  const toTop = TZ.$('#toTop');
  const links = TZ.$$('.nav-links a');
  const sections = links.map(a => TZ.$(a.getAttribute('href'))).filter(Boolean);

  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.width = max > 0 ? (h.scrollTop / max * 100) + '%' : '0%';
    if (toTop) toTop.classList.toggle('show', h.scrollTop > 400);
    if (nav) nav.classList.toggle('scrolled', h.scrollTop > 10);

    let current = null;
    for (const s of sections){
      if (s.getBoundingClientRect().top <= 120) current = s.id;
    }
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  if (toTop) toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
})();