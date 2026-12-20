export const USERS = {
  you: { id: 'you', name: 'You', initials: 'Y', color: '#34D399', role: 'Owner' },
  maya: { id: 'maya', name: 'Maya', initials: 'M', color: '#A78BFA', role: 'Editor' },
  leo: { id: 'leo', name: 'Leo', initials: 'L', color: '#22D3EE', role: 'Editor' },
  sofia: { id: 'sofia', name: 'Sofia', initials: 'S', color: '#FBBF24', role: 'Editor' },
  dev: { id: 'dev', name: 'Dev', initials: 'D', color: '#F472B6', role: 'Editor' },
};

export const USER_LIST = Object.values(USERS);

/** Team page: online users plus members who are offline. */
export const MEMBERS = [
  { ...USERS.you, online: true, activity: 'Reviewing apply() in syncEngine.ts' },
  { ...USERS.maya, online: true, activity: 'Editing syncEngine.ts' },
  { ...USERS.leo, online: true, activity: 'Reading crdt.ts' },
  { ...USERS.sofia, online: true, activity: 'Editing SessionOptions' },
  { ...USERS.dev, online: true, activity: 'Working in socket.ts' },
  { id: 'ana', name: 'Ana', initials: 'A', color: '#60A5FA', role: 'Viewer', online: false, activity: 'Last seen 2 h ago' },
  { id: 'kenji', name: 'Kenji', initials: 'K', color: '#FB923C', role: 'Editor', online: false, activity: 'Last seen yesterday' },
];
