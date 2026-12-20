import Button from '../ui/Button.jsx';
import { useWorkspace } from '../../context/workspaceContext.js';
import './editor.css';

export default function VersionBanner({ version, onRestore, onBack }) {
  const { workspace } = useWorkspace();
  const author = workspace.users[version.who];
  if (!author) return null;
  return (
    <div className="vbanner">
      <span className="vbanner__dot" style={{ background: author.color }} />
      <span className="vbanner__text">
        <strong>Viewing {version.id}</strong> · {author.name} · {version.msg} · {version.when}
      </span>
      <Button size="sm" onClick={onRestore}>Restore this version</Button>
      <Button size="sm" variant="ghost" onClick={onBack}>Back to live</Button>
    </div>
  );
}
