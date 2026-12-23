import { useEffect, useRef, useState } from 'react'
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

/** Inline name input for new files/folders and renames, like the VS Code tree. */
function TreeInput({ initial = '', icon, error, onCommit, onCancel }) {
  const [value, setValue] = useState(initial)
  const input = useRef(null)
  const done = useRef(false)
  useEffect(() => { input.current?.focus(); input.current?.select() }, [])
  return (
    <div className="tree-draft">
      <div className={`tree-item tree-draft-row${error ? ' invalid' : ''}`}>
        {icon}
        <input
          ref={input}
          aria-label="Name"
          aria-invalid={!!error}
          value={value}
          onChange={(event) => { done.current = false; setValue(event.target.value) }}
          onKeyDown={(event) => {
            if (event.key === 'Enter') { event.preventDefault(); done.current = true; onCommit(value) }
            else if (event.key === 'Escape') { event.preventDefault(); done.current = true; onCancel() }
          }}
          onBlur={() => { if (!done.current) onCommit(value, true) }}
        />
      </div>
      {error && <p className="tree-draft-error" role="alert">{error}</p>}
    </div>
  )
}

function FileEntry({ file, active, actions, onMenu, draft, onDraftCommit, onDraftCancel }) {
  if (draft?.kind === 'rename' && !draft.folder && draft.target === file.path) {
    return (
      <TreeInput
        initial={file.name}
        icon={<FileIcon name={file.name} size={15} />}
        error={draft.error}
        onCommit={onDraftCommit}
        onCancel={onDraftCancel}
      />
    )
  }
  return (
    <div className={`tree-item ${active === file.path ? 'on' : ''}`} onContextMenu={(event) => onMenu(event, file.path, 'file')}>
      <button role="treeitem" aria-selected={active === file.path} className="tree-file" onClick={() => actions.open(file.path)}>
        <FileIcon name={file.name} size={15} />
        <span>{file.name}</span>
      </button>
      <button className="tree-delete" aria-label={`Delete ${file.name}`} title="Delete" onClick={() => actions.remove(file.path)}><Icon name="close" size={12} /></button>
    </div>
  )
}

function FolderEntry({ folder, active, actions, onMenu, draft, onDraftCommit, onDraftCancel }) {
  const [expanded, setExpanded] = useState(false)

  if (draft?.kind === 'rename' && draft.folder && draft.target === folder.path) {
    return (
      <TreeInput
        initial={folder.name}
        icon={<Icon name="folder" size={15} />}
        error={draft.error}
        onCommit={onDraftCommit}
        onCancel={onDraftCancel}
      />
    )
  }

  return (
    <div className="folder-node">
      <div className="tree-item folder-item" onContextMenu={(event) => onMenu(event, folder.path, 'folder')}>
        <button role="treeitem" aria-expanded={expanded} className="tree-file" onClick={() => setExpanded((open) => !open)}>
          <Icon name={expanded ? 'chevronDown' : 'chevronRight'} size={14} />
          <Icon name="folder" size={15} />
          <span>{folder.name}</span>
        </button>
        <button className="tree-action" aria-label={`New file in ${folder.name}`} title="New file" onClick={() => actions.newFileIn(folder.path)}><Icon name="plus" size={12} /></button>
        <button className="tree-delete" aria-label={`Delete folder ${folder.name}`} title="Delete folder" onClick={() => actions.removeFolder(folder.path)}><Icon name="close" size={12} /></button>
      </div>
      {(expanded || draft?.parent === folder.path) && (
        <div className="folder-children" role="group">
          {(draft?.kind === 'file' || draft?.kind === 'folder') && draft.parent === folder.path && (
            <TreeInput
              icon={draft.kind === 'folder' ? <Icon name="folder" size={15} /> : <Icon name="file" size={15} />}
              error={draft.error}
              onCommit={onDraftCommit}
              onCancel={onDraftCancel}
            />
          )}
          <TreeEntries node={folder} active={active} actions={actions} onMenu={onMenu} draft={draft} onDraftCommit={onDraftCommit} onDraftCancel={onDraftCancel} />
        </div>
      )}
    </div>
  )
}

function TreeEntries({ node, active, actions, onMenu, draft, onDraftCommit, onDraftCancel }) {
  const folders = [...node.folders.values()].sort((a, b) => a.name.localeCompare(b.name))
  const files = [...node.files].sort((a, b) => a.name.localeCompare(b.name))
  return (
    <>
      {folders.map((folder) => <FolderEntry key={folder.path} folder={folder} active={active} actions={actions} onMenu={onMenu} draft={draft} onDraftCommit={onDraftCommit} onDraftCancel={onDraftCancel} />)}
      {files.map((file) => <FileEntry key={file.path} file={file} active={active} actions={actions} onMenu={onMenu} draft={draft} onDraftCommit={onDraftCommit} onDraftCancel={onDraftCancel} />)}
    </>
  )
}

