import { useState } from 'react'
import Icon, { FileIcon } from './Icon.jsx'
import { ContextMenu } from './Panels.jsx'

function makeTree(names, folderPaths) {
  const root = { name: '', path: '', folders: new Map(), files: [] }
  const ensureFolder = (path) => {
    let node = root
    let currentPath = ''
    path.split('/').filter(Boolean).forEach((name) => {
      currentPath = currentPath ? `${currentPath}/${name}` : name
      if (!node.folders.has(name)) node.folders.set(name, { name, path: currentPath, folders: new Map(), files: [] })
      node = node.folders.get(name)
    })
    return node
  }

  folderPaths.forEach((path) => ensureFolder(path))
  names.forEach((path) => {
    const parts = path.split('/')
    const name = parts.pop()
    const parent = parts.length ? ensureFolder(parts.join('/')) : root
    parent.files.push({ name, path })
  })
  return root
}

function FileEntry({ file, active, actions, onMenu }) {
  return (
    <div className={`tree-item ${active === file.path ? 'on' : ''}`} onContextMenu={(event) => onMenu(event, file.path)}>
      <button role="treeitem" aria-selected={active === file.path} className="tree-file" onClick={() => actions.open(file.path)}>
        <FileIcon name={file.name} size={15} />
        <span>{file.name}</span>
      </button>
      <button className="tree-delete" aria-label={`Delete ${file.name}`} title="Delete" onClick={() => actions.remove(file.path)}><Icon name="close" size={12} /></button>
    </div>
  )
}

function FolderEntry({ folder, active, actions, onMenu }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="folder-node">
      <div className="tree-item folder-item">
        <button role="treeitem" aria-expanded={expanded} className="tree-file" onClick={() => setExpanded((open) => !open)}>
          <Icon name={expanded ? 'chevronDown' : 'chevronRight'} size={14} />
          <Icon name="folder" size={15} />
          <span>{folder.name}</span>
        </button>
        <button className="tree-delete" aria-label={`Delete folder ${folder.name}`} title="Delete folder" onClick={() => actions.removeFolder(folder.path)}><Icon name="close" size={12} /></button>
      </div>
      {expanded && <div className="folder-children" role="group">
        <TreeEntries node={folder} active={active} actions={actions} onMenu={onMenu} />
      </div>}
    </div>
  )
}

function TreeEntries({ node, active, actions, onMenu }) {
  const folders = [...node.folders.values()].sort((a, b) => a.name.localeCompare(b.name))
  const files = [...node.files].sort((a, b) => a.name.localeCompare(b.name))
  return (
    <>
      {folders.map((folder) => <FolderEntry key={folder.path} folder={folder} active={active} actions={actions} onMenu={onMenu} />)}
      {files.map((file) => <FileEntry key={file.path} file={file} active={active} actions={actions} onMenu={onMenu} />)}
    </>
  )
}

