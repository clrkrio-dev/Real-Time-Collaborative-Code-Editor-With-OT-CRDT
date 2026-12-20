const users = {
  you: { id: 'you', name: 'You', initials: 'Y', color: '#34D399', role: 'Owner' },
  maya: { id: 'maya', name: 'Maya', initials: 'M', color: '#A78BFA', role: 'Editor' },
  leo: { id: 'leo', name: 'Leo', initials: 'L', color: '#22D3EE', role: 'Editor' },
  sofia: { id: 'sofia', name: 'Sofia', initials: 'S', color: '#FBBF24', role: 'Editor' },
  dev: { id: 'dev', name: 'Dev', initials: 'D', color: '#F472B6', role: 'Editor' },
  ana: { id: 'ana', name: 'Ana', initials: 'A', color: '#60A5FA', role: 'Viewer' },
  kenji: { id: 'kenji', name: 'Kenji', initials: 'K', color: '#FB923C', role: 'Editor' },
}

const fileTree = [
  { id: 'src', name: 'src', depth: 0, type: 'folder' },
  { id: 'sync', name: 'sync', depth: 1, type: 'folder' },
  { id: 'syncEngine.ts', name: 'syncEngine.ts', depth: 2, type: 'file', chip: 'TS', chipColor: '#4C9AFF' },
  { id: 'crdt.ts', name: 'crdt.ts', depth: 2, type: 'file', chip: 'TS', chipColor: '#4C9AFF' },
  { id: 'utils.ts', name: 'utils.ts', depth: 2, type: 'file', chip: 'TS', chipColor: '#4C9AFF' },
  { id: 'server', name: 'server', depth: 1, type: 'folder' },
  { id: 'socket.ts', name: 'socket.ts', depth: 2, type: 'file', chip: 'TS', chipColor: '#4C9AFF' },
  { id: 'rooms.ts', name: 'rooms.ts', depth: 2, type: 'file', chip: 'TS', chipColor: '#4C9AFF' },
  { id: 'index.ts', name: 'index.ts', depth: 1, type: 'file', chip: 'TS', chipColor: '#4C9AFF' },
  { id: 'package.json', name: 'package.json', depth: 0, type: 'file', chip: '{}', chipColor: '#FBBF24' },
  { id: 'README.md', name: 'README.md', depth: 0, type: 'file', chip: 'MD', chipColor: '#8B94A7' },
]

const fileMeta = {
  'syncEngine.ts': { path: ['src', 'sync', 'syncEngine.ts'], symbols: ['SyncEngine', 'apply'] },
  'crdt.ts': { path: ['src', 'sync', 'crdt.ts'], symbols: ['Doc', 'merge'] },
  'utils.ts': { path: ['src', 'sync', 'utils.ts'], symbols: ['throttle'] },
  'socket.ts': { path: ['src', 'server', 'socket.ts'], symbols: ['connect'] },
}

const files = {
  'syncEngine.ts': `import { Doc, Peer, Op } from './crdt';
import { throttle } from './utils';

export interface SessionOptions {
  roomId: string;
  user: Peer;
}

export class SyncEngine {
  private doc = new Doc();
  private peers = new Map<string, Peer>();

  constructor(private opts: SessionOptions) {
    this.broadcast = throttle(this.broadcast, 16);
  }

  // Merge a remote op without breaking local intent
  apply(op: Op) {
    const merged = this.doc.merge(op);
    this.emit('change', merged);
    return merged.version;
  }

  broadcast(cursor: Cursor) {
    this.socket.send({ type: 'cursor', cursor });
  }
}`,
  'crdt.ts': `export type Op = { id: string; clock: number; pos: number; text: string };

export class Doc {
  private ops: Op[] = [];
  private clock = 0;

  merge(op: Op) {
    // Last-writer-wins on equal clocks, peer id breaks ties
    this.clock = Math.max(this.clock, op.clock) + 1;
    this.ops.push(op);
    this.ops.sort((a, b) => a.clock - b.clock || a.id.localeCompare(b.id));
    return { version: this.clock, ops: this.ops };
  }

  get version() {
    return this.clock;
  }
}`,
  'socket.ts': `import { SyncEngine } from './syncEngine';

export function connect(url: string, engine: SyncEngine) {
  const socket = new WebSocket(url);

  socket.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.type === 'op') engine.apply(msg.op);
  };

  socket.onclose = () => {
    // Back off, then rejoin the room
    setTimeout(() => connect(url, engine), 1000);
  };

  return socket;
}`,
  'utils.ts': `export function throttle<T extends (...args: any[]) => void>(fn: T, ms: number) {
  let last = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - last >= ms) {
      last = now;
      fn(...args);
    }
  };
}`,
}

