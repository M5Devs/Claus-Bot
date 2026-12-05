//قناتي هتفيدك

let handler = async (m, { command, text }) => m.reply(`بين الفاصلتين ذي تحط الاستماره انتبه تحذف الفاصلات ذي`.trim(), null, m.mentionedJid ? {
  mentions: m.mentionedJid
} : {})

handler.help = ['استماره <teks>?']
handler.tags = ['استماره', 'fun']
handler.command = /^(استماره)$/i

export default handler