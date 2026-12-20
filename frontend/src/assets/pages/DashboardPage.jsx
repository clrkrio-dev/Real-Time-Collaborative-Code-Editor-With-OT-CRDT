import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import Badge from '../components/ui/Badge.jsx';
import { AvatarStack } from '../components/ui/Avatar.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useLiveMetrics } from '../context/LiveMetricsContext.jsx';
import { useWorkspace } from '../context/workspaceContext.js';
import '../styles/pages.css';

export default function DashboardPage() {
  const { user } = useAuth();
  const { latency, ops, merged } = useLiveMetrics();
  const { workspace } = useWorkspace();
  const navigate = useNavigate();
  const open = () => navigate('/app/editor');
  const { projects, activity, users, members } = workspace;

  const kpis = [
    { label: 'Active sessions', value: projects.filter((project) => project.live).length, hint: 'Currently live' },
    { label: 'Collaborators online', value: members.filter((member) => member.online).length, hint: `of ${members.length} members` },
    { label: 'Merges today', value: merged, hint: 'Synced from workspace' },
    { label: 'Sync latency', value: `${latency} ms`, hint: `${ops} ops / sec` },
  ];

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <h1>Good to see you, {user.name.split(' ')[0]}</h1>
          <p>Here is what your team is working on right now.</p>
        </div>
        <div className="page__actions">
          <Button variant="ghost" onClick={open}>Join with code</Button>
          <Button icon="plus" onClick={open}>New session</Button>
        </div>
      </div>

      <div className="grid grid--4" style={{ marginBottom: 16 }}>
        {kpis.map((k, i) => (
          <div className="card" key={k.label} style={{ animationDelay: `${i * 70}ms` }}>
            <div className="kpi__label">{k.label}</div>
            <div className="kpi__value">{k.value}</div>
            <div className="kpi__hint">{k.hint}</div>
          </div>
        ))}
      </div>

      <div className="grid grid--2">
        <section className="card" style={{ animationDelay: '280ms' }}>
          <h2>Recent sessions</h2>
          <div className="projects">
            {projects.map((p) => (
              <article className="project" key={p.id}>
                <div className="project__top">
                  <span className="project__name">{p.name}</span>
                  {p.live ? <Badge tone="ok">LIVE</Badge> : <Badge>IDLE</Badge>}
                </div>
                <p className="project__desc">{p.desc}</p>
                <div className="project__foot">
                  <AvatarStack users={p.users.map((u) => users[u]).filter(Boolean)} size={24} />
                  <span className="project__meta">{p.lang} · {p.edited}</span>
                </div>
                <Button size="sm" variant="ghost" onClick={open}>Open session</Button>
              </article>
            ))}
            {projects.length === 0 && <p>No sessions yet.</p>}
          </div>
        </section>

        <section className="card" style={{ animationDelay: '350ms' }}>
          <h2>Team activity</h2>
          <ul className="activity-list">
            {activity.map((a) => {
              const u = users[a.who];
              if (!u) return null;
              return (
                <li key={a.id} style={{ '--c': u.color }}>
                  <span><b>{u.name}</b> {a.text}</span>
                  <time>{a.when}</time>
                </li>
              );
            })}
            {activity.length === 0 && <li>No recent activity.</li>}
          </ul>
        </section>
      </div>
    </div>
  );
}
