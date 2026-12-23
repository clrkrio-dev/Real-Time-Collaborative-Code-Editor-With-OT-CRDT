import { useEffect, useRef, useState } from 'react'
import Icon, { FileIcon } from './Icon.jsx'

export function Terminal({ lines, onCommand, onClose, style }) {
  const [value, setValue] = useState('')
  const end = useRef(null)
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [lines])
  return (
    <section className="terminal" aria-label="Terminal" style={style}>
      <header><b>Terminal</b><button onClick={() => onCommand('clear')}>Clear</button><button aria-label="Close panel" onClick={onClose}><Icon name="close" size={14} /></button></header>
      <div className="output">
        {lines.map((l, i) => <div key={i}>{l}</div>)}
        <form onSubmit={(e) => { e.preventDefault(); onCommand(value); setValue('') }}>
          <span>$</span><input aria-label="Terminal command" placeholder="type help" value={value} onChange={(e) => setValue(e.target.value)} />
        </form>
        <div ref={end} />
      </div>
    </section>
  )
}

export function Chat({ messages, reactions, userId, onSend, onEdit, onDelete, onReact, onOpenLocation, onClose, style }) {
  const [text, setText] = useState('')
  const [editing, setEditing] = useState(null)
  const [now, setNow] = useState(() => Date.now())
  const end = useRef(null)
  const reactionOptions = ['👍', '❤️', '🎉']
  const reactionEntries = [...(reactions?.entries() ?? [])]
  const editWindow = 15 * 60 * 1000
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [messages.length])
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(timer)
  }, [])

  const saveEdit = (event) => {
    event.preventDefault()
    const value = editing.text.trim()
    if (value) onEdit(editing.id, value)
    setEditing(null)
  }

  return (
    <aside className="chat" style={style}>
      <h2><span>Team chat</span><button aria-label="Close chat" onClick={onClose}><Icon name="close" size={14} /></button></h2>
      <div className="messages">
        {!messages.length && <p className="muted">No messages yet. Say hello.</p>}
        {messages.map((m, i) => {
          const own = m.senderId === userId
          const canEdit = own && m.id && m.createdAt && now - m.createdAt < editWindow
          const canDelete = own && m.id
          const isEditing = editing?.id === m.id
          return (
            <div key={m.id ?? i} className={`message${own ? ' message-own' : ''}`}>
              <div className="message-heading">
                <b style={{ '--c': m.color }}>{m.who}</b><small>{m.time}</small>
              </div>
              {isEditing ? (
                <form className="message-edit" onSubmit={saveEdit}>
                  <input
                    autoFocus
                    aria-label="Edit message"
                    value={editing.text}
                    onChange={(e) => setEditing({ ...editing, text: e.target.value })}
                    onKeyDown={(e) => e.key === 'Escape' && setEditing(null)}
                  />
                  <button className="primary" aria-label="Save message">Save</button>
                  <button type="button" onClick={() => setEditing(null)}>Cancel</button>
                </form>
              ) : (
                <p className="message-bubble">{m.text}{m.edited && <small className="edited-tag"> (edited)</small>}</p>
              )}
              {m.file && (
                <button className="message-location" onClick={() => onOpenLocation(m.file, m.line)} title={`Open ${m.file} at line ${m.line}`}>
                  <FileIcon name={m.file} size={13} /> {m.file} · Ln {m.line}
                </button>
              )}
              {(canEdit || canDelete) && !isEditing && (
                <div className="message-actions">
                  {canEdit && <button onClick={() => setEditing({ id: m.id, text: m.text })}>Edit</button>}
                  {canDelete && <button onClick={() => onDelete(m.id)}>Delete</button>}
                </div>
              )}
              <div className="message-reactions" aria-label="Message reactions">
                {reactionOptions.map((emoji) => {
                  const messageId = m.id ?? `legacy-${i}`
                  const prefix = `${messageId}:${emoji}:`
                  const count = reactionEntries.filter(([key, active]) => key.startsWith(prefix) && active).length
                  const pressed = reactions?.get(`${prefix}${userId}`) === true
                  return (
                    <button
                      key={emoji}
                      className={pressed ? 'reaction-on' : ''}
                      aria-label={`${pressed ? 'Remove' : 'Add'} ${emoji} reaction${count ? `, ${count} total` : ''}`}
                      aria-pressed={pressed}
                      onClick={() => onReact(messageId, emoji)}
                    >
                      {emoji}{count > 0 && <span>{count}</span>}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
        <div ref={end} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); if (text.trim()) onSend(text.trim()); setText('') }}>
        <input aria-label="Message" placeholder="Message the team" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="primary" aria-label="Send message">Send</button>
      </form>
    </aside>
  )
}

export function Palette({ commands, onClose }) {
  const [query, setQuery] = useState('')
  const hits = commands.filter(([name]) => name.toLowerCase().includes(query.toLowerCase()))
  const pick = (hit) => { if (hit) { onClose(); hit[1]() } }
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className="palette" role="dialog" aria-label="Command palette">
        <form onSubmit={(e) => { e.preventDefault(); pick(hits[0]) }}>
          <input autoFocus aria-label="Command" placeholder="Type a command or file name" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && onClose()} />
        </form>
        {hits.slice(0, 10).map((h) => <button key={h[0]} onClick={() => pick(h)}>{h[0]}</button>)}
      </div>
    </>
  )
}

export function Dialog({ dialog, onClose }) {
  const [value, setValue] = useState(dialog.value ?? '')
  return (
    <>
      <div className="scrim dim" onClick={onClose} />
      <form className="dialog" role="dialog" aria-label={dialog.title} onKeyDown={(e) => e.key === 'Escape' && onClose()}
        onSubmit={(e) => { e.preventDefault(); onClose(); dialog.onOk(value.trim()) }}>
        <h2>{dialog.title}</h2>
        {dialog.input && <input autoFocus aria-label={dialog.title} value={value} onChange={(e) => setValue(e.target.value)} />}
        {dialog.text && <p className="muted">{dialog.text}</p>}
        <div><button type="button" onClick={onClose}>Cancel</button><button className="primary" autoFocus={!dialog.input}>OK</button></div>
      </form>
    </>
  )
}

export function ContextMenu({ x, y, items, onClose }) {
  useEffect(() => {
    const closeOnPointer = (event) => { if (!event.target.closest?.('.context-menu')) onClose() }
    const closeOnKey = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('pointerdown', closeOnPointer, true)
    window.addEventListener('keydown', closeOnKey)
    window.addEventListener('blur', onClose)
    window.addEventListener('resize', onClose)
    window.addEventListener('scroll', onClose, true)
    return () => {
      window.removeEventListener('pointerdown', closeOnPointer, true)
      window.removeEventListener('keydown', closeOnKey)
      window.removeEventListener('blur', onClose)
      window.removeEventListener('resize', onClose)
      window.removeEventListener('scroll', onClose, true)
    }
  }, [onClose])

  const width = 224
  const height = items.reduce((total, item) => total + (item === '-' ? 9 : 27), 8)
  return (
    <div className="context-menu" role="menu" style={{ left: Math.min(x, window.innerWidth - width - 8), top: Math.min(y, window.innerHeight - height - 8) }}>
      {items.map((item, i) => item === '-'
        ? <hr key={i} />
        : (
          <button key={i} role="menuitem" disabled={item.disabled} onClick={() => { onClose(); item.action() }}>
            <span>{item.label}</span>{item.shortcut && <kbd>{item.shortcut}</kbd>}
          </button>
        ))}
    </div>
  )
}
