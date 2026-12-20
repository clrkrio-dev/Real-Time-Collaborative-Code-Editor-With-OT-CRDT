import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import Button from '../ui/Button.jsx';
import Avatar, { AvatarStack } from '../ui/Avatar.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useWorkspace } from '../../context/workspaceContext.js';
import './layout.css';

const MENU = ['File', 'Edit', 'Selection', 'View', 'Run', 'Help'];

export default function TitleBar({ onLogout }) {
  const { user } = useAuth();
  const { workspace } = useWorkspace();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const me = {
    name: user.name,
    initials: user.name.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase(),
    color: '#34D399',
  };

  return (
    <header className="titlebar">
      <span className="titlebar__logo" aria-hidden="true"><Icon name="code" size={12} stroke={2.6} /></span>
      <nav className="titlebar__menu" aria-label="Application menu">
        {MENU.map((m) => <button key={m} type="button">{m}</button>)}
      </nav>
      <div className="titlebar__search">
        <div className="titlebar__pill">
          <Icon name="search" size={13} />
          <span>{workspace.projects[0]?.name || 'Workspace'} <span aria-hidden="true">—</span> {workspace.fileTree.find((item) => item.type === 'file')?.name || 'No file selected'}</span>
        </div>
      </div>

      <div className="titlebar__right">
        <AvatarStack users={workspace.userList} />
        {workspace.projects[0]?.live && <span className="live-pill"><i />Live</span>}
        <Button size="sm">Share</Button>

        <div className="usermenu" ref={ref}>
          <button type="button" className="usermenu__btn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <Avatar user={me} size={24} />
            <span className="usermenu__name">{user.name}</span>
            <Icon name="chevronDown" size={12} />
          </button>
          {open && (
            <div className="usermenu__drop" role="menu">
              <div className="usermenu__who"><strong>{user.name}</strong><span>{user.email}</span></div>
              <Link to="/app/settings" role="menuitem" className="usermenu__item" onClick={() => setOpen(false)}>
                <Icon name="settings" size={15} />Settings
              </Link>
              <button type="button" role="menuitem" className="usermenu__item usermenu__item--danger" onClick={() => { setOpen(false); onLogout(); }}>
                <Icon name="logout" size={15} />Log out
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="winctl">
        <button type="button" aria-label="Minimize"><Icon name="minus" size={12} stroke={1.6} /></button>
        <button type="button" aria-label="Maximize"><Icon name="square" size={12} stroke={1.6} /></button>
        <button type="button" className="winctl__close" aria-label="Close window"><Icon name="close" size={12} stroke={1.6} /></button>
      </div>
    </header>
  );
}
