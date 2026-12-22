import Icon from './Icon.jsx'

const VIEWS = [['files', 'Explorer'], ['search', 'Search'], ['branch', 'Source control'], ['run', 'Run'], ['people', 'Collaborators']]

export default function ActivityBar({ view, visible, changes, onSelect, onLogout }) {
  const button = (id, label) => (
    <button key={id} aria-label={label} title={label} aria-pressed={visible && view === id} onClick={() => onSelect(id)}>
      <Icon name={id} size={23} />
      {id === 'branch' && changes > 0 && <span className="badge">{changes}</span>}
    </button>
  )
  return (
    <nav className="activity">
      {VIEWS.map(([id, label]) => button(id, label))}
      <span className="grow" />
      {button('account', 'Account')}
      {button('gear', 'Settings')}
      <button className="activity-logout" aria-label="Log out" title="Log out" onClick={onLogout}>
        <Icon name="logout" size={21} />
      </button>
    </nav>
  )
}
