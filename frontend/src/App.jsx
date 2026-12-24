import { useEffect, useReducer, useRef, useState } from 'react'
import * as Y from 'yjs'
import monaco, { languageOf } from './utils/editorConfig.js'
import { createWorkspace, snapshot } from './services/collaboration.js'
import { runCode } from './utils/runner.js'
import ResizeHandle from './components/Common/ResizeHandle.jsx'
import Navbar from './components/Common/Navbar.jsx'
import ActivityBar from './components/Common/ActivityBar.jsx'
import Sidebar from './components/Common/Sidebar.jsx'
import Welcome from './pages/Welcome.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Logout from './pages/Logout.jsx'
import Editor, { DiffView } from './components/Editor/CodeEditor.jsx'
import PaneHeader from './components/Editor/PaneHeader.jsx'
import Icon, { FileIcon, Logo } from './components/Common/Icon.jsx'
import { Chat, Dialog, Palette, Terminal } from './components/Common/Panels.jsx'

const ws = createWorkspace()
const WELCOME = 'Welcome'
const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
const uriFor = (name) => monaco.Uri.parse(`file:///${name.split('/').map(encodeURIComponent).join('/')}`)
const normalizePath = (path) => String(path ?? '').trim().replace(/\\/g, '/').replace(/^\/+|\/+$/g, '')
const isValidPath = (path) => path.length > 0
  && path.split('/').every((part) => part
    && part !== '.'
    && part !== '..'
    && !/[<>:"|?*]/.test(part)
    && !Array.from(part).some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127))
const modelFor = (name) => {
  const uri = uriFor(name)
  return monaco.editor.getModel(uri) || monaco.editor.createModel(ws.files.get(name).toString(), languageOf(name), uri)
}
// dispose after React has swapped the editor to its next model, so the binding is not destroyed twice
const disposeModel = (name) => {
  const model = monaco.editor.getModel(uriFor(name))
  if (model) setTimeout(() => { if (!model.isDisposed()) model.dispose() }, 0)
}

// Restore this tab's previous editor UI after a refresh (per-tab, so a second
// collaboration tab does not overwrite it). Invalid/deleted files are dropped;
// a removed Welcome tab stays removed because an empty saved tab list is kept.
const UI_KEY = 'codeduo-ui-v1'
const loadUIState = () => {
  try { return JSON.parse(sessionStorage.getItem(UI_KEY)) || {} } catch { return {} }
}
const savedUI = loadUIState()
const savedObject = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value : {})
const savedFileList = (values, allowWelcome = false) => [...new Set((Array.isArray(values) ? values : [])
  .filter((name) => typeof name === 'string' && (ws.files.has(name) || (allowWelcome && name === WELCOME))))]
const initialTabs = Array.isArray(savedUI.tabs) ? savedFileList(savedUI.tabs, true) : [WELCOME]
const restoredTabs = initialTabs
const initialActive = restoredTabs.includes(savedUI.active) ? savedUI.active : restoredTabs.at(-1) ?? null
const initialSplitTabs = savedFileList(savedUI.splitTabs)
const initialSplitActive = initialSplitTabs.includes(savedUI.splitActive) ? savedUI.splitActive : initialSplitTabs.at(-1) ?? null
const savedCursor = (() => {
  const saved = savedObject(savedUI.cursor)
  if (saved.file !== initialActive) return { lineNumber: 1, column: 1 }
  return {
    lineNumber: Number.isFinite(saved.lineNumber) ? Math.max(1, Math.round(saved.lineNumber)) : 1,
    column: Number.isFinite(saved.column) ? Math.max(1, Math.round(saved.column)) : 1,
  }
})()
const initialView = ['files', 'search', 'branch', 'run', 'people', 'account', 'gear'].includes(savedUI.view) ? savedUI.view : 'files'

