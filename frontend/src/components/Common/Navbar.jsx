import { useState } from 'react'
import Icon, { Logo } from './Icon.jsx'

export default function Navbar({ menus, onSearch, layout, onToggle, onWindow, onLogout }) {
  const [open, setOpen] = useState(null)
  return (
    <header className="titlebar" onKeyDown={(e) => e.key === 'Escape' && setOpen(null)}>
      <Logo />
      <nav className="menubar">
        {Object.entries(menus).map(([label, items]) => (
          <div key={label} className="menu">
            <button aria-expanded={open === label} onClick={() => setOpen(open === label ? null : label)} onMouseEnter={() => open && setOpen(label)}>{label}</button>
            {open === label && (
              <ul className="dropdown">
                {items.map(([name, action, key]) => (
                  <li key={name}><button onClick={() => { setOpen(null); action() }}><span>{name}</span><kbd>{key}</kbd></button></li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </nav>
      {open && <div className="scrim" onClick={() => setOpen(null)} />}
      <button className="command" onClick={onSearch}><Icon name="search" size={14} /> Search files and commands</button>
      <div className="window-tools">
        <button className="logout-button" onClick={onLogout} title="Log out" aria-label="Log out">
          <Icon name="logout" size={16} />
        </button>
        {[['left', 'sidebar', 'Toggle side bar'], ['bottom', 'panel', 'Toggle panel'], ['right', 'chat', 'Toggle chat']].map(([icon, key, label]) => (
          <button key={key} aria-label={label} title={label} aria-pressed={layout[key]} onClick={() => onToggle(key)}><Icon name={icon} size={16} /></button>
        ))}
        {[['min', 'Minimize'], ['max', 'Full screen'], ['close', 'Close']].map(([icon, label]) => (
          <button key={icon} className={`win ${icon}`} aria-label={label} title={label} onClick={() => onWindow(icon)}><Icon name={icon} size={14} /></button>
        ))}
      </div>
    </header>
  )
}
