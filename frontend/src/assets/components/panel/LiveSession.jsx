import { useLiveMetrics } from '../../context/LiveMetricsContext.jsx';
import { USERS } from '../../data/users.js';
import './panel.css';

export default function LiveSession() {
  const { latency, ops, merged, tick } = useLiveMetrics();

  const stats = [
    { label: 'LATENCY', value: latency, unit: 'ms', pct: Math.min(100, latency * 3.2), color: '#34D399' },
    { label: 'OPS / SEC', value: ops, unit: 'ops', pct: Math.min(100, ops * 1.8), color: '#7C5CFF' },
    { label: 'AUTO-MERGED', value: merged, unit: 'conflicts', pct: 62, color: '#22D3EE' },
  ];
  const feed = [
    { u: USERS.maya, text: `edited line ${14 + (tick % 3)}`, time: 'now' },
    { u: USERS.leo, text: 'is reading apply()', time: '4s' },
    { u: USERS.sofia, text: 'added a comment on line 5', time: '21s' },
    { u: USERS.dev, text: 'joined the session', time: '1m' },
  ];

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
          <div className="feed" key={f.u.id} style={{ '--c': f.u.color }}>
            <i />
            <span><b>{f.u.name}</b> {f.text}</span>
            <time>{f.time}</time>
          </div>
        ))}
      </div>
    </div>
  );
}
