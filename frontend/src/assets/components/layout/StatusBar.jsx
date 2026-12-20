import Icon from '../ui/Icon.jsx';
import { useLiveMetrics } from '../../context/LiveMetricsContext.jsx';
import './layout.css';

export default function StatusBar() {
  const { latency } = useLiveMetrics();
  return (
    <footer className="statusbar">
      <div className="statusbar__group">
        <span className="statusbar__item"><Icon name="branch" size={12} stroke={2.2} />main</span>
        <span className="statusbar__item"><Icon name="sync" size={12} stroke={2.2} className="spin" />Synced</span>
      </div>
      <div className="statusbar__group">
        <span>Spaces: 2</span>
        <span>UTF-8</span>
        <span>TypeScript</span>
        <span className="statusbar__item"><i className="statusbar__dot" />{latency} ms</span>
        <span>5 collaborators</span>
      </div>
    </footer>
  );
}
