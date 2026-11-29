/* ============================================================
   commands-ui.js · 命令速查区
   依赖：core.js、commands-data.js
   挂载点：#cmdGrid、#cmdSearch、#cmdCount、#cmdCats、#cmdTags
   ============================================================ */
(function(){
  const grid    = TZ.$('#cmdGrid');
  const search  = TZ.$('#cmdSearch');
  const countEl = TZ.$('#cmdCount');
  const catsBox = TZ.$('#cmdCats');
  const tagsBox = TZ.$('#cmdTags');
  if (!grid || !search) return;

  const ALL = window.COMMANDS || [];
  const CATS = window.CMD_CATS || [];
  const TAGS = window.CMD_TAGS || [];

  /* ---------- 状态 ---------- */
  let activeCats = new Set();     // 空表示全部
  let activeTags = new Set();
  let compareList = [];
  let favorites = new Set(TZ.store.get('favorites', []));

  /* ---------- 构建分类 chip ---------- */
  if (catsBox){
    catsBox.innerHTML = `<span class="lbl">分类</span>` +
      `<button class="chip active" data-cat="all">全部</button>` +
      CATS.map(c => `<button class="chip" data-cat="${c.id}">${c.label}</button>`).join('');
  }
  if (tagsBox){
    tagsBox.innerHTML = `<span class="lbl">标签</span>` +
      TAGS.map(t => `<button class="chip" data-tag="${t}">${t === '收藏' ? '★ ' : ''}${t}</button>`).join('');
  }

  /* ---------- 渲染 ---------- */
  const escapeHtml = s => String(s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

  function getFiltered(){
    const q = search.value.trim().toLowerCase();
    return ALL.filter(c => {
      if (activeCats.size && !activeCats.has(c.cat)) return false;
      if (activeTags.size){
        if (activeTags.has('收藏')){
          if (!favorites.has(c.name)) return false;
        }
        const others = [...activeTags].filter(t => t !== '收藏');
        if (others.length && !others.some(t => c.tags.includes(t))) return false;
      }
      if (!q) return true;
      return c.name.toLowerCase().includes(q) ||
             c.desc.toLowerCase().includes(q) ||
             c.usage.toLowerCase().includes(q) ||
             (c.tags || []).join(' ').toLowerCase().includes(q);
    });
  }

  function render(){
    const list = getFiltered();
    if (countEl) countEl.textContent = `显示 ${list.length} / ${ALL.length}`;

    if (!list.length){
      grid.innerHTML = '<div class="cmd-empty">没有匹配的命令</div>';
      return;
    }

    grid.innerHTML = list.map(c => {
      const starred = favorites.has(c.name);
      const selected = compareList.includes(c.name);
      const danger = c.tags.includes('危险');
      const tagHtml = c.tags.map(t =>
        `<span class="${t === '危险' ? 'danger' : ''}">${t}</span>`
      ).join('') + (c.platform ? `<span class="plat">${c.platform}</span>` : '');

      return `
        <div class="cmd-item ${selected ? 'selected' : ''} ${danger ? 'is-danger' : ''}" data-name="${c.name}">
          <div class="name">
            <span>${escapeHtml(c.name)}</span>
            <div class="actions">
              <span class="mini star ${starred ? 'starred' : ''}" data-star="${c.name}" title="收藏">${starred ? '★' : '☆'}</span>
              <span class="mini" data-compare="${c.name}" title="加入对比">⇄</span>
              <span class="mini" data-copy="${c.name}" title="复制">📋</span>
            </div>
          </div>
          <div class="desc">${escapeHtml(c.desc)}</div>
          <div class="usage">${escapeHtml(c.usage)}</div>
          <div class="tags">${tagHtml}</div>
        </div>`;
    }).join('');

    bindCardEvents();
  }

  function bindCardEvents(){
    grid.querySelectorAll('.cmd-item').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.mini')) return;
        openDetail(el.dataset.name);
      });
    });
    grid.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const c = ALL.find(x => x.name === btn.dataset.copy);
        if (c) TZ.copy(`${c.name} — ${c.usage}`);
      });
    });
    grid.querySelectorAll('[data-star]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFav(btn.dataset.star);
      });
    });
    grid.querySelectorAll('[data-compare]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCompare(btn.dataset.compare);
      });
    });
  }

  /* ---------- 收藏 ---------- */
  function toggleFav(name){
    if (favorites.has(name)) favorites.delete(name);
    else favorites.add(name);
    TZ.store.set('favorites', [...favorites]);
    render();
  }

  /* ---------- 对比 ---------- */
  function toggleCompare(name){
    const i = compareList.indexOf(name);
    if (i >= 0) compareList.splice(i, 1);
    else {
      if (compareList.length >= 3) compareList.shift();
      compareList.push(name);
    }
    updateCompareBar();
    render();
  }

  const compareBar = TZ.$('#compareBar');
  const compareItems = TZ.$('#compareItems');
  const compareRun = TZ.$('#compareRun');
  const compareClose = TZ.$('#compareClose');
  const compareClear = TZ.$('#compareClear');
  const compareModal = TZ.$('#compareModal');
  const compareContent = TZ.$('#compareContent');

  function updateCompareBar(){
    if (!compareBar) return;
    if (!compareList.length){
      compareBar.classList.remove('show');
      if (compareClear) compareClear.style.display = 'none';
      return;
    }
    compareBar.classList.add('show');
    if (compareClear) compareClear.style.display = '';
    if (compareItems) compareItems.textContent = compareList.join('  ⇄  ');
    if (compareRun){
      compareRun.disabled = compareList.length < 2;
      compareRun.style.opacity = compareList.length < 2 ? '.5' : '1';
    }
  }

  if (compareRun) compareRun.addEventListener('click', () => {
    if (compareList.length < 2 || !compareModal) return;
    const items = compareList.map(n => ALL.find(c => c.name === n));
    const field = (k, vals) => `
      <div class="field">
        <span class="k">${k}</span>
        <span class="v" style="display:flex;gap:16px;flex-wrap:wrap;">
          ${vals.map((v,i) => `<span style="min-width:100px;color:${i===0?'var(--accent)':i===1?'var(--info)':'#b58cff'};">${escapeHtml(v)}</span>`).join('')}
        </span>
      </div>`;
    compareContent.innerHTML = `
      <div style="display:flex;gap:16px;margin-bottom:14px;font-family:JetBrains Mono,monospace;">
        ${items.map((c,i) => `<div style="flex:1;color:${i===0?'var(--accent)':i===1?'var(--info)':'#b58cff'};font-weight:700;">${escapeHtml(c.name)}</div>`).join('')}
      </div>
      ${field('说明', items.map(c => c.desc))}
      ${field('用法', items.map(c => c.usage))}
      ${field('分类', items.map(c => c.cat))}
      ${field('标签', items.map(c => (c.tags||[]).join(', ') || '无'))}
      ${field('平台', items.map(c => c.platform || '-'))}
      ${field('版本', items.map(c => c.since || '-'))}
    `;
    compareModal.classList.add('show');
  });
  if (compareClose) compareClose.addEventListener('click', () => {
    compareList = [];
    updateCompareBar();
    render();
  });
  if (compareClear) compareClear.addEventListener('click', () => {
    compareList = [];
    updateCompareBar();
    render();
  });
  if (compareModal){
    TZ.$('#compareModalClose').addEventListener('click', () => compareModal.classList.remove('show'));
    compareModal.addEventListener('click', e => {
      if (e.target === compareModal) compareModal.classList.remove('show');
    });
  }

  /* ---------- 详情 ---------- */
  const detailModal = TZ.$('#cmdModal');
  function openDetail(name){
    const c = ALL.find(x => x.name === name);
    if (!c || !detailModal) return;

    TZ.$('#cmdModalTitle').textContent = c.name;
    TZ.$('#cmdModalDesc').textContent = c.desc;

    const ex = (c.examples && c.examples.length)
      ? `<div class="field"><span class="k">示例</span><span class="v">${c.examples.map(escapeHtml).join('<br>')}</span></div>`
      : '';

    TZ.$('#cmdModalFields').innerHTML = `
      <div class="field"><span class="k">用法</span><span class="v">${escapeHtml(c.usage)}</span></div>
      <div class="field"><span class="k">分类</span><span class="v">${escapeHtml(c.cat)}</span></div>
      <div class="field"><span class="k">标签</span><span class="v">${(c.tags||[]).join(', ') || '无'}</span></div>
      <div class="field"><span class="k">平台</span><span class="v">${escapeHtml(c.platform || '-')}</span></div>
      <div class="field"><span class="k">引入</span><span class="v">${escapeHtml(c.since || '-')}</span></div>
      <div class="field"><span class="k">模拟</span><span class="v">${c.simulated ? '支持' : '不支持'}</span></div>
      ${ex}
      <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary" id="modalCopyCmd">复制命令</button>
        <button class="btn btn-ghost" id="modalCopyExample">复制示例</button>
        <button class="btn btn-ghost" id="modalTry">在终端试跑</button>
        <button class="btn btn-ghost" id="modalStar">${favorites.has(c.name) ? '★ 已收藏' : '☆ 收藏'}</button>
        <button class="btn btn-ghost" id="modalCompare">⇄ 对比</button>
      </div>
    `;

    TZ.$('#modalCopyCmd').addEventListener('click', () => TZ.copy(c.name));
    TZ.$('#modalCopyExample').addEventListener('click', () => {
      const first = (c.examples && c.examples[0]) || c.usage;
      TZ.copy(first);
    });
    TZ.$('#modalTry').addEventListener('click', () => {
      const termInput = TZ.$('#termInput');
      const termWrap  = TZ.$('#termWrap');
      if (!termInput || !termWrap) { TZ.toast('终端未加载'); return; }
      if (termWrap.style.display === 'none'){
        TZ.store.set('terminal-mode', 'show');
        TZ.toast('请在终端区点击“仍要试用”');
        return;
      }
      TZ.scrollTo(termWrap);
      setTimeout(() => {
        termInput.value = (c.examples && c.examples[0]) || c.name;
        termInput.focus();
      }, 400);
      detailModal.classList.remove('show');
    });
    TZ.$('#modalStar').addEventListener('click', () => {
      toggleFav(c.name);
      openDetail(c.name);
    });
    TZ.$('#modalCompare').addEventListener('click', () => {
      toggleCompare(c.name);
      detailModal.classList.remove('show');
    });

    detailModal.classList.add('show');
  }
  if (detailModal){
    TZ.$('#cmdModalClose').addEventListener('click', () => detailModal.classList.remove('show'));
    detailModal.addEventListener('click', e => {
      if (e.target === detailModal) detailModal.classList.remove('show');
    });
  }

  /* ---------- 筛选事件 ---------- */
  if (catsBox){
    catsBox.addEventListener('click', e => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      const cat = btn.dataset.cat;
      if (cat === 'all'){
        activeCats.clear();
        catsBox.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
        btn.classList.add('active');
      } else {
        catsBox.querySelector('.chip[data-cat="all"]').classList.remove('active');
        if (activeCats.has(cat)){
          activeCats.delete(cat);
          btn.classList.remove('active');
        } else {
          activeCats.add(cat);
          btn.classList.add('active');
        }
        if (!activeCats.size) catsBox.querySelector('.chip[data-cat="all"]').classList.add('active');
      }
      render();
    });
  }

  if (tagsBox){
    tagsBox.addEventListener('click', e => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      const tag = btn.dataset.tag;
      if (activeTags.has(tag)){
        activeTags.delete(tag);
        btn.classList.remove('active');
      } else {
        activeTags.add(tag);
        btn.classList.add('active');
      }
      render();
    });
  }

  search.addEventListener('input', TZ.debounce(render, 120));

  /* ---------- 随机 ---------- */
  const randBtn = TZ.$('#randomCmd');
  if (randBtn) randBtn.addEventListener('click', () => {
    const list = getFiltered();
    if (!list.length){ TZ.toast('当前筛选下没有命令'); return; }
    const pick = list[Math.floor(Math.random() * list.length)];
    let el = grid.querySelector(`.cmd-item[data-name="${pick.name}"]`);
    if (!el){
      search.value = '';
      activeCats.clear();
      activeTags.clear();
      if (catsBox) catsBox.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
      if (catsBox) catsBox.querySelector('.chip[data-cat="all"]').classList.add('active');
      if (tagsBox) tagsBox.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
      render();
      el = grid.querySelector(`.cmd-item[data-name="${pick.name}"]`);
    }
    if (el){
      TZ.scrollTo(el, 140);
      el.classList.remove('flash');
      void el.offsetWidth;
      el.classList.add('flash');
      setTimeout(() => el.classList.remove('flash'), 1200);
      TZ.toast('随机命令: ' + pick.name);
    }
  });

  /* ---------- 导出 ---------- */
  const expBtn = TZ.$('#exportCmd');
  if (expBtn) expBtn.addEventListener('click', () => {
    const list = getFiltered();
    if (!list.length){ TZ.toast('没有可导出的命令'); return; }
    TZ.copy(list.map(c => `${c.name} — ${c.usage} — ${c.desc}`).join('\n'));
  });

  render();
})();