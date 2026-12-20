import { useEffect, useRef, useState } from 'react';
import Avatar from '../ui/Avatar.jsx';
import Icon from '../ui/Icon.jsx';
import useChat from '../../hooks/useChat.js';
import { USERS } from '../../data/users.js';
import './chat.css';

export default function ChatPanel() {
  const { messages, send } = useChat();
  const [draft, setDraft] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages.length]);

  function submit(e) {
    e.preventDefault();
    send(draft);
    setDraft('');
  }

  return (
    <aside className="chat" aria-label="Team chat">
      <div className="chat__head">
        <div><strong>Team chat</strong><span># payments-api</span></div>
        <span className="live-pill"><i />5 online</span>
      </div>

      <div className="chat__list">
        <div className="chat__day">Today</div>
        {messages.map((m, i) => {
          const u = USERS[m.who];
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
        <div ref={endRef} />
      </div>

      <div className="chat__typing">
        <span className="chat__dots" aria-hidden="true"><i /><i /><i /></span>
        <span><b>Leo</b> is typing…</span>
      </div>

      <form className="chat__composer" onSubmit={submit}>
        <div className="chat__box">
          <input type="text" aria-label="Message the team" placeholder="Message the team…" value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button type="submit" className="chat__send" aria-label="Send message"><Icon name="send" size={15} /></button>
        </div>
        <div className="chat__hint">Press Enter to send · visible to everyone in this session</div>
      </form>
    </aside>
  );
}
