import Icon from './Icon.jsx';
import './ui.css';

export default function Brand() {
  return (
    <span className="brand">
      <span className="brand__mark">
        <Icon name="code" size={16} stroke={2.4} />
      </span>
      CollabCode
    </span>
  );
}
