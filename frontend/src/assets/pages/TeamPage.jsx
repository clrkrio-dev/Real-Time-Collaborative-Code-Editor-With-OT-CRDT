import { useState } from 'react';
import Avatar from '../components/ui/Avatar.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import { useWorkspace } from '../context/workspaceContext.js';
import '../styles/pages.css';

export default function TeamPage() {
  const [following, setFollowing] = useState(null);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Editor');
  const [error, setError] = useState('');
  const { workspace, sendInvite } = useWorkspace();
  const { members, invites } = workspace;

  const online = members.filter((m) => m.online).length;

  async function invite(e) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    try {
      await sendInvite(email.trim(), role);
      setEmail('');
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <h1>Team</h1>
          <p>{online} of {members.length} members are in a session right now.</p>
        </div>
      </div>

      <div className="grid grid--2">
        <section className="card">
          <h2>Members</h2>
          <ul className="members">
            {members.map((m) => {
              const on = following === m.id;
              return (
                <li key={m.id} className={m.online ? '' : 'members__off'}>
                  <Avatar user={m} size={36} ring={m.online} />
                  <div className="members__who">
                    <div className="members__name">{m.id === 'you' ? 'You' : m.name}<Badge>{m.role}</Badge></div>
                    <div className="members__activity">{m.activity}</div>
                  </div>
                  {m.online && m.id !== 'you' && (
                    <Button size="sm" variant={on ? 'primary' : 'ghost'} aria-pressed={on} onClick={() => setFollowing(on ? null : m.id)}>
                      {on ? 'Following' : 'Follow'}
                    </Button>
                  )}
                </li>
              );
            })}
            {members.length === 0 && <li>No team members yet.</li>}
          </ul>
        </section>

        <section className="card">
          <h2>Invite a teammate</h2>
          <form onSubmit={invite} noValidate>
            <div className="field">
              <label htmlFor="invite-email">Email</label>
              <input id="invite-email" className="input" type="email" placeholder="teammate@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="invite-role">Role</label>
              <select id="invite-role" className="input" value={role} onChange={(e) => setRole(e.target.value)}>
                <option>Editor</option>
                <option>Viewer</option>
              </select>
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <Button type="submit" block icon="mail">Send invite</Button>
          </form>

          {invites.length > 0 && (
            <ul className="members" style={{ marginTop: 18 }}>
              {invites.map((p) => (
                <li key={p.id}>
                  <div className="members__who">
                    <div className="members__name">{p.email}</div>
                    <div className="members__activity">{p.role}</div>
                  </div>
                  <Badge tone="warn">{p.status.toUpperCase()}</Badge>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
