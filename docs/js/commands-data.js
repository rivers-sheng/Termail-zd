/* ============================================================
   commands-data.js · 命令数据
   依赖：无
   暴露：window.COMMANDS、window.CMD_CATS、window.CMD_TAGS
   ============================================================ */
(function(){
  if (window.COMMANDS) return;

  /* ---------- 分类 ---------- */
  window.CMD_CATS = [
    { id: 'core',    label: '核心' },
    { id: 'file',    label: '文件' },
    { id: 'editor',  label: '编辑' },
    { id: 'ssh',     label: 'SSH' },
    { id: 'net',     label: '网络' },
    { id: 'sys',     label: '系统' },
    { id: 'proc',    label: '进程' },
    { id: 'archive', label: '压缩' },
    { id: 'script',  label: '脚本' },
    { id: 'http',    label: 'HTTP' },
    { id: 'debug',   label: '调试' }
  ];

  /* ---------- 标签 ---------- */
  window.CMD_TAGS = ['常用', '进阶', '危险', '收藏'];

  /* ---------- 命令 ---------- */
  window.COMMANDS = [

    /* ==================== core ==================== */
    { name:'help',      desc:'查看核心命令列表',           usage:'help [命令]',              cat:'core', tags:['常用'], platform:'全平台', since:'v4.0', simulated:true,  examples:['help','help ssh'] },
    { name:'more',      desc:'查看外部扩展命令',           usage:'more [关键词]',            cat:'core', tags:['常用'], platform:'全平台', since:'v4.0', simulated:true,  examples:['more','more git'] },
    { name:'clear',     desc:'清屏',                       usage:'clear',                    cat:'core', tags:['常用'], platform:'全平台', since:'v4.0', simulated:true,  examples:['clear'] },
    { name:'history',   desc:'查看命令历史',               usage:'history',                  cat:'core', tags:[],       platform:'全平台', since:'v4.0', simulated:true,  examples:['history'] },
    { name:'exit',      desc:'退出当前会话',               usage:'exit',                     cat:'core', tags:['常用'], platform:'全平台', since:'v4.0', simulated:true,  examples:['exit'] },
    { name:'echo',      desc:'输出文本',                   usage:'echo <文本>',              cat:'core', tags:[],       platform:'全平台', since:'v4.0', simulated:true,  examples:['echo hello'] },
    { name:'pwd',       desc:'显示当前目录',               usage:'pwd',                      cat:'core', tags:['常用'], platform:'全平台', since:'v4.0', simulated:true,  examples:['pwd'] },
    { name:'date',      desc:'显示当前时间',               usage:'date',                     cat:'core', tags:[],       platform:'全平台', since:'v4.0', simulated:true,  examples:['date'] },
    { name:'whoami',    desc:'显示当前用户',               usage:'whoami',                   cat:'core', tags:[],       platform:'全平台', since:'v4.0', simulated:true,  examples:['whoami'] },
    { name:'uname',     desc:'显示系统信息',               usage:'uname [-a]',               cat:'core', tags:[],       platform:'全平台', since:'v4.0', simulated:true,  examples:['uname -a'] },
    { name:'ver',       desc:'显示 Termail 版本',          usage:'ver',                      cat:'core', tags:[],       platform:'全平台', since:'v4.0', simulated:true,  examples:['ver'] },
    { name:'alias',     desc:'查看或设置命令别名',         usage:'alias [名=命令]',          cat:'core', tags:['进阶'], platform:'全平台', since:'v5.0', simulated:false, examples:['alias ll="ls -l"'] },
    { name:'which',     desc:'查找命令路径',               usage:'which <命令>',             cat:'core', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['which ls'] },
    { name:'type',      desc:'显示命令类型',               usage:'type <命令>',              cat:'core', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['type cd'] },
    { name:'env',       desc:'查看环境变量',               usage:'env',                      cat:'core', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['env'] },
    { name:'export',    desc:'设置环境变量',               usage:'export KEY=VALUE',         cat:'core', tags:['进阶'], platform:'全平台', since:'v5.0', simulated:false, examples:['export PATH=$PATH:/data/bin'] },
    { name:'set',       desc:'查看或设置 shell 变量',       usage:'set [-o]',                 cat:'core', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['set'] },
    { name:'source',    desc:'执行脚本文件',               usage:'source <文件>',            cat:'core', tags:['进阶'], platform:'全平台', since:'v6.0', simulated:false, examples:['source ~/.profile'] },
    { name:'.',         desc:'source 的简写',              usage:'. <文件>',                 cat:'core', tags:['进阶'], platform:'全平台', since:'v6.0', simulated:false, examples:['. ./env.sh'] },
    { name:'time',      desc:'测量命令执行时间',           usage:'time <命令>',              cat:'core', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['time ls'] },
    { name:'watch',     desc:'周期性执行命令',             usage:'watch [-n 秒] <命令>',     cat:'core', tags:['进阶'], platform:'全平台', since:'v6.0', simulated:false, examples:['watch -n 2 date'] },
    { name:'yes',       desc:'重复输出字符串',             usage:'yes [字符串]',             cat:'core', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['yes | head -5'] },
    { name:'seq',       desc:'生成数字序列',               usage:'seq <起> [步] <止>',       cat:'core', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['seq 1 10'] },
    { name:'sleep',     desc:'延时',                       usage:'sleep <秒>',               cat:'core', tags:[],       platform:'全平台', since:'v5.0', simulated:true,  examples:['sleep 2'] },
    { name:'true',      desc:'返回成功',                   usage:'true',                     cat:'core', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['true'] },
    { name:'false',     desc:'返回失败',                   usage:'false',                    cat:'core', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['false'] },
    { name:'printf',    desc:'格式化输出',                 usage:'printf <格式> [参数]',     cat:'core', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['printf "%s\\n" hi'] },
    { name:'read',      desc:'读取一行输入',               usage:'read <变量>',              cat:'core', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['read name'] },

    /* ==================== file ==================== */
    { name:'ls',        desc:'列出目录内容',               usage:'ls [-l] [路径]',           cat:'file', tags:['常用'], platform:'全平台', since:'v4.0', simulated:true,  examples:['ls','ls -l','ls /home'] },
    { name:'cd',        desc:'切换目录',                   usage:'cd <路径>',                cat:'file', tags:['常用'], platform:'全平台', since:'v4.0', simulated:true,  examples:['cd projects','cd ..'] },
    { name:'cp',        desc:'复制文件或目录',             usage:'cp [-r] <源> <目标>',      cat:'file', tags:['常用'], platform:'全平台', since:'v4.0', simulated:false, examples:['cp a.txt b.txt'] },
    { name:'mv',        desc:'移动或重命名',               usage:'mv <源> <目标>',           cat:'file', tags:['常用'], platform:'全平台', since:'v4.0', simulated:false, examples:['mv a.txt b.txt'] },
    { name:'rm',        desc:'删除文件或目录',             usage:'rm [-r] <路径>',           cat:'file', tags:['危险'], platform:'全平台', since:'v4.0', simulated:true,  examples:['rm a.txt','rm -r test'] },
    { name:'mkdir',     desc:'创建目录',                   usage:'mkdir [-p] <目录>',        cat:'file', tags:['常用'], platform:'全平台', since:'v4.0', simulated:true,  examples:['mkdir test'] },
    { name:'rmdir',     desc:'删除空目录',                 usage:'rmdir <目录>',             cat:'file', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['rmdir test'] },
    { name:'touch',     desc:'创建空文件或更新时间',       usage:'touch <文件>',             cat:'file', tags:['常用'], platform:'全平台', since:'v4.0', simulated:true,  examples:['touch a.txt'] },
    { name:'cat',       desc:'查看文件内容',               usage:'cat <文件>',               cat:'file', tags:['常用'], platform:'全平台', since:'v4.0', simulated:true,  examples:['cat notes.txt'] },
    { name:'less',      desc:'分页查看文件',               usage:'less <文件>',              cat:'file', tags:['常用'], platform:'全平台', since:'v5.0', simulated:false, examples:['less termail.log'] },
    { name:'head',      desc:'查看文件开头',               usage:'head [-n 行数] <文件>',    cat:'file', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['head -n 20 a.txt'] },
    { name:'tail',      desc:'查看文件结尾',               usage:'tail [-n 行数] <文件>',    cat:'file', tags:['常用'], platform:'全平台', since:'v5.0', simulated:false, examples:['tail -f termail.log'] },
    { name:'ln',        desc:'创建链接',                   usage:'ln [-s] <源> <链接>',      cat:'file', tags:['进阶'], platform:'全平台', since:'v5.0', simulated:false, examples:['ln -s a.txt b.txt'] },
    { name:'find',      desc:'查找文件',                   usage:'find <路径> [-name 模式]', cat:'file', tags:['进阶'], platform:'全平台', since:'v5.0', simulated:false, examples:['find . -name "*.log"'] },
    { name:'locate',    desc:'快速查找文件',               usage:'locate <关键词>',          cat:'file', tags:[],       platform:'需 locate', since:'v6.0', simulated:false, examples:['locate termail'] },
    { name:'stat',      desc:'查看文件状态',               usage:'stat <文件>',              cat:'file', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['stat a.txt'] },
    { name:'file',      desc:'判断文件类型',               usage:'file <文件>',              cat:'file', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['file a.txt'] },
    { name:'du',        desc:'统计目录占用',               usage:'du [-sh] <路径>',          cat:'file', tags:['常用'], platform:'全平台', since:'v5.0', simulated:false, examples:['du -sh .'] },
    { name:'df',        desc:'查看磁盘空间',               usage:'df [-h]',                  cat:'file', tags:['常用'], platform:'全平台', since:'v5.0', simulated:false, examples:['df -h'] },
    { name:'tree',      desc:'树形显示目录',               usage:'tree [路径]',              cat:'file', tags:[],       platform:'需 tree', since:'v6.0', simulated:false, examples:['tree .'] },
    { name:'realpath',  desc:'显示绝对路径',               usage:'realpath <路径>',          cat:'file', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['realpath .'] },
    { name:'basename',  desc:'取路径文件名',               usage:'basename <路径>',          cat:'file', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['basename /a/b.txt'] },
    { name:'dirname',   desc:'取路径目录名',               usage:'dirname <路径>',           cat:'file', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['dirname /a/b.txt'] },
    { name:'chmod',     desc:'修改文件权限',               usage:'chmod <权限> <文件>',      cat:'file', tags:['危险'], platform:'全平台', since:'v4.0', simulated:false, examples:['chmod 755 a.sh'] },
    { name:'chown',     desc:'修改文件所有者',             usage:'chown <用户> <文件>',      cat:'file', tags:['危险'], platform:'需 root', since:'v5.0', simulated:false, examples:['chown root a.txt'] },
    { name:'chgrp',     desc:'修改文件所属组',             usage:'chgrp <组> <文件>',        cat:'file', tags:['危险'], platform:'需 root', since:'v5.0', simulated:false, examples:['chgrp root a.txt'] },
    { name:'umask',     desc:'查看或设置默认权限',         usage:'umask [值]',               cat:'file', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['umask 022'] },
    { name:'mount',     desc:'挂载文件系统',               usage:'mount [设备] [挂载点]',    cat:'file', tags:['危险'], platform:'需 root', since:'v5.0', simulated:false, examples:['mount'] },
    { name:'umount',    desc:'卸载文件系统',               usage:'umount <挂载点>',          cat:'file', tags:['危险'], platform:'需 root', since:'v5.0', simulated:false, examples:['umount /mnt'] },
    { name:'mktemp',    desc:'创建临时文件',               usage:'mktemp',                   cat:'file', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['mktemp'] },
    { name:'sync',      desc:'刷新缓存',                   usage:'sync',                     cat:'file', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['sync'] },
    { name:'tee',       desc:'写入文件并输出',             usage:'tee <文件>',               cat:'file', tags:[],       platform:'全平台', since:'v4.0', simulated:false, examples:['echo hi | tee a.txt'] },

    /* ==================== editor ==================== */
    { name:'edit',      desc:'打开图形化编辑器',           usage:'edit <文件>',              cat:'editor', tags:['常用'], platform:'全平台', since:'v6.4', simulated:true,  examples:['edit notes.txt'] },
    { name:'nano',      desc:'编辑器别名',                 usage:'nano <文件>',              cat:'editor', tags:['常用'], platform:'全平台', since:'v6.4', simulated:true,  examples:['nano notes.txt'] },
    { name:'create',    desc:'创建并编辑文件',             usage:'create <文件>',            cat:'editor', tags:[],       platform:'全平台', since:'v6.4', simulated:true,  examples:['create new.txt'] },
    { name:'sed',       desc:'流编辑器',                   usage:'sed <表达式> <文件>',      cat:'editor', tags:['进阶'], platform:'全平台', since:'v4.0', simulated:false, examples:['sed "s/a/b/g" a.txt'] },
    { name:'awk',       desc:'文本处理',                   usage:'awk "<模式>" <文件>',      cat:'editor', tags:['进阶'], platform:'全平台', since:'v5.0', simulated:false, examples:['awk "{print $1}" a.txt'] },
    { name:'grep',      desc:'文本搜索',                   usage:'grep <模式> <文件>',       cat:'editor', tags:['进阶'], platform:'全平台', since:'v4.0', simulated:false, examples:['grep TODO notes.txt'] },
    { name:'sort',      desc:'排序',                       usage:'sort [-n] <文件>',         cat:'editor', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['sort a.txt'] },
    { name:'uniq',      desc:'去重',                       usage:'uniq <文件>',              cat:'editor', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['uniq a.txt'] },
    { name:'wc',        desc:'统计行数/词数/字节',         usage:'wc [-lwc] <文件>',         cat:'editor', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['wc -l a.txt'] },
    { name:'cut',       desc:'按列截取',                   usage:'cut -d 分隔符 -f 列 <文件>',cat:'editor',tags:['进阶'], platform:'全平台', since:'v5.0', simulated:false, examples:['cut -d: -f1 /etc/passwd'] },
    { name:'tr',        desc:'字符替换',                   usage:'tr <原> <新>',             cat:'editor', tags:['进阶'], platform:'全平台', since:'v5.0', simulated:false, examples:['echo abc | tr a-z A-Z'] },
    { name:'diff',      desc:'比较文件差异',               usage:'diff <文件1> <文件2>',     cat:'editor', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['diff a.txt b.txt'] },
    { name:'patch',     desc:'应用补丁',                   usage:'patch <文件> <补丁>',      cat:'editor', tags:['进阶'], platform:'全平台', since:'v5.0', simulated:false, examples:['patch a.txt fix.patch'] },
    { name:'hexdump',   desc:'十六进制查看',               usage:'hexdump -C <文件>',        cat:'editor', tags:['进阶'], platform:'全平台', since:'v5.0', simulated:false, examples:['hexdump -C a.bin'] },
    { name:'xxd',       desc:'十六进制查看',               usage:'xxd <文件>',               cat:'editor', tags:['进阶'], platform:'需 xxd', since:'v5.0', simulated:false, examples:['xxd a.bin'] },
    { name:'base64',    desc:'Base64 编解码',              usage:'base64 [-d] <文件>',       cat:'editor', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['base64 a.txt'] },
    { name:'md5sum',    desc:'MD5 校验',                   usage:'md5sum <文件>',            cat:'editor', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['md5sum a.txt'] },
    { name:'sha256sum', desc:'SHA256 校验',                usage:'sha256sum <文件>',         cat:'editor', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['sha256sum a.txt'] },

    /* ==================== ssh ==================== */
    { name:'ssh',       desc:'SSH 客户端',                 usage:'ssh [用户@]主机 [-p 端口]',cat:'ssh',  tags:['常用'], platform:'需 ssh', since:'v4.0', simulated:true,  examples:['ssh user@192.168.1.10'] },
    { name:'ssh-host',  desc:'SSH 主机管理',               usage:'ssh-host add|list|rm|edit|show',cat:'ssh',tags:['常用'],platform:'需 ssh',since:'v6.2',simulated:true, examples:['ssh-host list','ssh-host add dev root@192.168.1.10'] },
    { name:'ssh-connect',desc:'按保存的主机快速连接',      usage:'ssh-connect <主机名>',     cat:'ssh',  tags:['常用'], platform:'需 ssh', since:'v6.2', simulated:false, examples:['ssh-connect dev'] },
    { name:'ssh-keygen',desc:'生成 SSH 密钥',              usage:'ssh-keygen [-t rsa|ed25519]',cat:'ssh',tags:['进阶'], platform:'需 ssh-keygen', since:'v6.2', simulated:false, examples:['ssh-keygen -t ed25519'] },
    { name:'ssh-pub',   desc:'查看公钥',                   usage:'ssh-pub',                  cat:'ssh',  tags:['常用'], platform:'需 ssh', since:'v6.2', simulated:false, examples:['ssh-pub'] },
    { name:'ssh-copy',  desc:'复制公钥到服务器',           usage:'ssh-copy <用户@主机>',     cat:'ssh',  tags:['进阶'], platform:'需 ssh', since:'v6.2', simulated:false, examples:['ssh-copy root@192.168.1.10'] },
    { name:'ssh-tunnel',desc:'SSH 端口转发',               usage:'ssh-tunnel <本地:目标:端口> <主机>',cat:'ssh',tags:['进阶'],platform:'需 ssh',since:'v6.2',simulated:false, examples:['ssh-tunnel 8080:localhost:80 dev'] },
    { name:'ssh-list',  desc:'列出密钥',                   usage:'ssh-list',                 cat:'ssh',  tags:[],       platform:'需 ssh', since:'v6.2', simulated:false, examples:['ssh-list'] },
    { name:'ssh-rm',    desc:'删除密钥',                   usage:'ssh-rm <密钥名>',          cat:'ssh',  tags:['危险'], platform:'需 ssh', since:'v6.2', simulated:false, examples:['ssh-rm id_rsa'] },
    { name:'scp',       desc:'远程复制文件',               usage:'scp <源> <目标>',          cat:'ssh',  tags:['进阶'], platform:'需 scp', since:'v6.2', simulated:false, examples:['scp a.txt root@host:/tmp'] },
    { name:'sftp',      desc:'SFTP 客户端',                usage:'sftp <用户@主机>',         cat:'ssh',  tags:['进阶'], platform:'需 sftp', since:'v6.2', simulated:false, examples:['sftp root@host'] },

    /* ==================== net ==================== */
    { name:'ping',      desc:'网络连通性测试',             usage:'ping <主机>',              cat:'net',  tags:['常用'], platform:'需 ping', since:'v4.0', simulated:true,  examples:['ping 127.0.0.1'] },
    { name:'curl',      desc:'HTTP 请求工具',              usage:'curl <URL>',               cat:'net',  tags:['常用'], platform:'需 curl', since:'v4.0', simulated:true,  examples:['curl http://127.0.0.1:8080'] },
    { name:'wget',      desc:'下载文件',                   usage:'wget <URL>',               cat:'net',  tags:['常用'], platform:'需 wget', since:'v4.0', simulated:false, examples:['wget https://example.com/a.zip'] },
    { name:'ifconfig',  desc:'查看网络接口',               usage:'ifconfig',                 cat:'net',  tags:[],       platform:'需 ifconfig', since:'v4.0', simulated:false, examples:['ifconfig'] },
    { name:'ip',        desc:'网络配置',                   usage:'ip <对象> <命令>',         cat:'net',  tags:['进阶'], platform:'需 ip', since:'v5.0', simulated:false, examples:['ip addr'] },
    { name:'netstat',   desc:'查看网络连接',               usage:'netstat [-anp]',           cat:'net',  tags:['进阶'], platform:'需 netstat', since:'v4.0', simulated:false, examples:['netstat -anp'] },
    { name:'ss',        desc:'查看 socket 连接',           usage:'ss [-tuln]',               cat:'net',  tags:['进阶'], platform:'需 ss', since:'v6.0', simulated:false, examples:['ss -tuln'] },
    { name:'traceroute',desc:'路由追踪',                   usage:'traceroute <主机>',        cat:'net',  tags:['进阶'], platform:'需 traceroute', since:'v5.0', simulated:false, examples:['traceroute example.com'] },
    { name:'dig',       desc:'DNS 查询',                   usage:'dig <域名>',               cat:'net',  tags:['进阶'], platform:'需 dig', since:'v5.0', simulated:false, examples:['dig example.com'] },
    { name:'nslookup',  desc:'DNS 查询',                   usage:'nslookup <域名>',          cat:'net',  tags:[],       platform:'需 nslookup', since:'v5.0', simulated:false, examples:['nslookup example.com'] },
    { name:'host',      desc:'DNS 查询',                   usage:'host <域名>',              cat:'net',  tags:[],       platform:'需 host', since:'v5.0', simulated:false, examples:['host example.com'] },
    { name:'telnet',    desc:'Telnet 客户端',              usage:'telnet <主机> [端口]',     cat:'net',  tags:[],       platform:'需 telnet', since:'v5.0', simulated:false, examples:['telnet 127.0.0.1 8080'] },
    { name:'nc',        desc:'Netcat 网络工具',            usage:'nc [-l] <主机> <端口>',    cat:'net',  tags:['进阶'], platform:'需 nc', since:'v5.0', simulated:false, examples:['nc -l 9000'] },

    /* ==================== sys ==================== */
    { name:'ps',        desc:'查看进程列表',               usage:'ps [-ef]',                 cat:'proc', tags:['常用'], platform:'全平台', since:'v5.0', simulated:false, examples:['ps -ef'] },
    { name:'top',       desc:'实时查看进程',               usage:'top',                      cat:'proc', tags:['常用'], platform:'全平台', since:'v5.0', simulated:false, examples:['top'] },
    { name:'kill',      desc:'结束进程',                   usage:'kill [-9] <PID>',          cat:'proc', tags:['危险'], platform:'全平台', since:'v5.0', simulated:false, examples:['kill -9 1234'] },
    { name:'killall',   desc:'按名称结束进程',             usage:'killall <名称>',           cat:'proc', tags:['危险'], platform:'全平台', since:'v5.0', simulated:false, examples:['killall termail'] },
    { name:'pkill',     desc:'按模式结束进程',             usage:'pkill <模式>',             cat:'proc', tags:['危险'], platform:'全平台', since:'v5.0', simulated:false, examples:['pkill -f termail'] },
    { name:'pgrep',     desc:'按模式查找进程',             usage:'pgrep <模式>',             cat:'proc', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['pgrep termail'] },
    { name:'pidof',     desc:'按名称查找 PID',             usage:'pidof <名称>',             cat:'proc', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['pidof sh'] },
    { name:'free',      desc:'查看内存',                   usage:'free [-h]',                cat:'sys',  tags:['常用'], platform:'全平台', since:'v5.0', simulated:false, examples:['free -h'] },
    { name:'uptime',    desc:'查看运行时间',               usage:'uptime',                   cat:'sys',  tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['uptime'] },
    { name:'dmesg',     desc:'查看内核日志',               usage:'dmesg',                    cat:'sys',  tags:['进阶'], platform:'需 root', since:'v5.0', simulated:false, examples:['dmesg | tail'] },
    { name:'getprop',   desc:'查看系统属性',               usage:'getprop [属性]',           cat:'sys',  tags:['进阶'], platform:'Android', since:'v5.0', simulated:false, examples:['getprop ro.build.version.sdk'] },
    { name:'setprop',   desc:'设置系统属性',               usage:'setprop <属性> <值>',      cat:'sys',  tags:['危险'], platform:'需 root', since:'v5.0', simulated:false, examples:['setprop debug.test 1'] },
    { name:'pm',        desc:'Android 包管理',             usage:'pm <子命令>',              cat:'sys',  tags:['进阶'], platform:'Android', since:'v5.0', simulated:false, examples:['pm list packages'] },
    { name:'am',        desc:'Android Activity 管理',      usage:'am <子命令>',              cat:'sys',  tags:['进阶'], platform:'Android', since:'v5.0', simulated:false, examples:['am start -n com.termail/.Main'] },
    { name:'reboot',    desc:'重启设备',                   usage:'reboot',                   cat:'sys',  tags:['危险'], platform:'需 root', since:'v5.0', simulated:false, examples:['reboot'] },
    { name:'shutdown',  desc:'关机',                       usage:'shutdown',                 cat:'sys',  tags:['危险'], platform:'需 root', since:'v5.0', simulated:false, examples:['shutdown'] },
    { name:'sync',      desc:'刷新缓存',                   usage:'sync',                     cat:'sys',  tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['sync'] },

    /* ==================== archive ==================== */
    { name:'tar',       desc:'打包/解包',                  usage:'tar [-czvf|-xzvf] <文件>', cat:'archive', tags:['常用'], platform:'全平台', since:'v5.0', simulated:false, examples:['tar -czvf a.tar.gz dir/','tar -xzvf a.tar.gz'] },
    { name:'gzip',      desc:'gzip 压缩',                  usage:'gzip <文件>',              cat:'archive', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['gzip a.txt'] },
    { name:'gunzip',    desc:'gzip 解压',                  usage:'gunzip <文件.gz>',         cat:'archive', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['gunzip a.txt.gz'] },
    { name:'zip',       desc:'zip 压缩',                   usage:'zip <目标.zip> <文件>',    cat:'archive', tags:[],       platform:'需 zip', since:'v5.0', simulated:false, examples:['zip a.zip a.txt'] },
    { name:'unzip',     desc:'zip 解压',                   usage:'unzip <文件.zip>',         cat:'archive', tags:['常用'], platform:'需 unzip', since:'v5.0', simulated:false, examples:['unzip a.zip'] },
    { name:'bzip2',     desc:'bzip2 压缩',                 usage:'bzip2 <文件>',             cat:'archive', tags:[],       platform:'需 bzip2', since:'v5.0', simulated:false, examples:['bzip2 a.txt'] },
    { name:'xz',        desc:'xz 压缩',                    usage:'xz <文件>',                cat:'archive', tags:[],       platform:'需 xz', since:'v5.0', simulated:false, examples:['xz a.txt'] },
    { name:'7z',        desc:'7z 压缩',                    usage:'7z <命令> <文件>',         cat:'archive', tags:['进阶'], platform:'需 7z', since:'v6.0', simulated:false, examples:['7z a a.7z dir/'] },

    /* ==================== script ==================== */
    { name:'lua',       desc:'Lua 脚本解释器',             usage:'lua <脚本.lua>',           cat:'script', tags:['进阶'], platform:'全平台', since:'v6.4', simulated:false, examples:['lua hello.lua'] },
    { name:'sh',        desc:'执行 shell 脚本',            usage:'sh <脚本.sh>',             cat:'script', tags:['常用'], platform:'全平台', since:'v4.0', simulated:false, examples:['sh build.sh'] },
    { name:'bash',      desc:'Bash 解释器',                usage:'bash <脚本.sh>',           cat:'script', tags:['进阶'], platform:'需 bash', since:'v5.0', simulated:false, examples:['bash build.sh'] },
    { name:'python',    desc:'Python 解释器',              usage:'python <脚本.py>',         cat:'script', tags:['进阶'], platform:'需 Termux', since:'v6.0', simulated:false, examples:['python hello.py'] },
    { name:'python3',   desc:'Python3 解释器',             usage:'python3 <脚本.py>',        cat:'script', tags:['进阶'], platform:'需 Termux', since:'v6.0', simulated:false, examples:['python3 hello.py'] },
    { name:'pip',       desc:'Python 包管理',              usage:'pip <子命令>',             cat:'script', tags:['进阶'], platform:'需 Termux', since:'v6.0', simulated:false, examples:['pip install requests'] },
    { name:'node',      desc:'Node.js 解释器',             usage:'node <脚本.js>',           cat:'script', tags:['进阶'], platform:'需 Termux', since:'v6.0', simulated:false, examples:['node hello.js'] },
    { name:'npm',       desc:'Node 包管理',                usage:'npm <子命令>',             cat:'script', tags:['进阶'], platform:'需 Termux', since:'v6.0', simulated:false, examples:['npm install'] },
    { name:'gcc',       desc:'C 编译器',                   usage:'gcc <源文件> -o <输出>',   cat:'script', tags:['进阶'], platform:'需 Termux', since:'v6.0', simulated:false, examples:['gcc a.c -o a'] },
    { name:'g++',       desc:'C++ 编译器',                 usage:'g++ <源文件> -o <输出>',   cat:'script', tags:['进阶'], platform:'需 Termux', since:'v6.0', simulated:false, examples:['g++ a.cpp -o a'] },
    { name:'make',      desc:'构建工具',                   usage:'make [目标]',              cat:'script', tags:['进阶'], platform:'需 Termux', since:'v6.0', simulated:false, examples:['make all'] },
    { name:'git',       desc:'版本控制',                   usage:'git <子命令>',             cat:'script', tags:['进阶'], platform:'需 Termux', since:'v6.0', simulated:false, examples:['git status','git clone URL'] },

    /* ==================== http ==================== */
    { name:'serve',     desc:'启动内置 HTTP 服务',         usage:'serve',                    cat:'http', tags:['常用'], platform:'全平台', since:'v6.2', simulated:true,  examples:['serve'] },
    { name:'stop',      desc:'停止后台服务',               usage:'stop',                     cat:'http', tags:[],       platform:'全平台', since:'v6.2', simulated:true,  examples:['stop'] },
    { name:'http-user', desc:'管理 HTTP 用户',             usage:'http-user add|list|rm',    cat:'http', tags:['进阶'], platform:'全平台', since:'v6.5', simulated:false, examples:['http-user list'] },
    { name:'http-log',  desc:'查看 HTTP 访问日志',         usage:'http-log',                 cat:'http', tags:[],       platform:'全平台', since:'v6.5', simulated:false, examples:['http-log'] },
    { name:'http-blacklist',desc:'管理 IP 黑名单',         usage:'http-blacklist add|list|rm',cat:'http',tags:['进阶'], platform:'全平台', since:'v6.6', simulated:false, examples:['http-blacklist list'] },

    /* ==================== debug ==================== */
    { name:'log',       desc:'查看系统日志',               usage:'log [-f] [级别]',          cat:'debug', tags:['进阶'], platform:'全平台', since:'v6.2', simulated:false, examples:['log','log -f error'] },
    { name:'logcat',    desc:'Android 日志',               usage:'logcat [过滤]',            cat:'debug', tags:['进阶'], platform:'Android', since:'v5.0', simulated:false, examples:['logcat | grep termail'] },
    { name:'cmenu',     desc:'显示命令菜单',               usage:'cmenu',                    cat:'debug', tags:[],       platform:'全平台', since:'v5.0', simulated:false, examples:['cmenu'] },
    { name:'confirm',   desc:'高危命令二次确认开关',       usage:'confirm on|off',           cat:'debug', tags:[],       platform:'全平台', since:'v5.4', simulated:false, examples:['confirm on'] },
    { name:'selfcheck', desc:'重新探测系统命令',           usage:'selfcheck',                cat:'debug', tags:['常用'], platform:'全平台', since:'v6.6', simulated:false, examples:['selfcheck'] },
    { name:'debug',     desc:'调试开关',                   usage:'debug on|off',             cat:'debug', tags:[],       platform:'全平台', since:'v6.0', simulated:false, examples:['debug on'] }
  ];

  /* ---------- 便捷索引 ---------- */
  window.COMMANDS_BY_NAME = Object.fromEntries(window.COMMANDS.map(c => [c.name, c]));
  window.COMMANDS_SIMULATED = window.COMMANDS.filter(c => c.simulated);
})();