import './panel.css';

const LINES = [
  { t: '$ npm run dev', c: '#C0CAF5' },
  { t: '▲ server listening on :4000', c: '#7AA2F7' },
  { t: '✓ room "payments-api" ready · 5 peers connected', c: '#9ECE6A' },
  { t: '[sync] merged 3 ops from Maya (v24) in 4 ms', c: '#8B94A7' },
  { t: '[sync] cursor update ← Leo', c: '#8B94A7' },
];

export default function Terminal() {
  return (
    <div className="term">
      {LINES.map((l, i) => <div key={i} style={{ color: l.c }}>{l.t}</div>)}
      <div className="term__prompt">
        <span style={{ color: '#34D399' }}>➜</span> <span style={{ color: '#7AA2F7' }}>payments-api</span> <span className="term__caret" />
      </div>
    </div>
  );
}
