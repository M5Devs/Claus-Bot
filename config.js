import { watchFile, unwatchFile } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import chalk from 'chalk'
import fs from 'fs'
import moment from 'moment-timezone'

const __dirname = dirname(fileURLToPath(import.meta.url))

/*
 * Owner configuration
 * -------------------
 * Put your own WhatsApp number here, digits only, with the country code
 * (example: 15551234567). You can also set the OWNER_NUMBER environment
 * variable, and you can pass several numbers separated by commas.
 *
 * The placeholder below is intentionally not a real number: replace it
 * before running the bot.
 */
const OWNER_NUMBERS = (process.env.OWNER_NUMBER || '000000000000')
  .split(',')
  .map(number => number.replace(/[^0-9]/g, ''))
  .filter(Boolean)

global.owner = OWNER_NUMBERS.map(number => [number, 'Owner', true])
global.suittag = [...OWNER_NUMBERS]
global.prems = [...OWNER_NUMBERS]
global.mods = []
global.nomorown = OWNER_NUMBERS[0] || ''

/* Bot identity */
global.packname = '〖💫 Claus-Bot 💫〗'
global.author = 'M5 Dev'
global.wm = 'Claus-Bot'
global.titulowm = 'Claus-Bot'
global.titulowm2 = '乂 Claus-Bot 乂'
global.igfg = 'Claus-Bot'
global.md = 'https://github.com/M5Devs/Claus-Bot'
global.multiplier = 250

/* Loading / waiting messages */
global.wait = '*_⌛ جاري التحميل... _*'
global.waitt = '*[❗] جاري التحميل، انتظر لحظة...*'
global.waittt = global.waitt
global.waitttt = global.waitt

/*
 * Assets live outside of git (see assets/README.md).
 * They are read defensively so the bot still boots when they are missing.
 */
const readAsset = name => {
  try {
    return fs.readFileSync(join(__dirname, 'assets', name))
  } catch {
    return Buffer.alloc(0)
  }
}

global.imagen1 = readAsset('Menu2.jpg')
global.imagen2 = readAsset('nuevobot.jpg')
global.imagen3 = readAsset('Pre Bot Publi.png')
global.imagen4 = readAsset('Menu.png')
global.imagen5 = readAsset('+18.jpg')
global.imagen6 = readAsset('Menu3.png')

/* Date helpers */
const locale = 'ar'
global.locale = locale
global.d = new Date(new Date() + 3600000)
global.dia = d.toLocaleDateString(locale, { weekday: 'long' })
global.fecha = d.toLocaleDateString('ar', { day: 'numeric', month: 'numeric', year: 'numeric' })
global.mes = d.toLocaleDateString('ar', { month: 'long' })
global.año = d.toLocaleDateString('ar', { year: 'numeric' })
global.tiempo = d.toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true })
global.botdate = `⫹⫺ Date : ${moment.tz('America/Los_Angeles').format('DD/MM/YY')}`
global.bottime = `𝗧 𝗜 𝗠 𝗘 : ${moment.tz('America/Los_Angeles').format('HH:mm:ss')}`

global.wm2 = `▸ ${global.dia} ${global.fecha}\n▸ Claus-Bot`
global.gt = '★ Claus-Bot ★'

/* Document types accepted by the tools that send files */
global.pdoc = [
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/msword',
  'application/pdf',
  'text/rtf'
]

/* Menu decorations */
global.cmenut = '❖––––––『'
global.cmenub = '┊✦ '
global.cmenuf = '╰━═┅═━––––––๑\n'
global.cmenua = '\n⌕ ❙❘❙❙❘❙❚❙❘❙❙❚❙❘❙❘❙❚❙❘❙❙❚❙❘❙❙❘❙❚❙❘ ⌕\n     '
global.dmenut = '*❖─┅──┅〈*'
global.dmenub = '*┊»*'
global.dmenub2 = '*┊*'
global.dmenuf = '*╰┅────────┅✦*'
global.htjava = '⫹⫺'
global.htki = '*⭑•̩̩͙⊱•••• ☪*'
global.htka = '*☪ ••••̩̩͙⊰•⭑*'
global.comienzo = '• • ◕◕════'
global.fin = '════◕◕ • •'

global.fgif = {
  key: { participant: '0@s.whatsapp.net' },
  message: {
    videoMessage: {
      title: wm,
      h: 'Hmm',
      seconds: '999999999',
      gifPlayback: 'true',
      caption: bottime,
      jpegThumbnail: readAsset('Menu.png')
    }
  }
}

const file = fileURLToPath(import.meta.url)
watchFile(file, () => {
  unwatchFile(file)
  console.log(chalk.redBright("Update 'config.js'"))
  import(`${file}?update=${Date.now()}`)
})
