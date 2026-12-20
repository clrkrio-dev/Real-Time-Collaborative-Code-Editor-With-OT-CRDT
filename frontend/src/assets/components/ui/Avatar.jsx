import './ui.css';

export default function Avatar({ user, size = 28, ring = false, title }) {
  return (
    <span
      className={`avatar ${ring ? 'avatar--ring' : ''}`}
      title={title ?? user.name}
      style={{ '--c': user.color, width: size, height: size, fontSize: Math.round(size * 0.42) }}
    >
      {user.initials}
    </span>
  );
}

export function AvatarStack({ users, size = 26 }) {
  return (
    <div className="avatar-stack">
      {users.map((u) => (
        <Avatar key={u.id} user={u} size={size} />
      ))}
    </div>
  );
}
