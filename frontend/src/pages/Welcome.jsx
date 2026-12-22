import Icon, { Logo } from '../components/Common/Icon.jsx'

export default function Welcome({ names, actions }) {
  const start = [
    ['plus', 'New file...', actions.newFile],
    ['file', 'Open file...', actions.openFile],
    ['folder', 'Open folder...', actions.openFolder],
    ['search', 'Show all commands...', actions.palette],
  ]
  return (
    <div className="welcome">
      <div className="welcome-inner">
        <h1>CodeDuo</h1>
        <p className="tagline">Write code side by side, from anywhere.</p>
        <section className="hero">
          <div>
            <p className="kicker"><Logo /> Live session <span>Shared</span></p>
            <h2>Every cursor, every change, in one window</h2>
            <p className="muted">Open a second tab and type. Edits merge and each person gets their own colour.</p>
            <button className="primary" onClick={actions.invite}>Open a second window</button>
          </div>
          <div className="art" aria-hidden="true">
            {['#5eead4', '#ff9b85', '#fbd35a', '#b9a4ff'].map((c, i) => (
              <div key={c} style={{ marginLeft: (i % 2) * 24 }}><i style={{ background: c }} /><span style={{ width: 150 - i * 22 }} /><em style={{ background: c }} /></div>
            ))}
          </div>
        </section>
        <div className="columns">
          <section>
            <h3>Start</h3>
            {start.map(([icon, label, action]) => <button key={label} className="link" onClick={action}><Icon name={icon} /> {label}</button>)}
          </section>
          <section>
            <h3>Files in this workspace</h3>
            {names.slice(0, 8).map((n) => <button key={n} className="link" onClick={() => actions.open(n)}>{n} <small>orbit-api</small></button>)}
          </section>
        </div>
      </div>
    </div>
  )
}
