import Icon, { FileIcon } from '../Common/Icon.jsx'

const basename = (name) => name.split('/').at(-1)

/** Tab strip + breadcrumbs for one editor group. */
export default function PaneHeader({ tabs, active, files, changed = [], onSelect, onClose, onAdd, children }) {
  return (
    <>
      <div className="pane-tabs">
        <div className="pane-tabs-list">
          {tabs.map((name) => (
            <div key={name} className={`pane-tab${name === active ? ' on' : ''}`}>
              <button className="pane-tab-name" title={name} onClick={() => onSelect(name)}>
                <FileIcon name={name} size={14} />
                <span>{basename(name)}{changed.includes(name) && ' •'}</span>
              </button>
              <button className="pane-tab-close" aria-label={`Close ${name}`} title="Close" onClick={() => onClose(name)}><Icon name="close" size={12} /></button>
            </div>
          ))}
          {onAdd && (
            <label className="pane-add" title="Open file in this pane">
              <Icon name="plus" size={13} />
              <select aria-label="Open file in this pane" value="" onChange={(event) => { if (event.target.value) onAdd(event.target.value) }}>
                <option value="">Open file…</option>
                {files.map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
            </label>
          )}
        </div>
        <span className="grow" />
        <div className="pane-tabs-actions">{children}</div>
      </div>
      {active && (
        <div className="pane-breadcrumbs">
          {active.split('/').map((part, i, all) => (
            <span key={i} className={i === all.length - 1 ? 'current' : ''}>
              {i > 0 && <i>›</i>}
              {i === all.length - 1 && <FileIcon name={active} size={12} />}
              {part}
            </span>
          ))}
        </div>
      )}
    </>
  )
}
