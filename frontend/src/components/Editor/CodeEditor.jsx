import { useEffect, useRef } from 'react'
import { MonacoBinding } from 'y-monaco'
import monaco from '../../utils/editorConfig.js'

const options = (s) => ({
  theme: `tandem-${s.theme}`, fontSize: s.fontSize, tabSize: s.tabSize,
  minimap: { enabled: s.minimap }, wordWrap: s.wordWrap ? 'on' : 'off',
})

// Redraw remote cursors on the next tick, so Monaco is never re-entered mid-update
function deferred(awareness) {
  const wrapped = new Map()
  return {
    getStates: () => awareness.getStates(),
    getLocalState: () => awareness.getLocalState(),
    setLocalStateField: (k, v) => awareness.setLocalStateField(k, v),
    on: (event, fn) => {
      const later = () => setTimeout(() => wrapped.has(fn) && fn())
      wrapped.set(fn, later)
      awareness.on(event, later)
    },
    off: (event, fn) => {
      const later = wrapped.get(fn)
      if (!later) return
      awareness.off(event, later)
      wrapped.delete(fn)
    },
  }
}

/** `ytext` + `awareness` turn on live collaboration; the split view shares the same model. */
export default function Editor({ model, ytext, awareness, settings, onReady, onCursor, onRun }) {
  const host = useRef(null)
  const editor = useRef(null)
  const latest = useRef({})
  latest.current = { onCursor, onRun }

  useEffect(() => {
    const ed = monaco.editor.create(host.current, {
      model: null, automaticLayout: true, smoothScrolling: true, cursorBlinking: 'smooth',
      fontLigatures: true, padding: { top: 12 }, ...options(settings),
    })
    ed.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => latest.current.onRun?.())
    ed.onDidChangeCursorPosition((e) => latest.current.onCursor?.(e.position))
    editor.current = ed
    return () => ed.dispose()
  }, [])

  useEffect(() => { editor.current.updateOptions(options(settings)); model.updateOptions({ tabSize: settings.tabSize }) }, [settings, model])

  useEffect(() => {
    const ed = editor.current
    ed.setModel(model)
    onReady?.(ed)
    const binding = ytext && new MonacoBinding(ytext, model, new Set([ed]), deferred(awareness))
    return () => binding?.destroy()
  }, [model, ytext])

  return <div className="monaco-host" ref={host} />
}

export function DiffView({ original, modified, settings }) {
  const host = useRef(null)
  useEffect(() => {
    const diff = monaco.editor.createDiffEditor(host.current, { automaticLayout: true, readOnly: true, ...options(settings) })
    const models = { original: monaco.editor.createModel(original), modified: monaco.editor.createModel(modified) }
    diff.setModel(models)
    return () => { diff.dispose(); models.original.dispose(); models.modified.dispose() }
  }, [original, modified, settings])
  return <div className="monaco-host" ref={host} />
}
