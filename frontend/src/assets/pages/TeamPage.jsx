import { useState } from 'react';
import Avatar from '../components/ui/Avatar.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import { MEMBERS } from '../data/users.js';
import './pages.css';

export default function TeamPage() {
  const [following, setFollowing] = useState(null);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Editor');
  const [error, setError] = useState('');
  const [pending, setPending] = useState([]);

  const online = MEMBERS.filter((m) => m.online).length;

  function invite(e) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setPending((p) => [...p, { email: email.trim(), role }]);
    setEmail('');
  }

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <h1>Team</h1>
          <p>{online} of {MEMBERS.length} members are in a session right now.</p>
        </div>
      </div>

      <div className="grid grid--2">
        <section className="card">
          <h2>Members</h2>
          <ul className="members">
            {MEMBERS.map((m) => {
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

          {pending.length > 0 && (
            <ul className="members" style={{ marginTop: 18 }}>
              {pending.map((p, i) => (
                <li key={i}>
                  <div className="members__who">
                    <div className="members__name">{p.email}</div>
                    <div className="members__activity">{p.role}</div>
                  </div>
                  <Badge tone="warn">PENDING</Badge>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
