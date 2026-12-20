import { useCallback, useState } from 'react';
import { INITIAL_MESSAGES } from '../data/chat.js';

export default function useChat() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);

  const send = useCallback((text) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((m) => [...m, { id: Date.now(), who: 'you', time: 'now', text: clean }]);
  }, []);

  return { messages, send };
}
