import { useOutletContext } from 'react-router-dom';
import Avatar from '../components/ui/Avatar.jsx';
import Button from '../components/ui/Button.jsx';
import Toggle from '../components/ui/Toggle.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
import '../styles/pages.css';

const OPTIONS = [
  { key: 'cursorLabels', title: 'Cursor name labels', desc: 'Show a name flag above each collaborator’s cursor.' },
  { key: 'animations', title: 'Animations', desc: 'Move cursors and update live numbers automatically.' },
  { key: 'autoSave', title: 'Auto-save', desc: 'Sync every change to your team as you type.' },
];

export default function SettingsPage() {
  const { user } = useAuth();
  const { settings, setSetting } = useSettings();
  const { requestLogout } = useOutletContext();
  const me = {
    name: user.name,
    initials: user.name.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase(),
    color: '#34D399',
  };

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <h1>Settings</h1>
          <p>Account and editor preferences.</p>
        </div>
      </div>

      <div className="settings">
        <section className="card">
          <h2>Account</h2>
          <div className="account">
            <Avatar user={me} size={48} ring />
            <div><strong>{user.name}</strong><span>{user.email}</span></div>
          </div>
          <Button variant="ghost" icon="logout" onClick={requestLogout}>Log out</Button>
        </section>

        <section className="card">
          <h2>Editor</h2>
          {OPTIONS.map((o) => (
            <div className="setting" key={o.key}>
              <div><strong>{o.title}</strong><span>{o.desc}</span></div>
              <Toggle label={o.title} checked={settings[o.key]} onChange={(v) => setSetting(o.key, v)} />
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