function Explorer({ names, folders, active, actions, draft, onDraftCommit, onDraftCancel }) {
  const [expanded, setExpanded] = useState(true)
  const [treeGeneration, setTreeGeneration] = useState(0)
  const [menu, setMenu] = useState(null)
  const tree = makeTree(names, folders)
  const menuItems = !menu ? [] : menu.type === 'folder' ? [
    { label: 'New File…', action: () => actions.newFileIn(menu.path) },
    { label: 'New Folder…', action: () => actions.newFolderIn(menu.path) },
    '-',
    { label: 'Rename…', action: () => actions.renameFolder(menu.path) },
    '-',
    { label: 'Delete', action: () => actions.removeFolder(menu.path) },
  ] : [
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
  ]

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
      {(expanded || draft) && (
        <div className="workspace-children" role="group" key={treeGeneration}>
          {(draft?.kind === 'file' || draft?.kind === 'folder') && !draft.parent && (
            <TreeInput
              icon={draft.kind === 'folder' ? <Icon name="folder" size={15} /> : <Icon name="file" size={15} />}
              error={draft.error}
              onCommit={onDraftCommit}
              onCancel={onDraftCancel}
            />
          )}
          <TreeEntries node={tree} active={active} actions={actions} onMenu={(event, path, type) => { event.preventDefault(); setMenu({ x: event.clientX, y: event.clientY, path, type }) }} draft={draft} onDraftCommit={onDraftCommit} onDraftCancel={onDraftCancel} />
        </div>
      )}
      {menu && <ContextMenu x={menu.x} y={menu.y} items={menuItems} onClose={() => setMenu(null)} />}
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

  // line-level diff stat between a commit and the one before it
  const lineStats = (files = {}, previous = {}) => {
    let added = 0
    let removed = 0
    new Set([...Object.keys(files), ...Object.keys(previous)]).forEach((name) => {
      const before = previous[name]
      const after = files[name]
      if (before === after) return
      const counts = new Map()
      ;(before ?? '').split('\n').forEach((line) => counts.set(line, (counts.get(line) ?? 0) + 1))
      ;(after ?? '').split('\n').forEach((line) => {
        const n = counts.get(line) ?? 0
        if (n > 0) counts.set(line, n - 1)
        else added++
      })
      counts.forEach((n) => { removed += n })
    })
    return { added, removed }
  }

  const sectionTitle = (label, expanded, onToggle, extra) => (
    <button className="sc-section-title" aria-expanded={expanded} onClick={onToggle}>
      <Icon name={expanded ? 'chevronDown' : 'chevronRight'} size={14} />
      <span>{label}</span>
      {extra}
    </button>
  )

  return (
    <div className="source-control">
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

      <section className="sc-changes">
        {sectionTitle('Changes', changesExpanded, () => setChangesExpanded((expanded) => !expanded), <span className="sc-count">{changed.length}</span>)}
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

      <section className={`sc-history${historyExpanded ? '' : ' collapsed'}`}>
        {sectionTitle('History', historyExpanded, () => setHistoryExpanded((expanded) => !expanded), <span className="sc-branch"><Icon name="branch" size={13} /> main</span>)}
        {historyExpanded && (
          <div className="sc-commit-list">
            {!history.length && <p className="muted sc-empty-history">No commits yet.</p>}
            {history.map((commit, index) => {
              const { added, removed } = lineStats(commit.files, history[index + 1]?.files)
              return (
                <button
                  key={commit.id}
                  className={`sc-commit-entry${index === 0 ? ' sc-commit-current' : ''}`}
                  title={`${commit.message} — ${commit.who} · ${commit.time}`}
                  onClick={() => actions.restore(commit)}
                >
                  <span className="sc-commit-graph" aria-hidden="true"><i /></span>
                  <span className="sc-commit-body">
                    <span className="sc-commit-top">
                      <span className="sc-commit-message">{commit.message}</span>
                      {index === 0 && <span className="sc-head-label">main</span>}
                    </span>
                    <span className="sc-commit-meta">
                      <span>{commit.who}</span>
                      <span>{commit.time}</span>
                      <span className="sc-diff-added">+{added}</span>
                      <span className="sc-diff-removed">−{removed}</span>
                    </span>
                  </span>
                </button>
              )
            })}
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
      {view === 'files' && <Explorer names={p.names} folders={p.folders} active={p.active} actions={p.actions} draft={p.draft} onDraftCommit={p.onDraftCommit} onDraftCancel={p.onDraftCancel} />}
      {view === 'search' && <Search contents={p.contents} actions={p.actions} />}
      {view === 'branch' && <SourceControl changed={p.changed} commits={p.commits} actions={p.actions} />}
      {view === 'run' && (
        <>
          <p className="muted">Runs the open JavaScript or TypeScript file in an isolated worker, or Python with the Pyodide runtime.</p>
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
