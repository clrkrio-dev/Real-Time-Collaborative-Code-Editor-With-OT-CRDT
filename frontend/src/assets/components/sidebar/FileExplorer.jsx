import { FILE_TREE, FILE_CONTENTS, CURSOR_SCRIPTS } from '../../data/files.js';
import { USERS } from '../../data/users.js';
import Icon from '../ui/Icon.jsx';
import './sidebar.css';

export default function FileExplorer({ activeId, onOpen }) {
  return (
    <section className="explorer" aria-label="Explorer">
      <div className="side-head"><span>EXPLORER</span><span aria-hidden="true">···</span></div>
      <div className="side-section"><Icon name="chevronDown" size={12} stroke={2.4} />PAYMENTS-API</div>
      <ul className="tree">
        {FILE_TREE.map((n) => {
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
          const openable = Boolean(FILE_CONTENTS[n.id]);
          const active = n.id === activeId;
          const here = Object.keys(CURSOR_SCRIPTS[n.id] || {});
          if (active) here.unshift('you');
          return (
            <li key={n.id}>
              <button
                type="button"
                className={`tree__row ${active ? 'is-active' : ''} ${openable ? '' : 'is-disabled'}`}
                style={{ ...pad, paddingLeft: 12 + n.depth * 14 + 19 }}
                onClick={() => openable && onOpen(n.id)}
                aria-current={active ? 'true' : undefined}
                title={openable ? undefined : 'No preview in this demo'}
              >
                <span className="tree__chip" style={{ color: n.chipColor }}>{n.chip}</span>
                <span className="tree__name">{n.name}</span>
                <span className="presence">
                  {here.map((u) => <i key={u} style={{ '--c': USERS[u].color }} />)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
