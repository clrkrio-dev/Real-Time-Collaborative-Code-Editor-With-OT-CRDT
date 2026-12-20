import Icon from './Icon.jsx';
import './ui.css';

export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="toast" role="status">
      <Icon name="check" size={14} stroke={2.6} />
      {message}
    </div>
  );
}
