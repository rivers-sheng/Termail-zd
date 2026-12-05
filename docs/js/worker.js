export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };

    if (request.method === 'OPTIONS'){
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== 'POST'){
      return new Response('Method not allowed', { status: 405, headers: cors });
    }

    let body;
    try { body = await request.json(); }
    catch { return json({ error: 'bad json' }, 400, cors); }

    const { email, types, desc, images } = body;

    // 校验
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return json({ error: 'bad email' }, 400, cors);
    if (!Array.isArray(types) || !types.length)
      return json({ error: 'no types' }, 400, cors);
    if (!desc || desc.length < 10)
      return json({ error: 'desc too short' }, 400, cors);

    // 图片总大小
    const totalImgSize = (images || []).reduce((s, i) => s + (i.data ? i.data.length : 0), 0);
    if (totalImgSize > 12 * 1024 * 1024)
      return json({ error: 'images too large' }, 413, cors);

    // 速率限制
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const hourKey = `ip:${ip}:h:${Math.floor(Date.now() / 3600000)}`;
    const dayKey  = `ip:${ip}:d:${new Date().toISOString().slice(0,10)}`;
    const mailDayKey = `mail:${email}:d:${new Date().toISOString().slice(0,10)}`;

    const hourCount = await getCount(env.KV, hourKey);
    if (hourCount >= 3) return json({ error: 'rate limit' }, 429, cors);
    const dayCount = await getCount(env.KV, dayKey);
    if (dayCount >= 10) return json({ error: 'rate limit' }, 429, cors);
    const mailDayCount = await getCount(env.KV, mailDayKey);
    if (mailDayCount >= 2) return json({ error: 'rate limit' }, 429, cors);

    await incr(env.KV, hourKey, 3600);
    await incr(env.KV, dayKey, 86400);
    await incr(env.KV, mailDayKey, 86400);

    // 代号
    const code = 'TZ-' + randomCode(6);

    // 邮件附件
    const attachments = (images || []).map((img, i) => {
      const b64 = (img.data || '').replace(/^data:[^;]+;base64,/, '');
      const ext = (img.mime || 'image/png').split('/')[1] || 'png';
      return {
        filename: `bug-${i + 1}.${ext}`,
        content: b64
      };
    });

    // 发邮件
    const mailBody = `
代号: ${code}
类型: ${types.join(', ')}
邮箱: ${email}
时间: ${new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' })}

描述:
${desc}
    `.trim();

    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'Termail Feedback <onboarding@resend.dev>',
        to: [env.NOTIFY_EMAIL],
        subject: `[Termail Feedback] ${code} - ${types.join(', ')}`,
        text: mailBody,
        attachments
      })
    });

    if (!mailRes.ok){
      const t = await mailRes.text();
      return json({ error: 'mail failed', detail: t }, 500, cors);
    }

    return json({ ok: true, code }, 200, cors);
  }
};

function json(obj, status, headers){
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json' }
  });
}

function randomCode(len){
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  const arr = new Uint8Array(len);
  crypto.getRandomValues(arr);
  for (let i = 0; i < len; i++) s += chars[arr[i] % chars.length];
  return s;
}

async function getCount(kv, key){
  const v = await kv.get(key);
  return v ? parseInt(v, 10) : 0;
}

async function incr(kv, key, ttl){
  const v = await getCount(kv, key);
  await kv.put(key, String(v + 1), { expirationTtl: ttl });
}