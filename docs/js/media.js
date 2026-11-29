/* ============================================================
   media.js · 媒体懒加载 + Lightbox
   依赖：core.js
   用法：
     <figure class="media" data-type="webp" data-src="assets/video/x.webp"></figure>
     <figure class="media" data-type="mp4"  data-src="assets/video/x.mp4" data-poster="assets/video/x.jpg"></figure>
     <figure class="media" data-type="jpg"  data-src="assets/video/x.jpg"></figure>
   ============================================================ */
(function(){
  const root = 'assets/video/';
  const reduce = TZ.prefersReducedMotion();

  const resolve = src => src.startsWith('http') || src.startsWith('/') ? src : root + src;

  TZ.$$('.media[data-type]').forEach(fig => {
    const type = fig.dataset.type;
    const src = resolve(fig.dataset.src || '');
    const poster = fig.dataset.poster ? resolve(fig.dataset.poster) : '';

    if (type === 'webp'){
      // 减少动画时，换同名 jpg（如果存在）
      if (reduce){
        const jpg = src.replace(/\.webp$/, '.jpg');
        const img = document.createElement('img');
        img.src = jpg;
        img.alt = fig.dataset.alt || '';
        img.loading = 'lazy';
        fig.appendChild(img);
        // 如果 jpg 加载失败，退回原 webp 首帧
        img.onerror = () => {
          img.onerror = null;
          img.src = src;
        };
      } else {
        const img = document.createElement('img');
        img.src = src;
        img.alt = fig.dataset.alt || '';
        img.loading = 'lazy';
        img.classList.add('auto');
        fig.appendChild(img);
      }
    } else if (type === 'mp4'){
      const video = document.createElement('video');
      video.src = src;
      if (poster) video.poster = poster;
      video.controls = true;
      video.preload = 'none';
      video.playsInline = true;
      video.className = 'video';
      fig.appendChild(video);
    } else if (type === 'jpg'){
      const img = document.createElement('img');
      img.src = src;
      img.alt = fig.dataset.alt || '';
      img.loading = 'lazy';
      fig.appendChild(img);
    }

    // 角标
    const badge = document.createElement('span');
    badge.className = 'media-badge';
    badge.textContent = type.toUpperCase();
    fig.appendChild(badge);

    // lightbox
    if (type !== 'mp4'){
      fig.addEventListener('click', () => openLightbox(src, fig.dataset.alt || ''));
    }
  });

  /* ---------- Lightbox ---------- */
  let lb = null;
  function openLightbox(src, alt){
    if (!lb){
      lb = document.createElement('div');
      lb.className = 'lightbox';
      lb.innerHTML = '<img alt=""><button class="lightbox-close">✕</button>';
      document.body.appendChild(lb);
      lb.addEventListener('click', e => {
        if (e.target === lb || e.target.classList.contains('lightbox-close')){
          closeLightbox();
        }
      });
    }
    const img = lb.querySelector('img');
    img.src = src;
    img.alt = alt;
    lb.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){
    if (!lb) return;
    lb.classList.remove('show');
    document.body.style.overflow = '';
  }
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
})();