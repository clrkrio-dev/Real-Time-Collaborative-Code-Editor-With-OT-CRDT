import { useWorkspace } from '../../context/workspaceContext.js';
import Icon from '../ui/Icon.jsx';
import './editor.css';

export default function Breadcrumbs({ fileId, caret }) {
  const { workspace } = useWorkspace();
  const meta = workspace.fileMeta[fileId] || { path: [fileId], symbols: [] };
  const parts = [...meta.path, ...meta.symbols];
  return (
    <div className="crumbs">
      <span className="crumbs__path">
        {parts.map((p, i) => (
          <span key={i}>
            {i > 0 && <span className="crumbs__sep"> › </span>}
            <span className={i >= meta.path.length ? 'crumbs__sym' : ''}>{p}</span>
          </span>
        ))}
      </span>
      <span className="crumbs__right">
        {caret && <span>Ln {caret.line}, Col {caret.col}</span>}
        <span className="crumbs__saved"><Icon name="check" size={12} stroke={2.6} />Read-only preview</span>
      </span>
    </div>
  );
}
