import { useCallback } from 'react';
import { useWorkspace } from '../context/workspaceContext.js';

export default function useChat() {
  const { workspace, sendMessage } = useWorkspace();

  const send = useCallback(async (text) => {
    const clean = text.trim();
    if (!clean) return;
    await sendMessage(clean);
  }, [sendMessage]);

  return { messages: workspace.messages, send };
}
