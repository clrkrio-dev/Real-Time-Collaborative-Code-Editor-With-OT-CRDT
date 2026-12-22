import { useEffect, useState } from 'react';
import FileExplorer from '../components/sidebar/FileExplorer.jsx';
import VersionHistory from '../components/sidebar/VersionHistory.jsx';
import EditorTabs from '../components/editor/EditorTabs.jsx';
import Breadcrumbs from '../components/editor/Breadcrumbs.jsx';
import CodeEditor from '../components/editor/CodeEditor.jsx';
import BottomPanel from '../components/panel/BottomPanel.jsx';
import ChatPanel from '../components/chat/ChatPanel.jsx';
import Toast from '../components/ui/Toast.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useWorkspace } from '../context/workspaceContext.js';
import '../styles/pages.css';

export default function EditorPage() {
  const { workspace } = useWorkspace();
  const { files, versions } = workspace;
  const fileIds = Object.keys(files);
  const [tabs, setTabs] = useState(() => fileIds.slice(0, 3));
  const [active, setActive] = useState(() => fileIds[0] ?? null);
  const [versionId, setVersionId] = useState(null);
  const [caret, setCaret] = useState(null);
  const [toast, setToast] = useState('');
  const [sidebarTab, setSidebarTab] = useState('explorer');
  const [panels, setPanels] = useState(() => ({
    sidebar: window.innerWidth > 820,
    chat: window.innerWidth > 820,
    bottom: true,
  }));

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(id);
  }, [toast]);

  const fileVersions = versions.filter((v) => v.file === active);
  const version = fileVersions.find((v) => v.id === versionId) ?? null;

  function openFile(id) {
    if (!files[id]) return;
    setTabs((t) => (t.includes(id) ? t : [...t, id]));
    setActive(id);
    setVersionId(null);
  }

  function closeTab(id) {
    const next = tabs.filter((t) => t !== id);
    setTabs(next);
    if (id === active) {
      setActive(next[Math.max(0, tabs.indexOf(id) - 1)] ?? null);
      setVersionId(null);
    }
  }

  function restore() {
    if (!version) return;
    setToast(`${version.id} restored.`);
    setVersionId(null);
  }

  function togglePanel(panel) {
    setPanels((current) => ({ ...current, [panel]: !current[panel] }));
  }

  return (
    <div className={`editor-page ${panels.sidebar ? 'editor-page--sidebar-open' : ''} ${panels.chat ? 'editor-page--chat-open' : ''}`}>
      {panels.sidebar && (
        <aside className="editor-page__side">
          <div className="editor-page__side-tabs" role="tablist" aria-label="Sidebar views">
            <button type="button" role="tab" aria-selected={sidebarTab === 'explorer'} onClick={() => setSidebarTab('explorer')}>Explorer</button>
            <button type="button" role="tab" aria-selected={sidebarTab === 'history'} onClick={() => setSidebarTab('history')}>History</button>
            <button type="button" className="editor-page__side-close" aria-label="Close Explorer panel" onClick={() => togglePanel('sidebar')}>
              <Icon name="close" size={13} />
            </button>
          </div>
          {sidebarTab === 'explorer' ? (
            <FileExplorer activeId={active} onOpen={openFile} showHeader={false} />
          ) : (
            <VersionHistory fileId={active} versions={fileVersions} selectedId={versionId} onSelect={setVersionId} />
          )}
        </aside>
      )}

      <section className="editor-page__center">
        <EditorTabs
          tabs={tabs}
          activeId={active}
          onSelect={openFile}
          onClose={closeTab}
          panels={panels}
          onTogglePanel={togglePanel}
        />
        {active ? (
          <>
            <Breadcrumbs fileId={active} caret={caret} />
            <CodeEditor key={active} fileId={active} version={version} onRestore={restore} onBack={() => setVersionId(null)} onCaret={setCaret}>
              <Toast message={toast} />
            </CodeEditor>
          </>
        ) : <div className="editor-empty">No files are available in this workspace.</div>}
        {panels.bottom && <BottomPanel />}
      </section>

      {panels.chat && <ChatPanel onClose={() => togglePanel('chat')} />}
    </div>
  );
}
