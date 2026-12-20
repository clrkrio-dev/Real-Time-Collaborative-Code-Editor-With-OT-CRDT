import { useLiveMetrics } from '../../context/LiveMetricsContext.jsx';
import { useWorkspace } from '../../context/workspaceContext.js';
import './panel.css';

export default function LiveSession() {
  const { latency, ops, merged } = useLiveMetrics();
  const { workspace } = useWorkspace();

  const stats = [
    { label: 'LATENCY', value: latency, unit: 'ms', pct: Math.min(100, latency * 3.2), color: '#34D399' },
    { label: 'OPS / SEC', value: ops, unit: 'ops', pct: Math.min(100, ops * 1.8), color: '#7C5CFF' },
    { label: 'AUTO-MERGED', value: merged, unit: 'conflicts', pct: Math.min(100, merged), color: '#22D3EE' },
  ];
  const feed = workspace.activity
    .map((item) => ({ ...item, user: workspace.users[item.who] }))
    .filter((item) => item.user);

  return (
    <div className="session">
      <div className="session__stats">
        {stats.map((s) => (
          <div className="stat" key={s.label} style={{ '--c': s.color }}>
            <span className="stat__label">{s.label}</span>
            <span className="stat__value">{s.value}<small> {s.unit}</small></span>
            <span className="stat__bar"><i style={{ width: `${s.pct}%` }} /></span>
          </div>
        ))}
      </div>
      <div className="session__feed">
        {feed.map((f) => (
          <div className="feed" key={f.id} style={{ '--c': f.user.color }}>
            <i />
            <span><b>{f.user.name}</b> {f.text}</span>
            <time>{f.when}</time>
          </div>
        ))}
        {feed.length === 0 && <p>No recent activity.</p>}
      </div>
    </div>
  );
}
