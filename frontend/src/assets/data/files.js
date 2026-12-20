export const FILE_TREE = [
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
];

export const FILE_META = {
  'syncEngine.ts': { path: ['src', 'sync', 'syncEngine.ts'], symbols: ['SyncEngine', 'apply'] },
  'crdt.ts': { path: ['src', 'sync', 'crdt.ts'], symbols: ['Doc', 'merge'] },
  'utils.ts': { path: ['src', 'sync', 'utils.ts'], symbols: ['throttle'] },
  'socket.ts': { path: ['src', 'server', 'socket.ts'], symbols: ['connect'] },
};

export const FILE_CONTENTS = {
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
};

/** Scripted positions for each remote user. Lines are 0-based, cols are characters. */
export const CURSOR_SCRIPTS = {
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
  'socket.ts': {
    dev: [{ line: 7, col: 10 }, { line: 12, col: 20 }],
  },
};
