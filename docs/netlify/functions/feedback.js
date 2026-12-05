// Netlify Function · 反馈提交
// 环境变量（在 Netlify 后台配）：
//   RESEND_API_KEY   Resend 的 API Key
//   NOTIFY_EMAIL     接收反馈的邮箱
//   ALLOWED_ORIGIN   允许的跨域来源，比如 https://rivers-sheng.github.io

exports.handler = async (event, context) => {
  const origin = process.env.ALLOWED_ORIGIN || '*';
  const cors = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: cors, body: '' };
  }
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: cors, body: 'Method not allowed' };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch (e) {
    return json({ error: 'bad json' }, 400, cors);
  }

  const { email, types, desc, images } = body;

  // 校验
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: 'bad email' }, 400, cors);
  }
  if (!Array.isArray(types) || !types.length) {
    return json({ error: 'no types' }, 400, cors);
  }
  if (!desc || desc.length < 10) {
    return json({ error: 'desc too short' }, 400, cors);
  }

  // 图片总大小（base64 字符串长度）
  const totalImgSize = (images || []).reduce((s, i) => s + (i.data ? i.data.length : 0), 0);
  if (totalImgSize > 12 * 1024 * 1024) {
    return json({ error: 'images too large' }, 413, cors);
  }

  // 代号
  const code = 'TZ-' + randomCode(6);

  // 附件
  const attachments = (images || []).map((img, i) => {
    const b64 = (img.data || '').replace(/^data:[^;]+;base64,/, '');
    const ext = (img.mime || 'image/png').split('/')[1] || 'png';
    return {
      filename: `bug-${i + 1}.${ext}`,
      content: b64
    };
  });

  // 邮件正文
  const mailBody = `
代号: ${code}
类型: ${types.join(', ')}
邮箱: ${email}
时间: ${new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' })}

描述:
${desc}
  `.trim();

  // 发邮件
  try {
    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'Termail Feedback <onboarding@resend.dev>',
        to: [process.env.NOTIFY_EMAIL],
        subject: `[Termail Feedback] ${code} - ${types.join(', ')}`,
        text: mailBody,
        attachments
      })
    });

    if (!mailRes.ok) {
      const t = await mailRes.text();
      return json({ error: 'mail failed', detail: t }, 500, cors);
    }
  } catch (e) {
    return json({ error: 'mail error', detail: String(e) }, 500, cors);
  }

  return json({ ok: true, code }, 200, cors);
};

function json(obj, status, headers) {
  return {
    statusCode: status,
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify(obj)
  };
}

function randomCode(len) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < len; i++) {
    s += chars[Math.floor(Math.random() * chars.length)];
  }
  return s;
}