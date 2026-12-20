import './panel.css';
import { useWorkspace } from '../../context/workspaceContext.js';

export default function Terminal() {
  const { workspace } = useWorkspace();
  const projectName = workspace.projects[0]?.name;
  return (
    <div className="term">
      <div className="term__prompt">
        <span style={{ color: '#34D399' }}>➜</span>{' '}
        {projectName && <span style={{ color: '#7AA2F7' }}>{projectName}</span>}{' '}
        <span className="term__caret" />
      </div>
    </div>
  );
}
