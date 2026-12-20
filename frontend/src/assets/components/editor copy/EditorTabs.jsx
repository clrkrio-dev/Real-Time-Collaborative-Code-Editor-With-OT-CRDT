import { FILE_TREE, CURSOR_SCRIPTS } from '../../data/files.js';
import { USERS } from '../../data/users.js';
import Icon from '../ui/Icon.jsx';
import './editor.css';

export default function EditorTabs({ tabs, activeId, onSelect, onClose }) {
  return (
    <div className="etabs" role="tablist" aria-label="Open files">
      {tabs.map((id) => {
        const node = FILE_TREE.find((n) => n.id === id);
        const active = id === activeId;
        const here = Object.keys(CURSOR_SCRIPTS[id] || {});
        if (active) here.unshift('you');
        return (
          <div key={id} className={`etab ${active ? 'is-active' : ''}`}>
            <button type="button" role="tab" aria-selected={active} className="etab__main" onClick={() => onSelect(id)}>
              <span className="etab__chip" style={{ color: node?.chipColor }}>{node?.chip}</span>
              {id}
              <span className="presence">
                {here.map((u) => <i key={u} style={{ '--c': USERS[u].color }} />)}
              </span>
            </button>
            {tabs.length > 1 && (
              <button type="button" className="etab__close" aria-label={`Close ${id}`} onClick={() => onClose(id)}>
                <Icon name="close" size={11} stroke={2} />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
