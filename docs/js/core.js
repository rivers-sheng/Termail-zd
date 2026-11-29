/* ============================================================
   core.js · 全局工具层
   依赖：无
   暴露：window.TZ
   ============================================================ */
(function(){
  if (window.TZ) return;

  const TZ = {};

  /* ---------- DOM ---------- */
  TZ.$  = (sel, root = document) => root.querySelector(sel);
  TZ.$$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- 本地存储 ---------- */
  const PREFIX = 'termail-zd:';
  TZ.store = {
    get(key, fallback = null){
      try {
        const raw = localStorage.getItem(PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch(e){ return fallback; }
    },
    set(key, val){
      try { localStorage.setItem(PREFIX + key, JSON.stringify(val)); return true; }
      catch(e){ return false; }
    },
    remove(key){
      try { localStorage.removeItem(PREFIX + key); } catch(e){}
    }
  };

  /* ---------- 防抖 ---------- */
  TZ.debounce = (fn, wait = 200) => {
    let t;
    return function(...args){
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  };

  /* ---------- Toast ---------- */
  TZ.toast = (msg, opts = {}) => {
    const { type = 'info', duration = 1800 } = opts;
    let t = document.getElementById('toast');
    if (!t){
      t = document.createElement('div');
      t.id = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.dataset.type = type;
    t.classList.add('show');
    clearTimeout(TZ._toastTimer);
    TZ._toastTimer = setTimeout(() => t.classList.remove('show'), duration);
  };

  /* ---------- 复制 ---------- */
  TZ.copy = (text) => {
    const done = () => TZ.toast('已复制: ' + (text.length > 40 ? text.slice(0, 40) + '…' : text), {type:'ok'});
    if (navigator.clipboard && window.isSecureContext){
      return navigator.clipboard.writeText(text).then(done).catch(() => {
        TZ._fallbackCopy(text); done();
      });
    }
    TZ._fallbackCopy(text); done();
  };
  TZ._fallbackCopy = (text) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch(e){}
    document.body.removeChild(ta);
  };

  /* ---------- 设备 / 偏好 ---------- */
  TZ.isMobile = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  TZ.prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 滚动 ---------- */
  TZ.scrollTo = (el, offset = 80) => {
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({top, behavior:'smooth'});
  };

  window.TZ = TZ;
})();