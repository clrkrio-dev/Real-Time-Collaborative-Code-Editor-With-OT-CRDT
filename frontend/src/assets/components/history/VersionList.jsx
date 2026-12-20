import { useWorkspace } from '../../context/workspaceContext.js';
import './history.css';

/**
 * Timeline of saved versions. Used in the editor sidebar and on the History page.
 * `selectedId` null means "live".
 */
export default function VersionList({ versions, selectedId, onSelect, showLive = true, showFile = false }) {
  const { workspace } = useWorkspace();
  const { users } = workspace;
  return (
    <ul className="vlist">
      {showLive && (
        <li>
          <button
            type="button"
            className={`vitem ${selectedId == null ? 'is-active' : ''}`}
            aria-pressed={selectedId == null}
            onClick={() => onSelect(null)}
            style={{ '--c': '#34D399' }}
          >
            <span className="vitem__rail"><i className="vitem__dot" /><i className="vitem__line" /></span>
            <span className="vitem__main">
              <span className="vitem__msg">Live session</span>
              <span className="vitem__meta">Current workspace state</span>
            </span>
          </button>
        </li>
      )}
      {versions.map((v) => {
        const u = users[v.who];
        if (!u) return null;
        return (
          <li key={v.id}>
            <button
              type="button"
              className={`vitem ${selectedId === v.id ? 'is-active' : ''}`}
              aria-pressed={selectedId === v.id}
              onClick={() => onSelect(v.id)}
              style={{ '--c': u.color }}
            >
              <span className="vitem__rail"><i className="vitem__dot" /><i className="vitem__line" /></span>
              <span className="vitem__main">
                <span className="vitem__msg">{v.msg}</span>
                <span className="vitem__meta">{v.id} · {u.name} · {v.when}{showFile ? ` · ${v.file}` : ''}</span>
              </span>
              <span className="vitem__diff"><span className="add">+{v.add}</span><span className="del">−{v.del}</span></span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
