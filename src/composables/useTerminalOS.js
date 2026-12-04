import { ref, computed, nextTick } from 'vue'
import { DICT, SKILLS } from '@/data/terminalOS'

const BAR_WIDTH = 22

function toBar(skill) {
  const on = Math.round((skill.pct / 100) * BAR_WIDTH)
  return {
    label: skill.label,
    bar: '█'.repeat(on),
    rest: '░'.repeat(BAR_WIDTH - on),
    color: skill.color,
    items: skill.items,
  }
}

const EGG = {
  hireMe: '[sudo] password for visitor: ********\npermission granted, forwarding to dauriaandrea99@gmail.com ✓\n(seriously though: ./contact.sh)',
  rmrf: 'nice try. this career is version-controlled, nothing gets deleted.',
  vim: 'entering vim... to exit: press ESC, type :q! and hit Enter.\nif you already knew that, we should definitely talk.',
  neofetch: 'OS: andrea_os v2.0 (human)\nHost: Milan, Italy\nKernel: full-stack 4.0+\nShell: TypeScript / Vue / Node / PHP\nUptime: 5+ years\nPackages: 15+ technologies (npm, composer)',
}

// Not a real AI, just a free, rule-based responder so non-dev visitors
// typing plain language ("hi", a question, ...) get something friendlier
// than a raw "command not found".
const GREETING_WORDS = ['hi', 'hello', 'hey', 'heya', 'yo', 'sup', 'hola', 'ciao', 'salve', 'buongiorno', 'buonasera', 'oi', 'bonjour']
const THANKS_WORDS = ['thanks', 'thank you', 'thx', 'ty', 'grazie', 'grazie mille', 'merci']

function isGreeting(n) {
  const tokens = n.replace(/[!?.]/g, '').split(' ')
  return tokens.some((tok) => GREETING_WORDS.includes(tok))
}

function isThanks(n) {
  return THANKS_WORDS.some((w) => n.includes(w))
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function useTerminalOS() {
  const lang = ref('en')
  const mode = ref('term')
  const history = ref([])
  const draft = ref('')
  const stack = ref([])
  const stackIdx = ref(-1)
  const scrollAreaRef = ref(null)
  const inputRef = ref(null)

  const promptName = 'visitor'
  const visitorLabel = 'recruiter'
  const cvUrl = `${import.meta.env.BASE_URL}cv.pdf`

  const t = computed(() => DICT[lang.value])
  const skillBars = computed(() => SKILLS.map(toBar))
  const modeLabel = computed(() => (mode.value === 'term' ? t.value.modeGui : t.value.modeTerm))

  function scrollToBottom() {
    const el = scrollAreaRef.value
    if (el) el.scrollTop = el.scrollHeight
  }

  function run(cmdText, type, extra) {
    if (type === 'clear') {
      history.value = []
      return
    }
    history.value = [...history.value, { cmd: cmdText, [type]: true, ...(extra || {}) }]
    stack.value = [...stack.value, cmdText]
    stackIdx.value = -1
    nextTick(scrollToBottom)
    setTimeout(scrollToBottom, 60)
    setTimeout(scrollToBottom, 350)
  }

  function exec(raw) {
    const c = raw.trim()
    const n = c.toLowerCase().replace(/\s+/g, ' ')
    if (!c) return
    const dict = t.value

    if (['whoami', 'about'].includes(n)) return run(c, 'whoami')
    if (['ls', 'ls projects', 'ls projects/', 'projects'].includes(n)) return run(c, 'projects')
    if (['cat experience.log', 'cat experience', 'experience', 'exp'].includes(n)) return run(c, 'exp')
    if (['skills --graph', 'skills', 'skills-graph'].includes(n)) return run(c, 'skills')
    if (['./contact.sh', 'contact.sh', 'contact', 'sh contact.sh'].includes(n)) return run(c, 'contact')
    if (['wget cv.pdf', 'wget cv', 'cv', 'download cv'].includes(n)) return run(c, 'cv')
    if (['help', '?', 'man andrea', '-h', '--help'].includes(n)) return run(c, 'help')
    if (n === 'clear' || n === 'cls') return run(c, 'clear')
    if (['lang --it', 'lang it', 'lang --en', 'lang en'].includes(n)) {
      const newLang = n.includes('it') ? 'it' : 'en'
      lang.value = newLang
      return run(c, 'egg', { eggText: DICT[newLang].langSet })
    }
    if (['sudo hire-me', 'sudo hire me', 'hire-me'].includes(n)) return run(c, 'egg', { eggText: EGG.hireMe })
    if (n.startsWith('rm -rf')) return run(c, 'egg', { eggText: EGG.rmrf })
    if (n === 'vim' || n === 'vi') return run(c, 'egg', { eggText: EGG.vim })
    if (n === 'neofetch') return run(c, 'egg', { eggText: EGG.neofetch })

    if (isGreeting(n)) return run(c, 'chat', { eggText: pickRandom(dict.chatGreetings) })
    if (isThanks(n)) return run(c, 'chat', { eggText: dict.chatThanks })

    return run(c, 'chat', { eggText: dict.chatFallback(c) })
  }

  function onKey(ev) {
    if (ev.key === 'Enter') {
      exec(draft.value)
      draft.value = ''
    } else if (ev.key === 'ArrowUp') {
      ev.preventDefault()
      if (!stack.value.length) return
      const idx = stackIdx.value === -1 ? stack.value.length - 1 : Math.max(0, stackIdx.value - 1)
      stackIdx.value = idx
      draft.value = stack.value[idx]
    } else if (ev.key === 'ArrowDown') {
      ev.preventDefault()
      if (stackIdx.value === -1) return
      const idx = stackIdx.value + 1
      if (idx >= stack.value.length) {
        stackIdx.value = -1
        draft.value = ''
      } else {
        stackIdx.value = idx
        draft.value = stack.value[idx]
      }
    }
  }

  function focusInput() {
    if (!window.getSelection()?.toString()) inputRef.value?.focus()
  }

  function toggleMode() {
    mode.value = mode.value === 'term' ? 'gui' : 'term'
  }

  function setLang(l) {
    lang.value = l
  }

  return {
    lang, mode, history, draft, stack, stackIdx,
    scrollAreaRef, inputRef,
    promptName, visitorLabel, cvUrl,
    t, skillBars, modeLabel,
    exec, onKey, focusInput, toggleMode, setLang,
  }
}
