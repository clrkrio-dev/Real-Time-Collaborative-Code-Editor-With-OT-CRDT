import Icon from '../ui/Icon.jsx';
import { useLiveMetrics } from '../../context/LiveMetricsContext.jsx';
import { useWorkspace } from '../../context/workspaceContext.js';
import './layout.css';

export default function StatusBar() {
  const { latency } = useLiveMetrics();
  const { workspace } = useWorkspace();
  const activeFile = workspace.fileTree.find((item) => item.type === 'file');
  const fileType = activeFile?.name.split('.').pop()?.toUpperCase();
  const onlineCount = workspace.members.filter((member) => member.online).length;
  return (
    <footer className="statusbar">
      <div className="statusbar__group">
        <span className="statusbar__item"><Icon name="sync" size={12} stroke={2.2} />Workspace loaded</span>
      </div>
      <div className="statusbar__group">
        <span>Projects: {workspace.projects.length}</span>
        <span>UTF-8</span>
        {fileType && <span>{fileType}</span>}
        <span className="statusbar__item"><i className="statusbar__dot" />{latency} ms</span>
        <span>{onlineCount} collaborators</span>
      </div>
    </footer>
  );
}
