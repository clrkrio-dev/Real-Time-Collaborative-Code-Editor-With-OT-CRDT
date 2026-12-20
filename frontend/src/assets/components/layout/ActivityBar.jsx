import { NavLink } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import './layout.css';

const TABS = [
  { to: '/app/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { to: '/app/editor', icon: 'files', label: 'Editor' },
  { to: '/app/team', icon: 'users', label: 'Team' },
  { to: '/app/history', icon: 'history', label: 'History' },
];

const cls = ({ isActive }) => `activity__item ${isActive ? 'is-active' : ''}`;

export default function ActivityBar({ onLogout }) {
  return (
    <aside className="activity" aria-label="Main navigation">
      <nav className="activity__group">
        {TABS.map((t) => (
          <NavLink key={t.to} to={t.to} className={cls} title={t.label} aria-label={t.label}>
            <Icon name={t.icon} size={21} stroke={1.7} />
          </NavLink>
        ))}
      </nav>
      <div className="activity__group">
        <NavLink to="/app/settings" className={cls} title="Settings" aria-label="Settings">
          <Icon name="settings" size={21} stroke={1.7} />
        </NavLink>
        <button type="button" className="activity__item" title="Log out" aria-label="Log out" onClick={onLogout}>
          <Icon name="logout" size={20} stroke={1.7} />
        </button>
      </div>
    </aside>
  );
}
