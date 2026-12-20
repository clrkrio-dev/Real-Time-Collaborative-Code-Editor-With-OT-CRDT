import { useState } from 'react';
import LiveSession from './LiveSession.jsx';
import Terminal from './Terminal.jsx';
import './panel.css';

const TABS = [
  { id: 'session', label: 'LIVE SESSION' },
  { id: 'terminal', label: 'TERMINAL' },
];

export default function BottomPanel() {
  const [tab, setTab] = useState('session');
  return (
    <section className="bpanel" aria-label="Panel">
      <div className="bpanel__tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={`bpanel__tab ${tab === t.id ? 'is-active' : ''}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      {tab === 'session' ? <LiveSession /> : <Terminal />}
    </section>
  );
}
