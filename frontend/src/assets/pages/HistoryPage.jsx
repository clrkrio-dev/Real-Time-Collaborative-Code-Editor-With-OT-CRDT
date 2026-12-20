import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VersionList from '../components/history/VersionList.jsx';
import Button from '../components/ui/Button.jsx';
import Avatar from '../components/ui/Avatar.jsx';
import Toast from '../components/ui/Toast.jsx';
import { useWorkspace } from '../context/workspaceContext.js';
import '../styles/pages.css';

export default function HistoryPage() {
  const { workspace } = useWorkspace();
  const { versions, users } = workspace;
  const [selectedId, setSelectedId] = useState(versions[0]?.id ?? null);
  const [toast, setToast] = useState('');
  const navigate = useNavigate();
  const v = versions.find((x) => x.id === selectedId);
  const author = v ? users[v.who] : null;

  function restore() {
    if (!v) return;
    setToast(`${v.id} restored.`);
    setTimeout(() => setToast(''), 3000);
  }

  return (
    <div className="page" style={{ position: 'relative' }}>
      <div className="page__head">
        <div>
          <h1>Version history</h1>
          <p>Every save across the project, newest first.</p>
        </div>
      </div>

      <div className="history">
        <section className="card" style={{ padding: '8px 0' }}>
          <VersionList versions={versions} selectedId={selectedId} onSelect={setSelectedId} showLive={false} showFile />
        </section>

        {v && author ? <section className="card">
          <div className="detail__top">
            <Avatar user={author} size={36} ring />
            <h2>{v.msg}</h2>
          </div>
          <dl className="detail__rows">
            <dt>Version</dt><dd>{v.id}</dd>
            <dt>File</dt><dd>{v.file}</dd>
            <dt>Author</dt><dd>{author.name}</dd>
            <dt>Saved</dt><dd>{v.when}</dd>
            <dt>Changes</dt><dd><span className="add">+{v.add}</span> <span className="del">−{v.del}</span> · lines {v.lines[0] + 1}–{v.lines[v.lines.length - 1] + 1}</dd>
          </dl>
          <div className="page__actions">
            <Button onClick={restore}>Restore this version</Button>
            <Button variant="ghost" onClick={() => navigate('/app/editor')}>Open in editor</Button>
          </div>
        </section> : <section className="card"><h2>No saved versions yet.</h2></section>}
      </div>
      <Toast message={toast} />
    </div>
  );
}
