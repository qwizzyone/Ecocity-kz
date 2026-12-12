import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { Sparkles, Send, Wind, Leaf, MapPin, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LiveSourceStatus } from "@/components/eco/live-air";
import { PageHeading } from "@/components/eco/shared";
import { pageHead, cities as rawCities } from "@/lib/eco";
import { suggestedQuestions } from "@/lib/eco-assistant";
import { useEcoChat } from "@/hooks/use-eco-chat";
import { SectionTitle, EcoIcon, TipsSection } from "@/components/eco/knowledge";
import { getLocalizedContent } from "@/lib/eco-localized";
import { usePreferences } from "@/components/eco/preferences";

export const Route = createFileRoute("/eco-assistant")({
  head: () =>
    pageHead(
      "EcoAssistant",
      "Экологический AI-помощник EcoCity KZ: ответы о качестве воздуха и полезных экологических привычках.",
    ),
  component: Assistant,
});

function Assistant() {
  const { language, t } = usePreferences();
  const { cities } = getLocalizedContent(language);
  const [input, setInput] = useState("");
  const [city, setCity] = useState("none");
  const { messages, busy, send: ask, clear } = useEcoChat();
  const messageArea = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messageArea.current)
      messageArea.current.scrollTop = messages.length ? messageArea.current.scrollHeight : 0;
  }, [messages]);

  function send(text: string) {
    const rawCityName = city === "none" ? undefined : rawCities.find((c) => c.slug === city)?.name;
    void ask(text, rawCityName);
    setInput("");
  }

  return (
    <main className="page-container inner-page fade-in">
      <PageHeading
        eyebrow={t("Экология понятным языком")}
        title="EcoAssistant"
        description={t("Пространство для вопросов о качестве воздуха, экологии и осознанных привычках.")}
      >
                <span className="stage-label">
          <Sparkles size={13} />
          EcoAssistant AI · Open-Meteo
        </span>

      </PageHeading>
      <LiveSourceStatus />
      <div className="assistant-layout">
        <section className="chat-workspace">
          <div className="chat-top">
            <div className="assistant-icon">
              <Leaf size={20} />
            </div>
            <div>
              <h2>EcoAssistant</h2>
              <p>{t("Экологический помощник")}</p>
            </div>
            <span>{t("Онлайн")}</span>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("Очистить диалог")}
              title={t("Очистить диалог")}
              disabled={messages.length === 0 || busy}
              onClick={clear}
            >
              <RotateCcw />
            </Button>
          </div>
          <div className="chat-messages" ref={messageArea} aria-live="polite">
            {messages.length === 0 ? (
              <div className="chat-welcome">
                <div className="assistant-icon">
                  <Sparkles />
                </div>
                <h3>{t("Поговорим о зелёном будущем?")}</h3>
                <p>
                  {t("Здравствуйте! Я EcoAssistant. Помогу разобраться в экологических понятиях и особенностях городов Казахстана. Учитываю актуальные данные о воздухе Open-Meteo.")}
                </p>
                <div className="suggestion-list">
                  {suggestedQuestions.map((text) => (
                    <Button key={text} variant="outline" disabled={busy} onClick={() => send(t(text))}>
                      {t(text)}
                    </Button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message, index) => (
                <div key={index} className={`chat-bubble ${message.role === "user" ? "user" : ""}`}>
                  {message.role === "assistant" && <small>EcoAssistant</small>}
                  {message.text || "…"}
                </div>
              ))
            )}
          </div>
          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              aria-label={t("Ваш вопрос")}
              placeholder={t("Спросите об экологии…")}
              value={input}
              maxLength={500}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button
              type="submit"
              size="icon"
              aria-label={t("Отправить вопрос")}
              title={t("Отправить вопрос")}
              disabled={!input.trim() || busy}
            >
              <Send />
            </Button>
          </form>
        </section>
        <aside className="assistant-sidebar">
          <h2>{t("Город вашего вопроса")}</h2>
          <select
            aria-label={t("Город для ассистента")}
            className="eco-select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="none">{t("Без привязки к городу")}</option>
            {cities.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          <h2 className="assistant-topics-title">{t("О чём поговорим?")}</h2>
          <div className="topic-item">
            <Wind />
            <div>
              <h3>{t("Качество воздуха")}</h3>
              <p>{t("Индекс AQI, частицы PM2.5 и источники загрязнения")}</p>
            </div>
          </div>
          <div className="topic-item">
            <Leaf />
            <div>
              <h3>{t("Экологические привычки")}</h3>
              <p>{t("Небольшие шаги к осознанной повседневной жизни")}</p>
            </div>
          </div>
          <div className="topic-item">
            <MapPin />
            <div>
              <h3>{t("Города Казахстана")}</h3>
              <p>{t("Общий контекст городской экологии")}</p>
            </div>
          </div>
          <p className="assistant-disclaimer">
            {t("Источник данных о воздухе: Open-Meteo / CAMS. Ответы формирует EcoAssistant AI.")}

          </p>
        </aside>
      </div>
      <section className="content-section">
        <SectionTitle
          eyebrow={t("Понятные ответы")}
          title={t("Что умеет EcoAssistant?")}
          text={t("Справочный помощник связывает понятия с городским контекстом. Ответы учитывают актуальные данные о воздухе.")}
        />
        <div className="info-grid four-columns">
          {[
            {
              icon: "wind",
              title: t("Объясняет показатели"),
              text: t("AQI, PM2.5, PM10, NO₂, SO₂ и CO: что это, откуда появляется и почему важно."),
            },
            {
              icon: "tree",
              title: t("Знакомит с природой"),
              text: t("Зелёные зоны, реки, парки и экологические особенности каждого из 20 городов."),
            },
            {
              icon: "recycle",
              title: t("Предлагает привычки"),
              text: t("Вода, отходы, пластик, транспорт и озеленение — практические шаги без сложного языка."),
            },
            {
              icon: "leaf",
              title: t("Держится темы"),
              text: t("Отвечает только на вопросы об экологии городов Казахстана и не заменяет врача."),
            },
          ].map((i) => (
            <article className="info-card" key={i.title}>
              <div className="info-icon">
                <EcoIcon name={i.icon} />
              </div>
              <h3>{i.title}</h3>
              <p>{i.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section">
        <SectionTitle
          title={t("Примеры вопросов")}
          text={t("Вопрос можно отправить сразу. Для городского контекста выберите город или назовите его в сообщении.")}
        />
        <div className="question-grid">
          {suggestedQuestions.map((q) => (
            <Button
              variant="outline"
              disabled={busy}
              key={q}
              onClick={() => {
                send(t(q));
                messageArea.current?.scrollIntoView({ block: "center", behavior: "smooth" });
              }}
            >
              {t(q)}
              <Send size={14} />
            </Button>
          ))}
        </div>
        <div className="risk-notice">
          <Sparkles />
          <div>
            <h3>{t("Прозрачность важнее впечатления")}</h3>
            <p>
              {t("EcoAssistant опирается на модельные данные Open-Meteo / CAMS и не заменяет официальные предупреждения служб. Диалог не сохраняется после перезагрузки.")}
            </p>
          </div>
        </div>
      </section>
      <TipsSection />
    </main>
  );
}
