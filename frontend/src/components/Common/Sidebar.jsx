import { useState } from 'react'
import Icon from './Icon.jsx'

function Explorer({ names, active, actions }) {
  return (
    <>
      <div className="row-actions">
        <button onClick={actions.newFile}><Icon name="plus" size={14} /> New file</button>
        <button onClick={actions.openFile}>Open file</button>
      </div>
      {names.map((name) => (
        <div key={name} className={`item ${active === name ? 'on' : ''}`}>
          <button className="grow" onClick={() => actions.open(name)}><Icon name="file" size={14} /> {name}</button>
          <button aria-label={`Delete ${name}`} title="Delete" onClick={() => actions.remove(name)}><Icon name="close" size={12} /></button>
        </div>
      ))}
    </>
  )
}

function Search({ contents, actions }) {
  const [query, setQuery] = useState('')
  const hits = query
    ? Object.entries(contents).flatMap(([name, text]) =>
        text.split('\n').map((line, i) => ({ name, line: i + 1, text: line })).filter((h) => h.text.toLowerCase().includes(query.toLowerCase())))
    : []
  return (
    <>
      <input aria-label="Search in files" placeholder="Search in files" value={query} onChange={(e) => setQuery(e.target.value)} />
      {query && <p className="muted">{hits.length} result(s)</p>}
      {hits.slice(0, 100).map((h) => (
        <button key={`${h.name}:${h.line}`} className="item column" onClick={() => actions.open(h.name, h.line)}>
          <small>{h.name}:{h.line}</small><code>{h.text.trim()}</code>
        </button>
      ))}
    </>
  )
}

function SourceControl({ changed, commits, actions }) {
  const [message, setMessage] = useState('')
  return (
    <>
      <input aria-label="Commit message" placeholder="Commit message" value={message} onChange={(e) => setMessage(e.target.value)} />
      <button className="primary" disabled={!changed.length} onClick={() => { actions.commit(message || 'Update files'); setMessage('') }}>Commit {changed.length || ''}</button>
      <h3>Changes</h3>
      {!changed.length && <p className="muted">No changes.</p>}
      {changed.map((name) => <button key={name} className="item" onClick={() => actions.diff(name)}><span className="grow">{name}</span><b>M</b></button>)}
      <h3>History</h3>
      {!commits.length && <p className="muted">No commits yet.</p>}
      {[...commits].reverse().map((c) => (
        <div key={c.id} className="item">
          <span className="grow">{c.message}<small>{c.who} · {c.time}</small></span>
          <button onClick={() => actions.restore(c)}>Restore</button>
        </div>
      ))}
    </>
  )
}

function Settings({ settings, set }) {
  const toggle = (key, label) => (
    <label className="check"><input type="checkbox" checked={settings[key]} onChange={(e) => set(key, e.target.checked)} /> {label}</label>
  )
  return (
    <>
      <label>Theme<select value={settings.theme} onChange={(e) => set('theme', e.target.value)}><option value="dark">Dark</option><option value="light">Light</option></select></label>
      <label>Font size: {settings.fontSize}<input type="range" min="11" max="24" value={settings.fontSize} onChange={(e) => set('fontSize', +e.target.value)} /></label>
      <label>Tab size<select value={settings.tabSize} onChange={(e) => set('tabSize', +e.target.value)}><option>2</option><option>4</option></select></label>
      {toggle('minimap', 'Minimap')}
      {toggle('wordWrap', 'Word wrap')}
    </>
  )
}

function Account({ account }) {
  return (
    <>
      <div className="account-profile">
        <span className="account-avatar" style={{ '--account-color': account.color }}>{account.name.slice(0, 1).toUpperCase()}</span>
        <span><b>{account.name}</b><small>Current profile</small></span>
      </div>
      <p className="muted">This profile name and cursor colour identify you in shared sessions.</p>
      <div className="account-color"><i className="dot" style={{ background: account.color }} /> Cursor colour</div>
    </>
  )
}

const TITLES = { files: 'Explorer', search: 'Search', branch: 'Source control', run: 'Run', people: 'Collaborators', account: 'Account', gear: 'Settings' }

export default function Sidebar({ view, ...p }) {
  return (
    <aside className="sidebar" style={p.style}>
      <h2>{TITLES[view]}</h2>
      {view === 'files' && <Explorer names={p.names} active={p.active} actions={p.actions} />}
      {view === 'search' && <Search contents={p.contents} actions={p.actions} />}
      {view === 'branch' && <SourceControl changed={p.changed} commits={p.commits} actions={p.actions} />}
      {view === 'run' && (
        <>
          <p className="muted">Runs the open JavaScript or TypeScript file in an isolated worker.</p>
          <button className="primary" onClick={p.actions.run}>Run {p.active || 'file'}</button>
        </>
      )}
      {view === 'people' && (
        <>
          {p.peers.map((u) => (
            <div key={u.id} className="item"><i className="dot" style={{ background: u.color }} /><span className="grow">{u.name}{u.me && ' (you)'}<small>{u.file || 'Welcome page'}</small></span>
              {!u.me && u.file && <button onClick={() => p.actions.open(u.file)}>Follow</button>}
            </div>
          ))}
          <p className="muted">Open this app in a second tab to see another cursor.</p>
        </>
      )}
      {view === 'account' && <Account account={p.account} />}
      {view === 'gear' && <Settings settings={p.settings} set={p.actions.set} />}
    </aside>
  )
}
