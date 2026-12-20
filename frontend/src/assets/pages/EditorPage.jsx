import { useEffect, useState } from 'react';
import FileExplorer from '../components/sidebar/FileExplorer.jsx';
import VersionHistory from '../components/sidebar/VersionHistory.jsx';
import EditorTabs from '../components/editor/EditorTabs.jsx';
import Breadcrumbs from '../components/editor/Breadcrumbs.jsx';
import CodeEditor from '../components/editor/CodeEditor.jsx';
import BottomPanel from '../components/panel/BottomPanel.jsx';
import ChatPanel from '../components/chat/ChatPanel.jsx';
import Toast from '../components/ui/Toast.jsx';
import { FILE_CONTENTS } from '../data/files.js';
import { VERSIONS } from '../data/versions.js';
import './pages.css';

export default function EditorPage() {
  const [tabs, setTabs] = useState(['syncEngine.ts', 'crdt.ts', 'socket.ts']);
  const [active, setActive] = useState('syncEngine.ts');
  const [versionId, setVersionId] = useState(null);
  const [caret, setCaret] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(id);
  }, [toast]);

  const fileVersions = VERSIONS.filter((v) => v.file === active);
  const version = fileVersions.find((v) => v.id === versionId) ?? null;

  function openFile(id) {
    if (!FILE_CONTENTS[id]) return;
    setTabs((t) => (t.includes(id) ? t : [...t, id]));
    setActive(id);
    setVersionId(null);
  }

  function closeTab(id) {
    const next = tabs.filter((t) => t !== id);
    setTabs(next);
    if (id === active) {
      setActive(next[Math.max(0, tabs.indexOf(id) - 1)]);
      setVersionId(null);
    }
  }

  function restore() {
    setToast(`${version.id} restored as v25`);
    setVersionId(null);
  }

  return (
    <div className="editor-page">
      <aside className="editor-page__side">
        <FileExplorer activeId={active} onOpen={openFile} />
        <VersionHistory fileId={active} versions={fileVersions} selectedId={versionId} onSelect={setVersionId} />
      </aside>

      <section className="editor-page__center">
        <EditorTabs tabs={tabs} activeId={active} onSelect={openFile} onClose={closeTab} />
        <Breadcrumbs fileId={active} caret={caret} />
        <CodeEditor key={active} fileId={active} version={version} onRestore={restore} onBack={() => setVersionId(null)} onCaret={setCaret}>
          <Toast message={toast} />
        </CodeEditor>
        <BottomPanel />
      </section>

      <ChatPanel />
    </div>
  );
}
