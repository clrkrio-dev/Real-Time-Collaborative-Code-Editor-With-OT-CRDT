import VersionList from '../history/VersionList.jsx';
import './sidebar.css';

/** Editor sidebar timeline for the open file. */
export default function VersionHistory({ fileId, versions, selectedId, onSelect }) {
  return (
    <section className="timeline" aria-label="Version history">
      <div className="side-section">
        TIMELINE<span className="side-section__aside">{fileId}</span>
      </div>
      <div className="timeline__body">
        {versions.length === 0 ? (
          <p className="timeline__empty">No saved versions for this file yet.</p>
        ) : (
          <VersionList versions={versions} selectedId={selectedId} onSelect={onSelect} />
        )}
      </div>
    </section>
  );
}
