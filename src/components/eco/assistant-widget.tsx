import { useEffect, useRef, useState } from "react";
import { Leaf, MessageCircle, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEcoChat } from "@/hooks/use-eco-chat";

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, busy, send } = useEcoChat();
  const area = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (area.current) area.current.scrollTop = area.current.scrollHeight;
  }, [messages]);
  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <section className="assistant-widget" aria-label="EcoAssistant">
          <header>
            <Leaf size={18} />
            <strong>EcoAssistant</strong>
            <Button variant="ghost" size="icon" aria-label="Закрыть EcoAssistant" onClick={() => setOpen(false)}>
              <X />
            </Button>
          </header>
          <div className="widget-messages" ref={area} aria-live="polite">
            {messages.length === 0 && (
              <p className="widget-hint">Спросите о качестве воздуха, воде, отходах или озеленении в городах Казахстана.</p>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`chat-bubble ${m.role === "user" ? "user" : ""}`}>
                {m.text || "…"}
              </div>
            ))}
          </div>
          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
              setInput("");
            }}
          >
            <input aria-label="Вопрос для EcoAssistant" placeholder="Ваш вопрос…" value={input} maxLength={500} onChange={(e) => setInput(e.target.value)} />
            <Button type="submit" size="icon" aria-label="Отправить" disabled={!input.trim() || busy}>
              <Send />
            </Button>
          </form>
        </section>
      )}
      <Button size="icon" className="widget-toggle" aria-label={open ? "Свернуть EcoAssistant" : "Открыть EcoAssistant"} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <MessageCircle />}
      </Button>
    </div>
  );
}
