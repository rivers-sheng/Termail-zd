/* ============================================================
   terminal.js · 模拟终端
   依赖：core.js、commands-data.js
   挂载点：#termBody、#termInput、#termFallback、#termWrap
   ============================================================ */
(function(){
  const wrap     = TZ.$('#termWrap');
  const body     = TZ.$('#termBody');
  const input    = TZ.$('#termInput');
  const fallback = TZ.$('#termFallback');
  const fsBtn    = TZ.$('#termFallbackBtn');
  const tryBtn   = TZ.$('#termTryBtn');
  if (!wrap || !body || !input) return;

  /* ---------- 手机端降级 ---------- */
  const isMobile = TZ.isMobile() || window.matchMedia('(pointer: coarse)').matches;
  const userChoice = TZ.store.get('terminal-mode', null); // 'show' | 'hide'

  function applyMode(){
    const hide = isMobile && userChoice !== 'show';
    wrap.style.display = hide ? 'none' : '';
    if (fallback) fallback.style.display = hide ? '' : 'none';
  }
  applyMode();

  if (fsBtn){
    fsBtn.addEventListener('click', () => {
      TZ.scrollTo(TZ.$('#commands'));
      TZ.toast('已跳转到命令速查');
    });
  }
  if (tryBtn){
    tryBtn.addEventListener('click', () => {
      TZ.store.set('terminal-mode', 'show');
      applyMode();
      setTimeout(() => input.focus(), 100);
    });
  }

  /* ---------- 工具 ---------- */
  const escapeHtml = s => String(s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const rand  = (a,b) => Math.floor(Math.random()*(b-a+1))+a;

  let busy = false;
  let abortFlag = false;

  const printRaw = (html, cls='') => {
    const div = document.createElement('div');
    if (cls) div.className = cls;
    div.innerHTML = html;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
    return div;
  };

  const printLines = async (lines, delay=35) => {
    for (const line of lines){
      if (abortFlag) return;
      if (typeof line === 'string') printRaw(line);
      else printRaw(line.text, line.cls || '');
      await sleep(delay);
    }
  };

  /* ---------- 虚拟文件系统 ---------- */
  const VFS = {
    '/':                        ['bin','etc','home','tmp','var','data'],
    '/bin':                     ['sh','ls','cat','echo','termail'],
    '/etc':                     ['hosts','resolv.conf','passwd'],
    '/home':                    ['termail'],
    '/home/termail':            ['notes.txt','.ssh','projects','.profile'],
    '/home/termail/.ssh':       ['id_rsa','id_rsa.pub','known_hosts','config'],
    '/home/termail/projects':   ['demo.cpp','README.md'],
    '/tmp':                     [],
    '/var':                     ['log'],
    '/var/log':                 ['termail.log','http.log'],
    '/data':                    ['data'],
    '/data/data':               ['com.termail.zd'],
    '/data/data/com.termail.zd':['files'],
    '/data/data/com.termail.zd/files': ['Self-check.txt','http_users.json','sessions']
  };

  const isDir = p => VFS[p] !== undefined;

  const resolvePath = (p, cwd) => {
    if (!p) return cwd;
    let path = p.startsWith('/') ? p : (cwd === '/' ? '' : cwd) + '/' + p;
    const parts = path.split('/').filter(Boolean);
    const stack = [];
    for (const part of parts){
      if (part === '.') continue;
      if (part === '..'){ stack.pop(); continue; }
      stack.push(part);
    }
    return '/' + stack.join('/');
  };

  let cwd  = '/home/termail';
  let user = 'termail';
  const host = 'termail-zd';
  let isRoot = false;

  const promptHtml = (text) =>
    `<span class="p">${isRoot ? '#' : '$'}</span> <span class="c">${escapeHtml(text)}</span>`;

  /* ---------- 进度条 ---------- */
  const runProgress = async (label, duration=900) => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:8px;margin:4px 0;';
    const bar  = document.createElement('div');
    bar.style.cssText = 'flex:1;max-width:240px;height:8px;background:#1e1e22;border-radius:4px;overflow:hidden;';
    const fill = document.createElement('div');
    fill.style.cssText = 'height:100%;width:0%;background:var(--accent);transition:width .1s linear;';
    const pct  = document.createElement('span');
    pct.style.cssText = 'font-size:11.5px;color:#8b8b96;min-width:38px;text-align:right;';
    pct.textContent = '0%';
    bar.appendChild(fill);
    row.appendChild(bar);
    row.appendChild(pct);
    body.appendChild(row);
    printRaw(`<span class="o">${escapeHtml(label)}</span>`);

    const start = performance.now();
    while (true){
      if (abortFlag){ row.remove(); return false; }
      const t = Math.min((performance.now() - start) / duration, 1);
      const v = Math.floor(t * 100);
      fill.style.width = v + '%';
      pct.textContent = v + '%';
      if (t >= 1) break;
      await sleep(50);
    }
    await sleep(100);
    row.remove();
    return true;
  };

  /* ---------- 命令实现 ---------- */
  const CMD = {};

  CMD.help = async (args) => {
    if (args[0]){
      const c = window.COMMANDS_BY_NAME && window.COMMANDS_BY_NAME[args[0]];
      if (!c){ printRaw(`help: 没有 ${escapeHtml(args[0])} 的说明`, 'err'); return; }
      await printLines([
        { text: c.name, cls:'ok' },
        { text: '  ' + c.desc, cls:'' },
        { text: '  用法: ' + c.usage, cls:'o' },
        { text: '  分类: ' + c.cat + ' · 平台: ' + (c.platform || '-'), cls:'o' }
      ], 20);
      return;
    }
    await printLines([
      { text: 'Termail-zd 内置命令（部分）:', cls:'ok' },
      { text: '  help [命令]      查看命令说明', cls:'o' },
      { text: '  more [关键词]    查看扩展命令', cls:'o' },
      { text: '  ls / cd / pwd    目录操作', cls:'o' },
      { text: '  cat / touch / rm 文件操作', cls:'o' },
      { text: '  edit <文件>      图形化编辑器（模拟）', cls:'o' },
      { text: '  serve / stop     HTTP 服务（模拟）', cls:'o' },
      { text: '  ssh / ssh-host   SSH（模拟）', cls:'o' },
      { text: '  ping / curl      网络工具（模拟）', cls:'o' },
      { text: '  clear / Ctrl+L   清屏', cls:'o' },
      { text: '  Tab 补全，↑↓ 历史，Ctrl+C 中断', cls:'o' }
    ], 22);
  };

  CMD.more = async (args) => {
    const kw = (args[0] || '').toLowerCase();
    const list = [
      ['gcc / g++',       'C/C++ 编译器（需 Termux）'],
      ['python / pip',    'Python（需 Termux）'],
      ['git',             '版本控制（需 Termux）'],
      ['vim / nano',      '终端编辑器'],
      ['node / npm',      'Node.js（需 Termux）'],
      ['curl / wget',     '网络工具'],
      ['zip / unzip',     '压缩工具'],
      ['lua',             'Lua 5.4 脚本']
    ];
    await printLines(
      [{ text: '外部扩展命令（需 Termux 或 Root）:', cls:'ok' }]
        .concat(list
          .filter(([n,d]) => !kw || n.toLowerCase().includes(kw) || d.toLowerCase().includes(kw))
          .map(([n,d]) => ({ text: `  ${n.padEnd(14)} ${d}`, cls:'o' }))
        ),
      25
    );
  };

  CMD.ver = async () => {
    await printLines([
      { text: 'Termail-zd v6.6.1', cls:'ok' },
      { text: '  Qt 6.5.0 · C++17 · NDK 25.1', cls:'o' },
      { text: '  APK ≈ 10.8 MB · release', cls:'o' }
    ], 35);
  };

  CMD.ls = async (args) => {
    const target = resolvePath(args[0] || '', cwd);
    if (!isDir(target)){
      printRaw(`ls: ${escapeHtml(target)}: No such file or directory`, 'err');
      return;
    }
    const list = VFS[target];
    if (!list.length){ printRaw('（空目录）', 'o'); return; }
    const colored = list.map(name => {
      const p = target === '/' ? '/' + name : target + '/' + name;
      return isDir(p)
        ? `<span style="color:#5aa9ff;font-weight:600;">${escapeHtml(name)}/</span>`
        : escapeHtml(name);
    });
    for (let i = 0; i < colored.length; i += 4){
      printRaw(colored.slice(i, i + 4).join('    '));
      await sleep(15);
    }
  };

  CMD.cd = async (args) => {
    const target = resolvePath(args[0] || '/home/termail', cwd);
    if (!isDir(target)){
      printRaw(`cd: ${escapeHtml(target)}: No such file or directory`, 'err');
      return;
    }
    cwd = target;
  };

  CMD.pwd = async () => printRaw(escapeHtml(cwd), 'o');

  CMD.cat = async (args) => {
    if (!args[0]){ printRaw('cat: 缺少文件名', 'err'); return; }
    const target = resolvePath(args[0], cwd);
    if (isDir(target)){ printRaw(`cat: ${escapeHtml(target)}: Is a directory`, 'err'); return; }
    const fname = target.split('/').pop();
    const parent = target.slice(0, target.lastIndexOf('/')) || '/';
    if (!VFS[parent] || !VFS[parent].includes(fname)){
      printRaw(`cat: ${escapeHtml(target)}: No such file or directory`, 'err');
      return;
    }
    if (fname === 'Self-check.txt'){
      await printLines([
        '# Termail Self-check v1',
        'builtin=ok', 'ssh=pending', 'gcc=not_found',
        'python=not_found', 'git=not_found'
      ], 28);
    } else if (fname === 'notes.txt'){
      await printLines([
        'TODO:',
        '- 修一下 ssh 交互模式的 TTY 检测',
        '- serve 的路径穿越要再测一遍',
        '- 编辑器行号在横屏下再验证'
      ], 28);
    } else if (fname === 'id_rsa.pub'){
      printRaw('ssh-rsa AAAAB3NzaC1yc2EAAAADAQAB... termail@termail-zd', 'o');
    } else if (fname.endsWith('.json')){
      printRaw('拒绝显示：该文件包含敏感配置', 'err');
    } else if (fname === '.profile'){
      await printLines(['export PATH=$PATH:/data/bin', 'alias ll="ls -l"'], 28);
    } else {
      printRaw(`（模拟文件 ${escapeHtml(fname)}，内容未加载）`, 'o');
    }
  };

  CMD.echo = async (args) => printRaw(escapeHtml(args.join(' ')));
  CMD.date = async () => printRaw(new Date().toString(), 'o');
  CMD.whoami = async () => printRaw(user, 'o');
  CMD.uname = async (args) => {
    if (args.includes('-a')) printRaw('Linux localhost 6.1.0-android14 aarch64 Toybox', 'o');
    else printRaw('Linux', 'o');
  };
  CMD.sleep = async (args) => {
    const s = parseFloat(args[0]);
    if (!s || s <= 0){ printRaw('sleep: 缺少或无效的秒数', 'err'); return; }
    if (s > 5){ printRaw('sleep: 模拟环境最多 5 秒', 'err'); return; }
    await sleep(s * 1000);
  };

  CMD.mkdir = async (args) => {
    if (!args[0]){ printRaw('mkdir: 缺少目录名', 'err'); return; }
    const target = resolvePath(args[0], cwd);
    if (isDir(target)){ printRaw(`mkdir: ${escapeHtml(target)}: File exists`, 'err'); return; }
    const parent = target.slice(0, target.lastIndexOf('/')) || '/';
    const name = target.split('/').pop();
    if (!isDir(parent)){ printRaw(`mkdir: ${escapeHtml(parent)}: No such file or directory`, 'err'); return; }
    VFS[parent].push(name);
    VFS[target] = [];
  };

  CMD.touch = async (args) => {
    if (!args[0]){ printRaw('touch: 缺少文件名', 'err'); return; }
    const target = resolvePath(args[0], cwd);
    const parent = target.slice(0, target.lastIndexOf('/')) || '/';
    const name = target.split('/').pop();
    if (!isDir(parent)){ printRaw(`touch: ${escapeHtml(parent)}: No such file or directory`, 'err'); return; }
    if (!VFS[parent].includes(name)) VFS[parent].push(name);
  };

  CMD.rm = async (args) => {
    const flags = args.filter(a => a.startsWith('-'));
    const names = args.filter(a => !a.startsWith('-'));
    if (!names.length){ printRaw('rm: 缺少文件名', 'err'); return; }
    const recursive = flags.some(f => f.includes('r') || f.includes('R'));

    for (const n of names){
      const target = resolvePath(n, cwd);
      const parent = target.slice(0, target.lastIndexOf('/')) || '/';
      const name = target.split('/').pop();
      if (!isDir(parent) || !VFS[parent].includes(name)){
        printRaw(`rm: ${escapeHtml(target)}: No such file or directory`, 'err');
        continue;
      }
      if (isDir(target) && !recursive){
        printRaw(`rm: ${escapeHtml(target)}: Is a directory (use -r)`, 'err');
        continue;
      }
      if (recursive){
        // 递归删除
        const stack = [target];
        while (stack.length){
          const p = stack.pop();
          if (VFS[p]){
            for (const child of VFS[p]){
              stack.push(p === '/' ? '/' + child : p + '/' + child);
            }
            delete VFS[p];
          }
        }
      }
      VFS[parent] = VFS[parent].filter(x => x !== name);
    }
  };

  CMD.edit = async (args) => {
    if (!args[0]){ printRaw('edit: 缺少文件名', 'err'); return; }
    printRaw(`打开编辑器: ${escapeHtml(args[0])}`, 'ok');
    await sleep(120);
    printRaw('（图形化编辑器是 Qt 窗口，这里是模拟环境）', 'o');
  };
  CMD.nano   = CMD.edit;
  CMD.create = async (args) => {
    if (!args[0]){ printRaw('create: 缺少文件名', 'err'); return; }
    await CMD.touch([args[0]]);
    await CMD.edit(args);
  };

  CMD.serve = async () => {
    const ok = await runProgress('启动 HTTP 服务…', 900);
    if (!ok) return;
    await printLines([
      { text: 'HTTP 服务已启动', cls:'ok' },
      { text: '  监听  http://127.0.0.1:8080', cls:'o' },
      { text: '  用户  admin（密码存哈希）', cls:'o' },
      { text: '  线程  独立 worker', cls:'o' },
      { text: '  输入 stop 停止', cls:'o' }
    ], 35);
  };
  CMD.stop = async () => printRaw('没有正在运行的服务', 'err');

  CMD.ssh = async (args) => {
    if (!args.length){ printRaw('usage: ssh [user@]host [-p port]', 'err'); return; }
    printRaw(`ssh: 连接 ${escapeHtml(args[0])} …`, 'o');
    await sleep(600);
    printRaw('Warning: 当前环境无 TTY，交互式 ssh 可能失败', 'err');
    printRaw('v6.6.1 已加入护栏，不会崩溃，但无法进入交互会话', 'o');
  };

  CMD['ssh-host'] = async (args) => {
    const sub = (args[0] || 'list').toLowerCase();
    if (sub === 'list'){
      await printLines([
        { text: '=== SSH 主机列表 ===', cls:'ok' },
        { text: '  dev   → root@192.168.1.10:22', cls:'o' },
        { text: '  pi    → pi@raspberrypi.local:22', cls:'o' }
      ], 30);
    } else if (sub === 'add'){
      if (args.length < 3){ printRaw('usage: ssh-host add <名> <用户@主机> [-p 端口]', 'err'); return; }
      printRaw(`已添加主机: ${escapeHtml(args[1])}`, 'ok');
    } else if (sub === 'rm'){
      if (args.length < 2){ printRaw('usage: ssh-host rm <名>', 'err'); return; }
      printRaw(`已删除: ${escapeHtml(args[1])}`, 'o');
    } else if (sub === 'show'){
      if (args.length < 2){ printRaw('usage: ssh-host show <名>', 'err'); return; }
      printRaw(`主机: ${escapeHtml(args[1])}`, 'ok');
      printRaw('  用户: root', 'o');
      printRaw('  地址: 192.168.1.10', 'o');
      printRaw('  端口: 22', 'o');
    } else {
      printRaw('usage: ssh-host add|list|rm|show', 'err');
    }
  };

  CMD.ping = async (args) => {
    const host = args[0] || '127.0.0.1';
    printRaw(`PING ${escapeHtml(host)} (${escapeHtml(host)}) 56(84) bytes of data.`, 'o');
    for (let i = 1; i <= 4; i++){
      if (abortFlag) return;
      await sleep(350);
      printRaw(`64 bytes from ${escapeHtml(host)}: icmp_seq=${i} ttl=64 time=${(rand(1,9) + Math.random()).toFixed(2)} ms`, 'o');
    }
    printRaw('', '');
    printRaw(`--- ${escapeHtml(host)} ping statistics ---`, 'o');
    printRaw('4 packets transmitted, 4 received, 0% packet loss', 'ok');
  };

  CMD.curl = async (args) => {
    const url = args[0];
    if (!url){ printRaw('curl: 缺少 URL', 'err'); return; }
    printRaw(`*   Trying ${escapeHtml(url)}...`, 'o');
    await sleep(400);
    printRaw('* Connected', 'o');
    printRaw('> GET / HTTP/1.1', 'o');
    printRaw('> Host: 127.0.0.1:8080', 'o');
    await sleep(300);
    printRaw('< HTTP/1.1 200 OK', 'ok');
    printRaw('< Content-Type: text/html; charset=utf-8', 'o');
    printRaw('<', 'o');
    printRaw('<html><body><h1>Termail serve</h1></body></html>', '');
  };

  CMD.history = async () => {
    if (!history.length){ printRaw('（无历史）', 'o'); return; }
    history.forEach((h, i) => printRaw(`  ${String(i+1).padStart(3)}  ${escapeHtml(h)}`, 'o'));
  };

  CMD.clear = async () => { body.innerHTML = ''; };
  CMD.exit = async () => printRaw('模拟终端不退出，继续玩吧', 'o');

  /* ---------- 别名 ---------- */
  const ALIAS = {
    'cls': 'clear',
    'll': 'ls',
    '?': 'help',
    'ssh_host': 'ssh-host'
  };

  /* ---------- 未知命令 ---------- */
  const notFound = (name) => {
    const keys = Object.keys(CMD);
    const sug = keys.filter(k => k.toLowerCase().startsWith(name.toLowerCase().slice(0, 2))).slice(0, 3);
    printRaw(`sh: ${escapeHtml(name)}: command not found`, 'err');
    // 如果命令在速查里但模拟不支持，给个提示
    const meta = window.COMMANDS_BY_NAME && window.COMMANDS_BY_NAME[name];
    if (meta && meta.simulated === false){
      printRaw(`提示: ${escapeHtml(name)} 存在于命令速查，但模拟终端不支持`, 'o');
    } else if (sug.length){
      printRaw(`你是不是想输入: ${sug.join(', ')}`, 'o');
    }
  };

  /* ---------- 执行 ---------- */
  const history = [];
  let histIdx = -1;

  const run = async (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    history.push(trimmed);
    histIdx = history.length;

    printRaw(promptHtml(trimmed));

    const parts = trimmed.split(/\s+/);
    const cmdName = parts[0].toLowerCase();
    const args = parts.slice(1);
    const real = ALIAS[cmdName] || cmdName;

    if (CMD[real]){
      busy = true;
      abortFlag = false;
      try { await CMD[real](args); }
      catch(e){ printRaw('内部错误: ' + escapeHtml(e.message || e), 'err'); }
      busy = false;
    } else {
      notFound(parts[0]);
    }
    body.scrollTop = body.scrollHeight;
  };

  /* ---------- 输入 ---------- */
  input.addEventListener('keydown', async (e) => {
    if (e.key === 'Enter'){
      if (busy){ TZ.toast('命令执行中…'); return; }
      const v = input.value;
      input.value = '';
      await run(v);
    } else if (e.key === 'ArrowUp'){
      if (histIdx > 0){ histIdx--; input.value = history[histIdx] || ''; }
      e.preventDefault();
    } else if (e.key === 'ArrowDown'){
      if (histIdx < history.length - 1){ histIdx++; input.value = history[histIdx] || ''; }
      else { histIdx = history.length; input.value = ''; }
      e.preventDefault();
    } else if (e.key === 'Tab'){
      e.preventDefault();
      const v = input.value;
      if (!v) return;
      const cand = Object.keys(CMD).filter(k => k.startsWith(v.toLowerCase()));
      if (cand.length === 1) input.value = cand[0] + ' ';
      else if (cand.length > 1){
        printRaw(promptHtml(v));
        printRaw(cand.map(escapeHtml).join('    '), 'o');
      }
    } else if (e.key === 'l' && e.ctrlKey){
      e.preventDefault();
      body.innerHTML = '';
    } else if (e.key === 'c' && e.ctrlKey){
      e.preventDefault();
      abortFlag = true;
      printRaw('^C', 'err');
      input.value = '';
    }
  });

  // 点击终端区域聚焦输入框（仅桌面）
  if (!isMobile){
    body.addEventListener('click', () => input.focus());
  }
})();