import Icon, { FileIcon } from '../Common/Icon.jsx'

/** Tab strip + breadcrumbs for one split pane. The tab name hides a file picker. */
export default function PaneHeader({ file, files, changed, onPick, onClose, closeLabel, children }) {
  const basename = file ? file.split('/').at(-1) : 'Choose a file'
  return (
    <>
      <div className="pane-tabs">
        <div className="pane-tab">
          {file && <FileIcon name={file} size={14} />}
          <span className="pane-tab-name">
            {basename}{changed && ' •'}
            <select aria-label={file ? `Switch file (currently ${file})` : 'Choose a file'} value={file ?? ''} onChange={(e) => onPick(e.target.value)}>
              {!file && <option value="">Choose a file</option>}
              {files.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </span>
          <button aria-label={closeLabel} title={closeLabel} onClick={onClose}><Icon name="close" size={12} /></button>
        </div>
        <span className="grow" />
        {children}
      </div>
      {file && (
        <div className="pane-breadcrumbs">
          {file.split('/').map((part, i, all) => (
            <span key={i} className={i === all.length - 1 ? 'current' : ''}>
              {i > 0 && <i>›</i>}
              {i === all.length - 1 && <FileIcon name={file} size={12} />}
              {part}
            </span>
          ))}
        </div>
      )}
    </>
  )
}
