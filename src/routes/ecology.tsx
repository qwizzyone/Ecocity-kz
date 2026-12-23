import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, ArrowUpRight, ChevronDown, Search, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LiveSourceStatus } from "@/components/eco/live-air";
import { PageHeading } from "@/components/eco/shared";
import { SectionTitle, TipsSection, Publications } from "@/components/eco/knowledge";
import { getLocalizedContent } from "@/lib/eco-localized";
import { cityPhotos } from "@/lib/eco-media";
import { pageHead, photos } from "@/lib/eco";
import { usePreferences } from "@/components/eco/preferences";

export const Route = createFileRoute("/ecology")({
  head: () =>
    pageHead(
      "Экология Казахстана",
      "Воздух, вода, почвы, леса и национальные парки Казахстана: познавательные статьи и практические экологические советы.",
      cityPhotos["charyn"] ?? photos.almaty,
    ),
  component: Ecology,
});

function Ecology() {
  const { language, t } = usePreferences();
  const { articles } = getLocalizedContent(language);
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string[]>(["overview"]);
  const [isPlaying, setIsPlaying] = useState(false);

  const categories = ["Обзор", "Воздух", "Вода", "Земля", "Природа", "Практика"];
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = articles.filter((a) => {
    const matchesCategory = category === "all" || a.category === t(category);
    const searchableText = `${a.title} ${a.intro} ${a.paragraphs.join(" ")}`.toLowerCase();
    const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const videoId = "E60FXJLc4gs";
  const videoThumbUrl = "https://img.youtube." + "com/vi/" + videoId + "/hqdefault.jpg";
  const videoEmbedUrl = "https://www.youtube." + "com/embed/" + videoId + "?autoplay=1&rel=0";

  return (
    <main className="fade-in">
      <section className="reading-cover">
        <img src={cityPhotos["charyn"] ?? photos.almaty} alt={t("Чарынский каньон в Казахстане")} />
        <div className="hero-shade" />

        <div className="page-container hero-video-grid">
          <div className="hero-text-col">
            <div className="eyebrow">{t("Знания, которые меняют взгляд")}</div>
            <h1>{t("Экология Казахстана")}</h1>
            <p>
              {t("От горных рек до бескрайней степи.")}
              <br />
              {t("Понимать природу, чтобы беречь её.")}
            </p>
          </div>

          <div className="hero-video-col">
            {!isPlaying ? (
              <button
                type="button"
                className="hero-video-card"
                onClick={() => setIsPlaying(true)}
                aria-label={t("Смотреть видео: 10 экопривычек")}
              >
                <img
                  src={videoThumbUrl}
                  alt={t("10 экопривычек: маленькие шаги для целой планеты")}
                  className="hero-video-thumb"
                />
                <div className="hero-video-overlay">
                  <span className="hero-play-btn">
                    <Play size={24} fill="currentColor" />
                  </span>
                  <span className="hero-video-caption">
                    {t("10 экопривычек (1:28)")}
                  </span>
                </div>
              </button>
            ) : (
              <div className="hero-video-frame">
                <iframe
                  src={videoEmbedUrl}
                  title={t("10 экопривычек: маленькие шаги для целой планеты")}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </div>
      </section>
      <div className="page-container inner-page">
        <LiveSourceStatus />
        <PageHeading
          eyebrow={t("Библиотека EcoCity KZ")}
          title={t("О природе — понятным языком")}
          description={t(
            "10 материалов о том, как устроена окружающая среда Казахстана, что ей угрожает и какие решения имеют значение.",
          )}
        >
          <span className="stage-label">
            <BookOpen size={13} />
            {t("Познавательные материалы")}
          </span>
        </PageHeading>

        <div className="reading-toolbar">
          <div className="segmented category-tabs">
            <Button
              variant="ghost"
              aria-pressed={category === "all"}
              onClick={() => setCategory("all")}
            >
              {t("Все темы")}
            </Button>
            {categories.map((c) => (
              <Button
                key={c}
                variant="ghost"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {t(c)}
              </Button>
            ))}
          </div>

          <div className="search-field">
            <Search />
            <input
              aria-label={t("Поиск материалов")}
              placeholder={t("Найти материал…")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="article-list">
          {filtered.map((a) => {
            const isOpen = open.includes(a.id);

            return (
              <article className="knowledge-article" key={a.id}>
                <img
                  src={cityPhotos[a.image] ?? photos.nature}
                  alt={
                    a.image === "burabay"
                      ? t("Лесной пейзаж Казахстана")
                      : a.image === "balkhash"
                        ? t("Водный пейзаж Казахстана")
                        : a.title
                  }
                  loading="lazy"
                />
                <div className="article-body">
                  <div className="eyebrow">
                    {a.category} · {a.read} {t("чтения")}
                  </div>
                  <h2>{a.title}</h2>
                  <p className="article-intro">{a.intro}</p>
                  <Button
                    variant="link"
                    aria-expanded={isOpen}
                    aria-controls={`article-${a.id}`}
                    onClick={() =>
                      setOpen((prev) =>
                        prev.includes(a.id) ? prev.filter((id) => id !== a.id) : [...prev, a.id],
                      )
                    }
                  >
                    {isOpen ? t("Свернуть материал") : t("Читать материал")}
                    <ChevronDown
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                      }}
                    />
                  </Button>

                  {isOpen && (
                    <div className="article-expanded" id={`article-${a.id}`}>
                      {a.paragraphs.map((text, index) => (
                        <p key={index}>{text}</p>
                      ))}
                      <div className="detail-callout">
                        <strong>{t("Что важно знать")}</strong>
                        <p>{a.takeaway}</p>
                      </div>
                      <a className="source-link" href={a.source} target="_blank" rel="noreferrer">
                        {t("Источник для дальнейшего чтения")} <ArrowUpRight size={14} />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {!filtered.length && <div className="empty-results">{t("Материалы не найдены.")}</div>}

        <TipsSection />
        <Publications />

        <section className="content-section">
          <SectionTitle
            title={t("От знаний — к исследованию")}
            text={t("Природный контекст помогает задавать правильные вопросы к данным.")}
          />
          <div className="route-cta">
            <Button asChild>
              <Link to="/eco-data">
                {t("Исследовать 20 городов")} <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/eco-assistant">
                {t("Обсудить с EcoAssistant")} <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
