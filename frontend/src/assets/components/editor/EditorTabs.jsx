import { useWorkspace } from '../../context/workspaceContext.js';
import Icon from '../ui/Icon.jsx';
import './editor.css';

export default function EditorTabs({ tabs, activeId, onSelect, onClose }) {
  const { workspace } = useWorkspace();
  const { fileTree, cursorScripts, users } = workspace;
  return (
    <div className="etabs" role="tablist" aria-label="Open files">
      {tabs.map((id) => {
        const node = fileTree.find((n) => n.id === id);
        const active = id === activeId;
        const here = Object.keys(cursorScripts[id] || {});
        if (active) here.unshift('you');
        return (
          <div key={id} className={`etab ${active ? 'is-active' : ''}`}>
            <button type="button" role="tab" aria-selected={active} className="etab__main" onClick={() => onSelect(id)}>
              <span className="etab__chip" style={{ color: node?.chipColor }}>{node?.chip}</span>
              {id}
              <span className="presence">
                {here.map((u) => <i key={u} style={{ '--c': users[u]?.color }} />)}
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
