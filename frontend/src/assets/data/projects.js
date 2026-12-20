export const PROJECTS = [
  { id: 'payments-api', name: 'payments-api', desc: 'Real-time ledger sync and settlement engine', lang: 'TypeScript', live: true, users: ['you', 'maya', 'leo', 'sofia', 'dev'], edited: 'Just now' },
  { id: 'design-system', name: 'design-system', desc: 'Shared components, tokens and docs site', lang: 'React', live: true, users: ['sofia', 'dev'], edited: '12 min ago' },
  { id: 'auth-service', name: 'auth-service', desc: 'Sessions, OAuth and role-based access', lang: 'Go', live: false, users: ['leo', 'you'], edited: '3 h ago' },
  { id: 'ml-pipeline', name: 'ml-pipeline', desc: 'Feature store and nightly training jobs', lang: 'Python', live: false, users: ['maya'], edited: 'Yesterday' },
];

export const ACTIVITY = [
  { id: 1, who: 'maya', text: 'pushed v24 to syncEngine.ts', when: '2 min ago' },
  { id: 2, who: 'sofia', text: 'added SessionOptions interface', when: '18 min ago' },
  { id: 3, who: 'dev', text: 'joined the payments-api session', when: '31 min ago' },
  { id: 4, who: 'leo', text: 'resolved a merge conflict in crdt.ts', when: '1 h ago' },
  { id: 5, who: 'you', text: 'created the design-system session', when: '3 h ago' },
];
