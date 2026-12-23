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
            <div className="sk-window">
              <div className="sk-titlebar"><span /></div>
              <div className="sk-body">
                <div className="sk-side">
                  <div className="sk-new"><b>+</b><span style={{ width: 52 }} /></div>
                  <div className="sk-row"><i className="sk-square" style={{ background: 'var(--warning)' }} /><span style={{ width: 40 }} /></div>
                  <div className="sk-row sk-on"><i className="sk-ring" /><span style={{ width: 60 }} /></div>
                  <div className="sk-row"><i className="sk-ring" /><span style={{ width: 46 }} /></div>
                  <div className="sk-row"><i className="sk-square" style={{ background: 'var(--purple)' }} /><span style={{ width: 30 }} /></div>
                  <div className="sk-row"><i className="sk-dot" /><span style={{ width: 58 }} /></div>
                  <div className="sk-row"><i className="sk-dot" /><span style={{ width: 42 }} /></div>
                  <div className="sk-row"><i className="sk-ring" /><span style={{ width: 50 }} /></div>
                  <div className="sk-row"><i className="sk-branch">⑂</i><span style={{ width: 32 }} /></div>
                </div>
                <div className="sk-main">
                  <div className="sk-head"><span style={{ width: 74 }} /></div>
                  <div className="sk-bubble"><span style={{ width: '70%' }} /></div>
                  <div className="sk-line"><b className="sk-check">✓</b><span style={{ width: 64 }} /></div>
                  <div className="sk-line"><b className="sk-check">✓</b><span style={{ width: 52 }} /></div>
                  <div className="sk-line"><i className="sk-ring" /><span style={{ width: 38 }} /></div>
                  <div className="sk-card">
                    <div className="sk-cardrow"><span style={{ width: 72 }} /><span className="sk-add" /><span className="sk-del" /></div>
                    <div className="sk-cardrow"><span style={{ width: 54 }} /><span className="sk-add" /><span className="sk-del" /></div>
                  </div>
                  <div className="sk-card sk-single"><span style={{ width: 58 }} /></div>
                </div>
              </div>
            </div>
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