const cursorScripts = {
  'syncEngine.ts': {
    maya: [{ line: 13, col: 21, end: 49 }, { line: 10, col: 18, end: 41 }, { line: 9, col: 16, end: 25 }],
    leo: [{ line: 23, col: 12 }, { line: 24, col: 28 }, { line: 16, col: 52 }],
    sofia: [{ line: 4, col: 17 }, { line: 5, col: 13 }, { line: 3, col: 23 }],
    dev: [{ line: 26, col: 1 }, { line: 21, col: 3 }, { line: 17, col: 17 }],
  },
  'crdt.ts': {
    maya: [{ line: 8, col: 10, end: 30 }, { line: 10, col: 15 }],
    leo: [{ line: 15, col: 11 }, { line: 7, col: 30 }],
  },
  'socket.ts': { dev: [{ line: 7, col: 10 }, { line: 12, col: 20 }] },
}

const workspace = {
  users,
  userList: Object.values(users).slice(0, 5),
  members: [
    { ...users.you, online: true, activity: 'Reviewing apply() in syncEngine.ts' },
    { ...users.maya, online: true, activity: 'Editing syncEngine.ts' },
    { ...users.leo, online: true, activity: 'Reading crdt.ts' },
    { ...users.sofia, online: true, activity: 'Editing SessionOptions' },
    { ...users.dev, online: true, activity: 'Working in socket.ts' },
    { ...users.ana, online: false, activity: 'Last seen 2 h ago' },
    { ...users.kenji, online: false, activity: 'Last seen yesterday' },
  ],
  projects: [
    { id: 'payments-api', name: 'payments-api', desc: 'Real-time ledger sync and settlement engine', lang: 'TypeScript', live: true, users: ['you', 'maya', 'leo', 'sofia', 'dev'], edited: 'Just now' },
    { id: 'design-system', name: 'design-system', desc: 'Shared components, tokens and docs site', lang: 'React', live: true, users: ['sofia', 'dev'], edited: '12 min ago' },
    { id: 'auth-service', name: 'auth-service', desc: 'Sessions, OAuth and role-based access', lang: 'Go', live: false, users: ['leo', 'you'], edited: '3 h ago' },
    { id: 'ml-pipeline', name: 'ml-pipeline', desc: 'Feature store and nightly training jobs', lang: 'Python', live: false, users: ['maya'], edited: 'Yesterday' },
  ],
  activity: [
    { id: 1, who: 'maya', text: 'pushed v24 to syncEngine.ts', when: '2 min ago' },
    { id: 2, who: 'sofia', text: 'added SessionOptions interface', when: '18 min ago' },
    { id: 3, who: 'dev', text: 'joined the payments-api session', when: '31 min ago' },
    { id: 4, who: 'leo', text: 'resolved a merge conflict in crdt.ts', when: '1 h ago' },
    { id: 5, who: 'you', text: 'created the design-system session', when: '3 h ago' },
  ],
  fileTree,
  fileMeta,
  files,
  cursorScripts,
  versions: [
    { id: 'v24', file: 'syncEngine.ts', who: 'maya', msg: 'Throttle cursor broadcasts', when: '2 min ago', add: 1, del: 1, lines: [13] },
    { id: 'v23', file: 'syncEngine.ts', who: 'sofia', msg: 'Add SessionOptions interface', when: '18 min ago', add: 4, del: 0, lines: [3, 4, 5, 6] },
    { id: 'v22', file: 'syncEngine.ts', who: 'leo', msg: 'Extract merge into apply()', when: '1 h ago', add: 6, del: 3, lines: [16, 17, 18, 19, 20, 21] },
    { id: 'v21', file: 'syncEngine.ts', who: 'dev', msg: 'Scaffold SyncEngine class', when: '3 h ago', add: 9, del: 0, lines: [8, 9, 10] },
    { id: 'v20', file: 'syncEngine.ts', who: 'you', msg: 'Create sync module', when: 'Yesterday', add: 2, del: 0, lines: [0, 1] },
    { id: 'v19', file: 'crdt.ts', who: 'leo', msg: 'Break clock ties by peer id', when: '2 days ago', add: 3, del: 1, lines: [7, 8, 9, 10] },
    { id: 'v18', file: 'socket.ts', who: 'dev', msg: 'Reconnect with backoff', when: '2 days ago', add: 4, del: 0, lines: [10, 11, 12, 13] },
  ],
  messages: [
    { id: 1, who: 'maya', time: '10:42', text: 'Pushed the throttle fix. Can someone sanity-check the 16 ms interval?' },
    { id: 2, who: 'leo', time: '10:43', text: 'On it. Should we make the interval configurable through SessionOptions?' },
    { id: 3, who: 'sofia', time: '10:44', text: '+1. I will add a syncInterval option to the interface.' },
    { id: 4, who: 'you', time: '10:45', text: 'Nice. I am reviewing the merge path in apply() right now.' },
  ],
  metrics: { latency: 18, ops: 42, merged: 131 },
}

const invites = []

function getWorkspace() {
  return { ...workspace, invites }
}

function addMessage(message) {
  const newMessage = { ...message, id: Date.now(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  workspace.messages.push(newMessage)
  return newMessage
}

function addInvite(invite) {
  const newInvite = { ...invite, id: Date.now(), status: 'pending' }
  invites.push(newInvite)
  return newInvite
}

module.exports = { getWorkspace, addMessage, addInvite }
