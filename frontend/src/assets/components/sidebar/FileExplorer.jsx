import { useWorkspace } from '../../context/workspaceContext.js';
import Icon from '../ui/Icon.jsx';
import './sidebar.css';

export default function FileExplorer({ activeId, onOpen, showHeader = true }) {
  const { workspace } = useWorkspace();
  const { fileTree, files, cursorScripts, users } = workspace;
  const projectName = workspace.projects[0]?.name || 'WORKSPACE';
  return (
    <section className="explorer" aria-label="Explorer">
      {showHeader && <div className="side-head"><span>EXPLORER</span><span aria-hidden="true">···</span></div>}
      <div className="side-section"><Icon name="chevronDown" size={12} stroke={2.4} />{projectName.toUpperCase()}</div>
      <ul className="tree">
        {fileTree.map((n) => {
          const pad = { paddingLeft: 12 + n.depth * 14 };
          if (n.type === 'folder') {
            return (
              <li key={n.id}>
                <div className="tree__row is-folder" style={pad}>
                  <Icon name="chevronDown" size={12} stroke={2.4} />
                  <span className="tree__name">{n.name}</span>
                </div>
              </li>
            );
          }
          const openable = Boolean(files[n.id]);
          const active = n.id === activeId;
          const here = Object.keys(cursorScripts[n.id] || {});
          if (active) here.unshift('you');
          return (
            <li key={n.id}>
              <button
                type="button"
                className={`tree__row ${active ? 'is-active' : ''} ${openable ? '' : 'is-disabled'}`}
                style={{ ...pad, paddingLeft: 12 + n.depth * 14 + 19 }}
                onClick={() => openable && onOpen(n.id)}
                aria-current={active ? 'true' : undefined}
                title={openable ? undefined : 'This file is not available.'}
              >
                <span className="tree__chip" style={{ color: n.chipColor }}>{n.chip}</span>
                <span className="tree__name">{n.name}</span>
                <span className="presence">
                  {here.map((u) => <i key={u} style={{ '--c': users[u]?.color }} />)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
