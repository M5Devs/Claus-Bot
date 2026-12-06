import uploadImage from '../lib/uploadImage.js';
import {sticker} from '../lib/sticker.js';
import MessageType from '@whiskeysockets/baileys';
const effects = ['jail', 'gay', 'glass', 'wasted', 'triggered', 'lolice', 'simpcard', 'horny'];

const handler = async (m, {conn, usedPrefix, text}) => {
  const effect = text.trim().toLowerCase();
  if (!effects.includes(effect)) {
    throw `
*_✳️ قـسم الفتر ✳️_*
*👉 الاستخدام:* ${usedPrefix}stickermaker (efecto) 
- ورد على صورة
*✅ مثال:* ${usedPrefix}stickermaker jail
*قائمة الفلاتر:*
${effects.map((effect) => `_> ${effect}_`).join('\n')}
`.trim();
  }
  const q = m.quoted ? m.quoted : m;
  const mime = (q.msg || q).mimetype || '';
  if (!mime) throw '*_🔰 مش لاقي الصورة_*\n\n*_✅ رد على صورة_*';
  if (!/image\/(jpe?g|png)/.test(mime)) throw `*_⚠️ صيغة مش متدعومة_*\n\n*_👉🏻 رد على صورة_*`;
  const img = await q.download();
  const url = await uploadImage(img);
  const apiUrl = global.API('https://some-random-api.com/canvas/', encodeURIComponent(effect), {
    avatar: url,
  });
  try {
    const stiker = await sticker(null, apiUrl, global.packname, global.author);
    conn.sendFile(m.chat, stiker, null, {asSticker: true});
  } catch (e) {
    m.reply('*_⚠️ حصل خطأ في التحويل_*\n\n*_✳️ بيبعت الصورة بدلاً منه..._*');
    await conn.sendFile(m.chat, apiUrl, 'image.png', null, m);
  }
};
handler.help = ['stickmaker (caption|reply media)'];
handler.tags = ['General'];
handler.command = /^(فلتر|stickermaker|stickermarker|cs)$/i;
export default handler;
