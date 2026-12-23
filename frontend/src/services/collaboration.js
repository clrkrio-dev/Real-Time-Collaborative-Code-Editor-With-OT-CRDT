import * as Y from 'yjs'
import { Awareness, encodeAwarenessUpdate, applyAwarenessUpdate, removeAwarenessStates } from 'y-protocols/awareness'
import { WebsocketProvider } from 'y-websocket'

const SAMPLES = {
  'main.js': `// Press Run (or Ctrl+Enter) to execute this file
function greet(name) {
  return \`Hello, \${name}!\`
}

const team = ['Mika', 'Jun', 'Ari']
team.forEach((person) => console.log(greet(person)))
`,
  'session.ts': `type Peer = { name: string; line: number }

export class Session {
  peers = new Map<string, Peer>()

  join(id: string, name: string) {
    this.peers.set(id, { name, line: 1 })
  }
}
`,
  'styles.css': `.editor {\n  border-radius: 12px;\n}\n`,
  'README.md': `# orbit-api\n\nOpen this app in a second tab to edit together.\n`,
}

const KEY = 'tandem-workspace-v1'
const PEOPLE = [['Kai', '#3fb950'], ['Mika', '#bc8cff'], ['Jun', '#d29922'], ['Ari', '#58a6ff'], ['Sol', '#56d364'], ['Noa', '#f85149']]

const toBase64 = (u8) => { let s = ''; u8.forEach((b) => (s += String.fromCharCode(b))); return btoa(s) }
const fromBase64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))

/** One shared document: synced across browser tabs, or across machines via VITE_WS_URL. */
export function createWorkspace() {
  const doc = new Y.Doc()
  const files = doc.getMap('files')
  const folders = doc.getMap('folders')
  const base = doc.getMap('base') // last committed content, used by Source Control
  const commits = doc.getArray('commits')
  const chat = doc.getArray('chat')
  const chatReactions = doc.getMap('chatReactions')

  let saved = null
  try { saved = localStorage.getItem(KEY) } catch { /* storage blocked */ }
  if (saved) Y.applyUpdate(doc, fromBase64(saved))
  else {
    // fixed clientID: two fresh tabs produce identical ops, so samples never duplicate
    const seed = new Y.Doc()
    seed.clientID = 1
    Object.entries(SAMPLES).forEach(([name, text]) => {
      seed.getMap('files').set(name, new Y.Text(text))
      seed.getMap('base').set(name, text)
    })
    Y.applyUpdate(doc, Y.encodeStateAsUpdate(seed))
  }

  let timer
  doc.on('update', () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      try { localStorage.setItem(KEY, toBase64(Y.encodeStateAsUpdate(doc))) } catch { /* ignore */ }
    }, 300)
  })

  const awareness = new Awareness(doc)
  const [name, color] = PEOPLE[Math.floor(Math.random() * PEOPLE.length)]
  awareness.setLocalStateField('user', { name, color })

  const url = import.meta.env.VITE_WS_URL
  if (url) new WebsocketProvider(url, 'tandem-room', doc, { awareness })
  else if (typeof BroadcastChannel !== 'undefined') connectTabs(doc, awareness)

  return { doc, files, folders, base, commits, chat, chatReactions, awareness, me: { name, color } }
}

function connectTabs(doc, awareness) {
  const channel = new BroadcastChannel('tandem-room')
  const post = (type, data) => channel.postMessage({ type, data })
  const presence = () => post('awareness', encodeAwarenessUpdate(awareness, [doc.clientID]))

  doc.on('update', (update, origin) => origin !== channel && post('update', update))
  awareness.on('update', (_, origin) => origin === 'local' && presence())
  channel.onmessage = ({ data: { type, data } }) => {
    if (type === 'update') Y.applyUpdate(doc, data, channel)
    if (type === 'awareness') applyAwarenessUpdate(awareness, data, channel)
    if (type === 'hello') { post('update', Y.encodeStateAsUpdate(doc)); presence() }
  }
  post('hello')
  post('update', Y.encodeStateAsUpdate(doc))
  presence()
  setInterval(presence, 10000)
  window.addEventListener('beforeunload', () => removeAwarenessStates(awareness, [doc.clientID], 'local'))
}

export const snapshot = (files) => Object.fromEntries([...files].map(([n, t]) => [n, t.toString()]))
