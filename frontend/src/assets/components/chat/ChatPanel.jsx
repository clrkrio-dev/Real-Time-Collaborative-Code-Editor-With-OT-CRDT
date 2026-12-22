import { useEffect, useRef, useState } from 'react';
import Avatar from '../ui/Avatar.jsx';
import Icon from '../ui/Icon.jsx';
import useChat from '../../hooks/useChat.js';
import { useWorkspace } from '../../context/workspaceContext.js';
import './chat.css';

export default function ChatPanel({ onClose }) {
  const { messages, send } = useChat();
  const { workspace } = useWorkspace();
  const [draft, setDraft] = useState('');
  const [sendError, setSendError] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages.length]);

  async function submit(e) {
    e.preventDefault();
    try {
      await send(draft);
      setSendError('');
      setDraft('');
    } catch (requestError) {
      setSendError(requestError.message);
    }
  }

  const onlineCount = workspace.members.filter((member) => member.online).length;
  return (
    <aside className="chat" aria-label="Team chat">
      <div className="chat__head">
        <div><strong>Team chat</strong><span>{workspace.projects[0]?.name ? `# ${workspace.projects[0].name}` : 'No active session'}</span></div>
        <span className="live-pill"><i />{onlineCount} online</span>
        <button type="button" className="chat__close" aria-label="Close team chat panel" onClick={onClose}>
          <Icon name="close" size={13} />
        </button>
      </div>

      <div className="chat__list">
        {messages.map((m, i) => {
          const u = workspace.users[m.who];
          if (!u) return null;
          return (
            <div key={m.id} className="msg" style={{ '--c': u.color, animationDelay: `${i < 4 ? i * 90 : 0}ms` }}>
              <Avatar user={u} size={28} />
              <div className="msg__body">
                <div className="msg__head"><span className="msg__name">{u.name}</span><span className="msg__time">{m.time}</span></div>
                <div className="msg__text">{m.text}</div>
              </div>
            </div>
          );
        })}
        {messages.length === 0 && <p>No messages yet.</p>}
        <div ref={endRef} />
      </div>

      <form className="chat__composer" onSubmit={submit}>
        <div className="chat__box">
          <input type="text" aria-label="Message the team" placeholder="Message the team…" value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button type="submit" className="chat__send" aria-label="Send message"><Icon name="send" size={15} /></button>
        </div>
        {sendError && <div className="form-error" role="alert">{sendError}</div>}
        <div className="chat__hint">Press Enter to send</div>
      </form>
    </aside>
  );
}