export default function App() {
  const [, refresh] = useReducer((n) => n + 1, 0)
  const [landingView, setLandingView] = useState(() => {
    if (window.location.pathname === '/login') return 'login'
    if (window.location.pathname === '/logout') return 'logout'
    if (window.location.pathname === '/editor') return 'editor'
    return 'home'
  })
  const [tabs, setTabs] = useState(restoredTabs)
  const [active, setActive] = useState(initialActive)
  const [view, setView] = useState(initialView)
  const [layout, setLayout] = useState(() => ({ sidebar: true, panel: false, chat: false, split: false, ...savedObject(savedUI.layout) }))
  const [splitTabs, setSplitTabs] = useState(initialSplitTabs)
  const [splitActive, setSplitActive] = useState(initialSplitActive)
  const [draft, setDraft] = useState(null)
  const [panelSizes, setPanelSizes] = useState(() => ({
    sidebar: window.innerWidth <= 720 ? 180 : 250,
    chat: 270,
    terminal: 190,
    split: 50,
    ...savedObject(savedUI.panelSizes),
  }))
  const [settings, setSettings] = useState(() => ({ theme: 'dark', fontSize: 14, tabSize: 2, minimap: true, wordWrap: false, ...savedObject(savedUI.settings) }))
  const [terminal, setTerminal] = useState(() => {
    const saved = Array.isArray(savedUI.terminal) ? savedUI.terminal.filter((line) => typeof line === 'string').slice(-300) : []
    return saved.length ? saved : ['CodeDuo terminal. Type "help" for commands.']
  })
  const [cursor, setCursor] = useState(savedCursor)
  const [palette, setPalette] = useState(false)
  const [dialog, setDialog] = useState(null)
  const [diff, setDiff] = useState(() => (ws.files.has(savedUI.diff) ? savedUI.diff : null))
  const [windowState, setWindowState] = useState(() => (['open', 'minimized', 'closed'].includes(savedUI.windowState) ? savedUI.windowState : 'open'))
  const editor = useRef(null)
  const pendingLine = useRef(savedCursor.lineNumber)
  const pendingColumn = useRef(savedCursor.column)
  const fileInput = useRef(null)
  const folderInput = useRef(null)
  const shortcut = useRef({})

  // re-render whenever anyone changes the shared document or their presence
  useEffect(() => {
    ws.doc.on('update', refresh)
    ws.awareness.on('change', refresh)
    refresh()
    return () => { ws.doc.off('update', refresh); ws.awareness.off('change', refresh) }
  }, [])

  const names = [...ws.files.keys()].sort()
  const folderPaths = [...ws.folders.keys()].sort()
  const contents = snapshot(ws.files)
  const file = ws.files.has(active) ? active : null
  const splitOpen = splitTabs.filter((name) => ws.files.has(name))
  const splitName = splitOpen.includes(splitActive) ? splitActive : splitOpen.at(-1) ?? null
  const changed = names.filter((n) => contents[n] !== ws.base.get(n))
  const me = ws.me
  const peers = [...ws.awareness.getStates()].filter(([, s]) => s.user).map(([id, s]) => ({ id, ...s.user, file: s.file, me: id === ws.doc.clientID }))
  const problems = file ? monaco.editor.getModelMarkers({ resource: modelFor(file).uri }).filter((m) => m.severity === monaco.MarkerSeverity.Error).length : 0

  useEffect(() => { ws.awareness.setLocalStateField('file', file) }, [file])
  useEffect(() => { const sub = monaco.editor.onDidChangeMarkers(refresh); return () => sub.dispose() }, [])
  useEffect(() => { document.documentElement.dataset.theme = settings.theme; monaco.editor.setTheme(`tandem-${settings.theme}`) }, [settings.theme])

  // save the current editor UI so a refresh returns to it instead of the hardcoded defaults
  useEffect(() => {
    try {
      sessionStorage.setItem(UI_KEY, JSON.stringify({
        tabs, active, view, layout, panelSizes, settings,
        terminal: terminal.slice(-100),
        cursor: { ...cursor, file },
        splitTabs, splitActive, diff, windowState,
      }))
    } catch { /* storage unavailable */ }
  }, [tabs, active, view, layout, panelSizes, settings, terminal, cursor, file, splitTabs, splitActive, diff, windowState])

  const open = (name, line) => {
    setTabs((t) => (t.includes(name) ? t : [...t, name]))
    setActive(name); setDiff(null); pendingLine.current = line ?? null; pendingColumn.current = 1
    if (line && name === active) goTo(line)
  }
  const goTo = (line, column = 1) => { editor.current?.setPosition({ lineNumber: line, column }); editor.current?.revealLineInCenter(line); editor.current?.focus() }
  const onReady = (ed) => { editor.current = ed; if (pendingLine.current) { goTo(pendingLine.current, pendingColumn.current); pendingLine.current = null; pendingColumn.current = 1 } }
  const close = (name) => {
    const rest = tabs.filter((t) => t !== name)
    setTabs(rest)
    if (active === name) setActive(rest.at(-1) ?? null)
  }
  const toggle = (key) => setLayout((l) => ({ ...l, [key]: !l[key] }))
  const toggleSplit = () => {
    if (!layout.split && !splitOpen.length && file) { setSplitTabs([file]); setSplitActive(file) }
    toggle('split')
  }
  const show = (id) => { setView(id); setLayout((l) => ({ ...l, sidebar: true })) }
  const set = (key, value) => setSettings((s) => ({ ...s, [key]: value }))
  const resize = (key, value) => setPanelSizes((sizes) => ({ ...sizes, [key]: value }))
  const print = (...lines) => setTerminal((t) => [...t, ...lines].slice(-300))

  const write = (name, text) => {
    const existing = ws.files.get(name)
    if (!existing) return ws.files.set(name, new Y.Text(text))
    ws.doc.transact(() => { existing.delete(0, existing.length); existing.insert(0, text) })
  }
  const newFile = (parent = '') => { show('files'); setDraft({ kind: 'file', parent }) }
  const newFolder = (parent = '') => { show('files'); setDraft({ kind: 'folder', parent }) }
  const remove = (name) => setDialog({
    title: `Delete ${name}?`,
    text: 'This removes it for everyone in the session.',
    onOk: () => {
      close(name)
      setSplitTabs((tabs) => tabs.filter((tab) => tab !== name))
      setSplitActive((current) => (current === name ? null : current))
      ws.doc.transact(() => { ws.files.delete(name); ws.base.delete(name) })
      disposeModel(name)
    },
  })
  const removeFolder = (path) => setDialog({
    title: `Delete folder "${path}"?`,
    text: 'This removes the folder and everything inside it for everyone in the session.',
    onOk: () => {
      const prefix = `${path}/`
      setSplitTabs((tabs) => tabs.filter((tab) => !tab.startsWith(prefix)))
      setSplitActive((current) => (current?.startsWith(prefix) ? null : current))
      ws.doc.transact(() => {
        names.filter((name) => name.startsWith(prefix)).forEach((name) => {
          close(name)
          ws.files.delete(name)
          ws.base.delete(name)
          disposeModel(name)
        })
        folderPaths.filter((folder) => folder === path || folder.startsWith(prefix)).forEach((folder) => ws.folders.delete(folder))
      })
    },
  })

  // open a file in the second split group (turning the split on when needed)
  const openToSide = (name) => {
    if (!ws.files.has(name)) return
    setSplitTabs((tabs) => (tabs.includes(name) ? tabs : [...tabs, name]))
    setSplitActive(name)
    setLayout((l) => ({ ...l, split: true }))
  }
  const closeSplit = (name) => {
    const rest = splitTabs.filter((tab) => tab !== name)
    setSplitTabs(rest)
    if (splitActive === name) setSplitActive(rest.at(-1) ?? null)
    if (!rest.length) setLayout((l) => ({ ...l, split: false }))
  }
  const swapPanes = () => {
    if (!file || !splitName) return
    const left = file
    open(splitName)
    setSplitTabs((tabs) => {
      const rest = tabs.filter((tab) => tab !== splitName)
      return rest.includes(left) ? rest : [...rest, left]
    })
    setSplitActive(left)
  }
  const rename = (name) => { show('files'); setDraft({ kind: 'rename', target: name }) }
  const renameFolder = (path) => { show('files'); setDraft({ kind: 'rename', target: path, folder: true }) }
  // commit the inline tree input; fromBlur cancels on invalid input instead of showing an error
  const submitDraft = (value, fromBlur = false) => {
    if (!draft) return
    const target = draft.target
    const fail = (message) => {
      if (fromBlur) setDraft(null)
      else setDraft((current) => ({ ...current, error: message }))
    }
    let path = normalizePath(value)
    if (!path) return fail('A name is required')
    if (draft.kind !== 'rename' && draft.parent) path = `${draft.parent}/${path}`
    // a bare name renames in place; a path with "/" moves the file
    if (draft.kind === 'rename' && target && !path.includes('/')) {
      const parent = target.split('/').slice(0, -1).join('/')
      path = parent ? `${parent}/${path}` : path
    }
    if (!isValidPath(path)) return fail('That is not a valid path')
    if (draft.kind === 'rename' && path === target) return setDraft(null)
    const clash = ws.files.has(path)
      || ws.folders.has(path)
      || [...ws.files.keys()].some((name) => name.startsWith(`${path}/`))
      || path.split('/').slice(0, -1).some((_, i, parts) => ws.files.has(parts.slice(0, i + 1).join('/')))
    if (clash) return fail(`${path} already exists`)

    if (draft.kind === 'file') {
      write(path, '')
      open(path)
      setDraft(null)
      return
    }
    if (draft.kind === 'folder') {
      ws.folders.set(path, true)
      setDraft(null)
      return
    }
    if (draft.kind === 'rename' && draft.folder) {
      if (path.startsWith(`${target}/`)) return fail('Cannot move a folder inside itself')
      const prefix = `${target}/`
      const remap = (name) => (name === target || name?.startsWith(prefix) ? path + name.slice(target.length) : name)
      ws.doc.transact(() => {
        ;[...ws.files.keys()].filter((name) => name.startsWith(prefix)).forEach((name) => {
          const next = remap(name)
          ws.files.set(next, new Y.Text(ws.files.get(name).toString()))
          ws.files.delete(name)
          if (ws.base.has(name)) { ws.base.set(next, ws.base.get(name)); ws.base.delete(name) }
          disposeModel(name)
        })
        ;[...ws.folders.keys()].filter((folder) => folder === target || folder.startsWith(prefix)).forEach((folder) => {
          ws.folders.set(remap(folder), true)
          ws.folders.delete(folder)
        })
      })
      setTabs((tabs) => tabs.map(remap))
      setActive((current) => remap(current))
      setSplitTabs((tabs) => tabs.map(remap))
      setSplitActive((current) => remap(current))
      setDiff((current) => (remap(current) !== current ? null : current))
      setDraft(null)
      return
    }
    const text = ws.files.get(target)?.toString() ?? ''
    ws.doc.transact(() => {
      ws.files.set(path, new Y.Text(text))
      ws.files.delete(target)
      if (ws.base.has(target)) { ws.base.set(path, ws.base.get(target)); ws.base.delete(target) }
    })
    disposeModel(target)
    setTabs((tabs) => tabs.map((tab) => (tab === target ? path : tab)))
    setActive((current) => (current === target ? path : current))
    setSplitTabs((tabs) => tabs.map((tab) => (tab === target ? path : tab)))
    setSplitActive((current) => (current === target ? path : current))
    setDiff((current) => (current === target ? null : current))
    setDraft(null)
  }
  const duplicate = (name) => {
    if (!ws.files.has(name)) return
    const parts = name.split('/')
    const base = parts.pop()
    const dot = base.lastIndexOf('.')
    const stem = dot > 0 ? base.slice(0, dot) : base
    const ext = dot > 0 ? base.slice(dot) : ''
    let path = [...parts, `${stem} copy${ext}`].join('/')
    for (let n = 2; ws.files.has(path) || ws.folders.has(path); n++) path = [...parts, `${stem} copy ${n}${ext}`].join('/')
    write(path, ws.files.get(name).toString())
    open(path)
  }
  const copyPath = async (name) => {
    try { await navigator.clipboard.writeText(name); print(`Copied path: ${name}`) }
    catch { print(name) }
  }
  const importFiles = async (event) => {
    const picked = [...event.target.files].filter((f) => f.size < 200_000).slice(0, 40)
    event.target.value = ''
    const imported = []
    for (const f of picked) {
      const path = normalizePath(f.webkitRelativePath || f.name)
      if (!isValidPath(path)) continue
      write(path, (await f.text()).replace(/\r\n/g, '\n'))
      imported.push(path)
    }
    if (imported[0]) open(imported[0])
  }
  const download = (name = file) => {
    if (!name || !ws.files.has(name)) return
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([ws.files.get(name).toString()])); a.download = name.split('/').at(-1); a.click()
    URL.revokeObjectURL(a.href)
  }
  const run = async (name = file) => {
    setLayout((l) => ({ ...l, panel: true }))
    if (!name || !ws.files.has(name)) return print('Open a code file first.')
    print(`$ run ${name}`)
    print(...(await runCode(modelFor(name), print)))
  }
  const command = (input) => {
    const [cmd, arg] = input.trim().split(/\s+/)
    if (!cmd) return
    if (cmd === 'clear') return setTerminal([])
    if (cmd === 'run') return run(arg || file)
    print(`$ ${input}`)
    if (cmd === 'help') print('ls, cat <file>, run [file], open <file>, clear')
    else if (cmd === 'ls') print(names.join('   '))
    else if ((cmd === 'cat' || cmd === 'open') && ws.files.has(arg)) cmd === 'cat' ? print(...contents[arg].split('\n')) : open(arg)
    else print(`Unknown command or file: ${input}`)
  }

  const commit = (message) => ws.doc.transact(() => {
    ws.commits.push([{ id: crypto.randomUUID?.() ?? String(Date.now()), message, who: me.name, time: now(), files: snapshot(ws.files) }])
    Object.entries(snapshot(ws.files)).forEach(([n, t]) => ws.base.set(n, t))
  })
  const restore = (c) => setDialog({ title: `Restore "${c.message}"?`, text: 'File contents go back to this version for everyone.', onOk: () => ws.doc.transact(() => Object.entries(c.files).forEach(([n, t]) => write(n, t))) })

  const invite = () => { if (!window.open(location.href, '_blank')) setDialog({ title: 'Invite', text: 'Copy this page address into a second tab of the same browser.', onOk: () => {} }) }
  const onWindow = (kind) => {
    if (kind === 'max') return document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {})
    setWindowState(kind === 'min' ? 'minimized' : 'closed')
  }
  const act = (id) => () => { editor.current?.focus(); editor.current?.trigger('menu', id, null) }

  const navigate = (view) => {
    const path = view === 'home' ? '/' : `/${view}`
    window.history.pushState({}, '', path)
    setLandingView(view)
  }

  useEffect(() => {
    const onPopState = () => {
      if (window.location.pathname === '/login') setLandingView('login')
      else if (window.location.pathname === '/logout') setLandingView('logout')
      else if (window.location.pathname === '/editor') setLandingView('editor')
      else setLandingView('home')
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const actions = {
    newFile: () => newFile(), newFolder: () => newFolder(), newFileIn: newFile, newFolderIn: newFolder,
    open, remove, removeFolder, run: () => run(), commit, restore, set, invite,
    openToSide, rename, renameFolder, duplicate, copyPath, download,
    openFile: () => fileInput.current.click(), openFolder: () => folderInput.current.click(),
    palette: () => setPalette(true), diff: (name) => setDiff(name),
  }
  const menus = {
    File: [['New file', newFile], ['Open file', actions.openFile], ['Open folder', actions.openFolder], ['Download file', download], ['Close tab', () => active && close(active)]],
    Edit: [['Undo', act('undo'), 'Ctrl+Z'], ['Redo', act('redo'), 'Ctrl+Y'], ['Find', act('actions.find'), 'Ctrl+F'], ['Replace', act('editor.action.startFindReplaceAction'), 'Ctrl+H'], ['Format document', act('editor.action.formatDocument')]],
    Selection: [['Select all', () => { editor.current?.focus(); editor.current?.setSelection(editor.current.getModel().getFullModelRange()) }], ['Copy line down', act('editor.action.copyLinesDownAction')], ['Toggle comment', act('editor.action.commentLine'), 'Ctrl+/']],
    View: [['Command palette', actions.palette, 'F2'], ['Toggle side bar', () => toggle('sidebar')], ['Toggle panel', () => toggle('panel')], ['Toggle chat', () => toggle('chat')], ['Split editor', toggleSplit], ['Light or dark theme', () => set('theme', settings.theme === 'dark' ? 'light' : 'dark')]],
    Go: [['Go to file', actions.palette], ['Go to line', act('editor.action.gotoLine'), 'Ctrl+G'], ['Welcome page', () => open(WELCOME)]],
    Run: [['Run file', () => run(), 'Ctrl+Enter']],
    Terminal: [['Open terminal', () => setLayout((l) => ({ ...l, panel: true }))], ['Clear terminal', () => setTerminal([])]],
    Help: [['About CodeDuo', () => setDialog({ title: 'CodeDuo', text: 'A collaborative editor built with React, Monaco and Yjs.', onOk: () => {} })]],
  }

  shortcut.current = { run, toggle }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'F2' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); setPalette(true) }
      else if ((e.ctrlKey || e.metaKey) && e.altKey && e.key.toLowerCase() === 'i') { e.preventDefault(); shortcut.current.toggle('chat') }
      else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const tag = e.target?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return
        e.preventDefault()
        shortcut.current.run()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [])

  if (landingView === 'home') {
    return <Home onLogin={() => navigate('login')} onStart={() => navigate('login')} />
  }

  if (landingView === 'login') {
    return <Login onBack={() => navigate('home')} onEnter={() => navigate('editor')} />
  }

  if (landingView === 'logout') {
    return <Logout onLogin={() => navigate('login')} onHome={() => navigate('home')} />
  }

  if (windowState !== 'open') {
    return <div className="reopen"><button className="primary" onClick={() => setWindowState('open')}><Logo /> {windowState === 'closed' ? 'Reopen CodeDuo' : 'Restore CodeDuo'}</button></div>
  }

  const commands = [
    ...names.map((n) => [`Open ${n}`, () => open(n)]),
    ...Object.entries(menus).flatMap(([menu, items]) => items.filter(([n]) => n !== 'Command palette' && n !== 'Go to file').map(([n, fn]) => [`${menu}: ${n}`, fn])),
  ]
  // colour and name tag for every remote cursor
  const cursorCss = peers.filter((p) => !p.me && /^#[0-9a-f]{6}$/i.test(p.color)).map((p) => {
    const label = String(p.name).replace(/[^\w ]/g, '')
    return `.yRemoteSelection-${p.id}{background:${p.color}44}.yRemoteSelectionHead-${p.id}{border-left:2px solid ${p.color}}.yRemoteSelectionHead-${p.id}::after{content:"${label}";background:${p.color}}`
  }).join('')
  // in split mode each pane carries its own tab strip, so the global one is hidden
  const splitting = layout.split && !!file && !diff

  return (
    <div className="app">
      <style>{cursorCss}</style>
      <input ref={fileInput} type="file" multiple hidden onChange={importFiles} />
      <input ref={folderInput} type="file" webkitdirectory="" hidden onChange={importFiles} />
      <Navbar menus={menus} layout={layout} onToggle={toggle} onWindow={onWindow} />
      <div className="body">
        <ActivityBar view={view} visible={layout.sidebar} changes={changed.length} onSelect={(id) => (view === id && layout.sidebar ? toggle('sidebar') : show(id))} onLogout={() => navigate('logout')} />
        {layout.sidebar && (
          <>
            <Sidebar style={{ width: panelSizes.sidebar }} view={view} names={names} folders={folderPaths} contents={contents} active={file} changed={changed} commits={ws.commits.toArray()} peers={peers} account={me} settings={settings} actions={actions} draft={draft} onDraftCommit={submitDraft} onDraftCancel={() => setDraft(null)} />
            <ResizeHandle label="Resize sidebar" axis="x" value={panelSizes.sidebar} min={180} max={480} onResize={(value) => resize('sidebar', value)} />
          </>
        )}
        <main>
          {!splitting && (
            <div className="tabs">
              {tabs.map((t) => (
                <div key={t} className={`tab ${t === active ? 'on' : ''}`}>
                  <button onClick={() => open(t)}>{t === WELCOME ? <Logo size={14} /> : <FileIcon name={t} size={15} />} {t}{changed.includes(t) && ' •'}</button>
                  <button aria-label={`Close ${t}`} onClick={() => close(t)}><Icon name="close" size={12} /></button>
                </div>
              ))}
              <span className="grow" />
              {file && <button aria-label="Run file" title="Run file" onClick={() => run()}><Icon name="run" size={15} /></button>}
              {file && <button aria-label="Split editor" title="Split editor" aria-pressed={layout.split} onClick={toggleSplit}><Icon name="split" size={15} /></button>}
            </div>
          )}
          <div className="editors">
            {diff && ws.files.has(diff) ? (
              <div className="diff">
                <p>{diff}: last commit and current <button onClick={() => setDiff(null)}>Close diff</button></p>
                <DiffView original={ws.base.get(diff) ?? ''} modified={contents[diff]} settings={settings} />
              </div>
            ) : file ? (
              layout.split ? (
                <>
                  <div className="split-pane" style={{ flexBasis: `${panelSizes.split}%` }}>
                    <PaneHeader
                      tabs={tabs.filter((t) => t !== WELCOME && ws.files.has(t))}
                      active={file}
                      files={names}
                      changed={changed}
                      onSelect={open}
                      onClose={close}
                      onAdd={open}
                    >
                      <button aria-label="Run file" title="Run file" onClick={() => run(file)}><Icon name="run" size={15} /></button>
                    </PaneHeader>
                    <Editor key="main" model={modelFor(file)} ytext={ws.files.get(file)} awareness={ws.awareness} settings={settings} onReady={onReady} onCursor={setCursor} onRun={() => run(file)} />
                  </div>
                  <ResizeHandle label="Resize editor split" axis="x" percentage value={panelSizes.split} min={25} max={75} onResize={(value) => resize('split', value)} />
                  <div className="split-pane split-pane-secondary">
                    <PaneHeader
                      tabs={splitOpen}
                      active={splitName}
                      files={names}
                      changed={changed}
                      onSelect={setSplitActive}
                      onClose={closeSplit}
                      onAdd={openToSide}
                    >
                      <button aria-label="Swap editors" title="Swap editors" disabled={!splitName || !file} onClick={swapPanes}><Icon name="swap" size={13} /></button>
                    </PaneHeader>
                    {splitName
                      ? <Editor key="split" model={modelFor(splitName)} ytext={splitName === file ? undefined : ws.files.get(splitName)} awareness={ws.awareness} settings={settings} onRun={() => run(splitName)} />
                      : <p className="muted split-empty">Open a file in this pane.</p>}
                  </div>
                </>
              ) : (
                <Editor key="main" model={modelFor(file)} ytext={ws.files.get(file)} awareness={ws.awareness} settings={settings} onReady={onReady} onCursor={setCursor} onRun={() => run(file)} />
              )
            ) : active === WELCOME ? (
              <Welcome names={names} actions={actions} />
            ) : (
              <div className="empty">
                <div className="empty-watermark"><Logo size={220} /></div>
                <ul className="empty-actions" aria-label="Editor shortcuts">
                  <li><Icon name="chat" size={15} /><span>Open Chat</span><kbd><b>Ctrl</b>+<b>Alt</b>+<b>I</b></kbd></li>
                  <li><Icon name="more" size={15} /><span>Show All Commands</span><kbd><b>F2</b></kbd></li>
                  <li><Icon name="run" size={15} /><span>Run File</span><kbd><b>Ctrl</b>+<b>Enter</b></kbd></li>
                </ul>
              </div>
            )}
          </div>
          {layout.panel && (
            <>
              <ResizeHandle label="Resize terminal" axis="y" reverse value={panelSizes.terminal} min={120} max={500} onResize={(value) => resize('terminal', value)} />
              <Terminal style={{ height: panelSizes.terminal }} lines={terminal} onCommand={command} onClose={() => toggle('panel')} />
            </>
          )}
        </main>
        {layout.chat && (
          <>
            <ResizeHandle label="Resize chat" axis="x" reverse value={panelSizes.chat} min={200} max={500} onResize={(value) => resize('chat', value)} className="chat-resize" />
            <Chat
              style={{ width: panelSizes.chat }}
              messages={ws.chat.toArray()}
              reactions={ws.chatReactions}
              userId={ws.doc.clientID}
              onSend={(text) => ws.chat.push([{
                id: `${ws.doc.clientID}-${Date.now()}-${ws.chat.length}`,
                senderId: ws.doc.clientID,
                who: me.name,
                color: me.color,
                time: now(),
                createdAt: Date.now(),
                text,
                ...(file ? { file, line: cursor.lineNumber } : {}),
              }])}
              onEdit={(id, text) => {
                const index = ws.chat.toArray().findIndex((m) => m.id === id)
                const message = ws.chat.get(index)
                if (!message || message.senderId !== ws.doc.clientID || !message.createdAt || Date.now() - message.createdAt > 15 * 60 * 1000) return
                ws.doc.transact(() => {
                  ws.chat.delete(index, 1)
                  ws.chat.insert(index, [{ ...message, text, edited: true }])
                })
              }}
              onDelete={(id) => {
                const index = ws.chat.toArray().findIndex((m) => m.id === id)
                const message = ws.chat.get(index)
                if (!message || message.senderId !== ws.doc.clientID) return
                ws.chat.delete(index, 1)
              }}
              onReact={(messageId, emoji) => ws.doc.transact(() => {
                const key = `${messageId}:${emoji}:${ws.doc.clientID}`
                ws.chatReactions.set(key, !ws.chatReactions.get(key))
              })}
              onOpenLocation={(name, line) => { if (ws.files.has(name)) open(name, line) }}
              onClose={() => toggle('chat')}
            />
          </>
        )}
      </div>
      <footer className="status">
        <button onClick={() => show('branch')}><Icon name="branch" size={13} /> main{changed.length > 0 && '*'}</button>
        <button onClick={() => toggle('panel')}>{problems} error(s)</button>
        <button onClick={() => show('people')}>{peers.length} online</button>
        <span className="grow" />
        {file && <><button onClick={act('editor.action.gotoLine')}>Ln {cursor.lineNumber}, Col {cursor.column}</button><button onClick={() => show('gear')}>Spaces: {settings.tabSize}</button><span>{languageOf(file)}</span></>}
        <button onClick={() => toggle('chat')}><Icon name="chat" size={13} /> Chat</button>
      </footer>
      {palette && <Palette commands={commands} onClose={() => setPalette(false)} />}
      {dialog && <Dialog dialog={dialog} onClose={() => setDialog(null)} />}
    </div>
  )
}
