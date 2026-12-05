const handler = async (m, {conn, isOwner}) => {
  const chats = Object.entries(global.db.data.chats).filter(([, chat]) => chat.isBanned)
  const users = Object.entries(global.db.data.users).filter(([, user]) => user.banned)
  const list = (entries) => entries.length
    ? entries.map(([jid]) => `├ ${isOwner ? '@' + jid.split`@`[0] : jid}`).join('\n')
    : '├ —'
  const caption = `
┌〔 الـلـي وخـديـن بـان〕
├ الرقم : ${users.length}
${list(users)}
└────

┌〔 المحظورين شات〕
├ الرقم : ${chats.length}
${list(chats)}
└────
`.trim()
  m.reply(caption, null, {mentions: conn.parseMention(caption)})
}
handler.command = /^banlist(ned)?|ban(ned)?list|المحظورين$/i
handler.rowner = true
export default handler
