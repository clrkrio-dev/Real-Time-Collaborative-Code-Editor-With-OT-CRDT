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

export function Chat({ messages, reactions, userId, onSend, onReact, onOpenLocation, onClose, style }) {
  const [text, setText] = useState('')
  const end = useRef(null)
  const reactionOptions = ['👍', '❤️', '🎉']
  const reactionEntries = [...(reactions?.entries() ?? [])]
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [messages.length])

  return (
    <aside className="chat" style={style}>
      <h2><span>Team chat</span><button aria-label="Close chat" onClick={onClose}><Icon name="close" size={14} /></button></h2>
      <div className="messages">
        {!messages.length && <p className="muted">No messages yet. Say hello.</p>}
        {messages.map((m, i) => (
          <div key={m.id ?? i} className={`message${m.senderId === userId ? ' message-own' : ''}`}>
            <div className="message-heading">
              <b style={{ '--c': m.color }}>{m.who}</b><small>{m.time}</small>
            </div>
            <p className="message-bubble">{m.text}</p>
            {m.file && (
              <button className="message-location" onClick={() => onOpenLocation(m.file, m.line)} title={`Open ${m.file} at line ${m.line}`}>
                <FileIcon name={m.file} size={13} /> {m.file} · Ln {m.line}
              </button>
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
        ))}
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
