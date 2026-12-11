import { createContext, createElement, useContext, useRef, useState, type ReactNode } from "react";

export type ChatMessage = { role: "user" | "assistant"; text: string };

function useEcoChatState() {
  const pending = useRef(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);

  async function send(text: string, city?: string) {
    const question = text.trim();
    if (!question || pending.current) return;
    pending.current = true;
    const history: ChatMessage[] = [...messages, { role: "user", text: question }];
    setMessages([...history, { role: "assistant", text: "" }]);
    setBusy(true);
    const update = (value: string) =>
      setMessages((prev) => [...prev.slice(0, -1), { role: "assistant", text: value }]);
    try {
      const res = await fetch("/api/eco-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-19).map(m => ({ ...m, text: m.text.slice(0, 4000) })), ...(city ? { city } : {}) }),
      });
      if (!res.ok || !res.body) throw new Error(String(res.status));
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        update(answer);
      }
      if (!answer.trim()) update("Не удалось получить ответ. Попробуйте ещё раз.");
    } catch {
      update("Не удалось связаться с EcoAssistant. Проверьте подключение и попробуйте ещё раз.");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  return { messages, busy, send, clear: () => { if (!pending.current) setMessages([]); } };
}

const EcoChatContext = createContext<ReturnType<typeof useEcoChatState> | null>(null);

export function EcoChatProvider({ children }: { children: ReactNode }) {
  const chat = useEcoChatState();
  return createElement(EcoChatContext.Provider, { value: chat }, children);
}

export function useEcoChat() {
  const chat = useContext(EcoChatContext);
  if (!chat) throw new Error("EcoChatProvider is required");
  return chat;
}