function Explorer({ names, folders, active, actions }) {
  const [expanded, setExpanded] = useState(true)
  const [treeGeneration, setTreeGeneration] = useState(0)
  const [menu, setMenu] = useState(null)
  const tree = makeTree(names, folders)
  const fileMenu = menu ? [
    { label: 'Open', action: () => actions.open(menu.path) },
    { label: 'Open to the Side', action: () => actions.openToSide(menu.path) },
    '-',
    { label: 'Open Changes', action: () => actions.diff(menu.path) },
    { label: 'Download', action: () => actions.download(menu.path) },
    '-',
    { label: 'Copy Path', action: () => actions.copyPath(menu.path) },
    '-',
    { label: 'Rename…', action: () => actions.rename(menu.path) },
    { label: 'Duplicate', action: () => actions.duplicate(menu.path) },
    '-',
    { label: 'Delete', action: () => actions.remove(menu.path) },
  ] : []

  return (
    <div className="workspace-tree" role="tree" aria-label="Workspace files">
      <div className="workspace-root">
        <button className="tree-root" role="treeitem" aria-expanded={expanded} onClick={() => setExpanded((open) => !open)}>
          <Icon name={expanded ? 'chevronDown' : 'chevronRight'} size={14} />
          <span>CodeDuo</span>
        </button>
        <div className="workspace-actions">
          <button aria-label="New file" title="New file" onClick={actions.newFile}><Icon name="plus" size={15} /></button>
          <button aria-label="New folder" title="New folder" onClick={actions.newFolder}><Icon name="folderPlus" size={15} /></button>
          <button aria-label="Open folder" title="Open folder" onClick={actions.openFolder}><Icon name="folder" size={15} /></button>
          <button aria-label="Collapse all" title="Collapse all" onClick={() => { setExpanded(false); setTreeGeneration((generation) => generation + 1) }}><Icon name="collapseAll" size={15} /></button>
        </div>
      </div>
      {expanded && <div className="workspace-children" role="group" key={treeGeneration}><TreeEntries node={tree} active={active} actions={actions} onMenu={(event, path) => { event.preventDefault(); setMenu({ x: event.clientX, y: event.clientY, path }) }} /></div>}
      {menu && <ContextMenu x={menu.x} y={menu.y} items={fileMenu} onClose={() => setMenu(null)} />}
    </div>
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
  const [changesExpanded, setChangesExpanded] = useState(false)
  const [historyExpanded, setHistoryExpanded] = useState(true)
  const history = [...commits].reverse()

  return (
    <div className="source-control">
      <section className="sc-changes">
        <h3 className="sc-section-title"><Icon name="chevronDown" size={14} /> Changes</h3>
        <form className="sc-commit-form" onSubmit={(event) => {
          event.preventDefault()
          if (!changed.length) return
          actions.commit(message.trim() || 'Update files')
          setMessage('')
        }}>
          <input
            aria-label="Commit message"
            placeholder="Message (Ctrl+Enter to commit)"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => {
              if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && changed.length) {
                event.preventDefault()
                event.currentTarget.form.requestSubmit()
              }
            }}
          />
          <button className="primary sc-commit-button" disabled={!changed.length}>
            <Icon name="check" size={15} /> Commit
          </button>
        </form>
        <button className="sc-group-toggle" aria-expanded={changesExpanded} onClick={() => setChangesExpanded((expanded) => !expanded)}>
          <Icon name={changesExpanded ? 'chevronDown' : 'chevronRight'} size={14} />
          <span>Changes</span>
          <span className="sc-count">{changed.length}</span>
        </button>
        {changesExpanded && (
          <div className="sc-changed-files">
            {!changed.length && <p className="muted">No changes.</p>}
            {changed.map((name) => (
              <button key={name} className="item" title={name} onClick={() => actions.diff(name)}>
                <FileIcon name={name} size={14} />
                <span className="sc-file-name">{name}</span>
                <b className="sc-modified">M</b>
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="sc-history">
        <div className="sc-history-heading">
          <button className="sc-section-title" aria-expanded={historyExpanded} onClick={() => setHistoryExpanded((expanded) => !expanded)}>
            <Icon name={historyExpanded ? 'chevronDown' : 'chevronRight'} size={14} />
            <span>History</span>
          </button>
          <span className="sc-branch"><Icon name="branch" size={13} /> main</span>
        </div>
        {historyExpanded && (
          <div className="sc-commit-list">
            {!history.length && <p className="muted sc-empty-history">No commits yet.</p>}
            {history.map((commit, index) => (
              <button
                key={commit.id}
                className={`sc-commit-entry${index === 0 ? ' sc-commit-current' : ''}`}
                title={`${commit.message} — ${commit.who} · ${commit.time}`}
                onClick={() => actions.restore(commit)}
              >
                <span className="sc-commit-graph" aria-hidden="true"><i /></span>
                <span className="sc-commit-message">{commit.message}</span>
                {index === 0 && <span className="sc-head-label">main</span>}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function Settings({ settings, set }) {
  const toggle = (key, label) => (
    <label className="check"><input type="checkbox" checked={settings[key]} onChange={(e) => set(key, e.target.checked)} /> {label}</label>
  )
  return (
    <>
      <label>Theme<select value={settings.theme} onChange={(e) => set('theme', e.target.value)}><option value="dark">Dark</option><option value="light">Light</option></select></label>
      <label>Font size<select value={settings.fontSize} onChange={(e) => set('fontSize', Number(e.target.value))}>{Array.from({ length: 14 }, (_, i) => i + 11).map((size) => <option key={size} value={size}>{size}px</option>)}</select></label>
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
    <aside className={`sidebar${view === 'branch' ? ' sidebar-source-control' : ''}`} style={p.style}>
      <div className="sidebar-heading">
        <h2>{TITLES[view]}</h2>
        <span className="sidebar-more" aria-hidden="true"><Icon name="more" size={16} /></span>
      </div>
      {view === 'files' && <Explorer names={p.names} folders={p.folders} active={p.active} actions={p.actions} />}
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
