let handler = async (m, { conn, usedPrefix }) => {
  const user = global.db.data.users[m.sender] || {}
  const plugins = Object.entries(global.plugins)
    .filter(([, plugin]) => plugin && !plugin.disabled && plugin.help && plugin.command)
    .sort(([a], [b]) => a.localeCompare(b))

  const sections = {}
  for (const [name, plugin] of plugins) {
    const tag = (plugin.tags && plugin.tags[0]) || 'other'
    if (!sections[tag]) sections[tag] = []
    for (const help of [].concat(plugin.help)) {
      if (help) sections[tag].push(help)
    }
  }

  const total = Object.values(sections).reduce((acc, list) => acc + list.length, 0)
  const lines = [
    `*✦━━━━━━[ ${global.wm} ]━━━━━━✦*`,
    '',
    `*❖ المستخدم:* @${m.sender.split`@`[0]}`,
    `*❖ الدور:* ${user.role || '-'}`,
    `*❖ المستوى:* ${user.level || 0}`,
    `*❖ الأوامر:* ${total}`,
    ''
  ]

  for (const tag of Object.keys(sections).sort()) {
    const list = [...new Set(sections[tag])].sort()
    lines.push(`*╭━━━〔 ${tag.toUpperCase()} 〕━━━╮*`)
    for (const help of list) {
      lines.push(`*│ ${usedPrefix}${help}*`)
    }
    lines.push('*╰━━━━━━━━━━━━━━╯*', '')
  }

  lines.push(`*❖ البادئة:* ${usedPrefix}`)
  lines.push(`*❖ المطور:* ${global.owner[0]?.[1] || '-'}`)

  await conn.sendMessage(m.chat, { text: lines.join('\n'), mentions: [m.sender] }, { quoted: m })
}

handler.help = ['menu', 'help']
handler.tags = ['main']
handler.command = /^(menu|help|القائمه|القائمة|الاوامر|الأوامر|اوامر|أوامر)$/i

export default handler
