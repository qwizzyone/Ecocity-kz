import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, MapPin, Wind, ChartNoAxesCombined, Sparkles, Leaf, Globe2, MoveDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CityCard } from "@/components/eco/shared";
import { photos, pageHead } from "@/lib/eco";
import { SectionTitle, PollutantGuide, ProblemCards, TipsSection, Publications, ArticlePreview } from "@/components/eco/knowledge";
import { getLocalizedContent } from "@/lib/eco-localized";
import { LiveAirPanel } from "@/components/eco/live-air";
import { usePreferences } from "@/components/eco/preferences";

export const Route = createFileRoute("/")({
  head: () => pageHead("Экология городов Казахстана", "EcoCity KZ — актуальное качество воздуха, прогноз Open-Meteo / CAMS и экологический помощник для городов Казахстана.", photos.almaty),
  component: Home,
});

function Home() {
  const { language, t } = usePreferences();
  const { cities, facts } = getLocalizedContent(language);
  const city = (slug: string) => cities.find((item) => item.slug === slug);
  const whyItems = [
    { title: t("Здоровье и качество жизни"), text: t("Загрязнение воздуха и воды связано с рисками для здоровья. Достоверная информация помогает обсуждать меры защиты.") },
    { title: t("Осознанные решения"), text: t("Понятные показатели позволяют оценивать источники загрязнения и поддерживать экологичные городские проекты.") },
    { title: t("Природа для следующих поколений"), text: t("Сохранение рек, почв и зелёных зон делает города устойчивее к засухам, жаре и другим изменениям.") },
  ];
  const steps = [
    { to: "/eco-data", number: "01", title: t("Познакомьтесь с городом"), text: t("Фотографии, природные особенности, источники загрязнения и советы в 20 городских профилях.") },
    { to: "/analytics", number: "02", title: t("Изучите показатели"), text: t("Актуальные показатели, динамика и таблицы Open-Meteo / CAMS.") },
    { to: "/ai-forecast", number: "03", title: t("Посмотрите сценарий"), text: t("Модельный прогноз на 24 часа, 3 или 5 дней.") },
    { to: "/eco-assistant", number: "04", title: t("Задайте вопрос"), text: t("AI-ответы об экологии городов с учётом актуальных показателей воздуха.") },
  ];

  return (
    <main className="fade-in">
      <section className="home-hero">
        <img className="hero-photo" src={photos.almaty} alt={t("Панорама Алматы, река и горы Заилийского Алатау")} fetchPriority="high" />
        <div className="hero-shade" />
        <div className="page-container hero-content">
          <div className="hero-eyebrow"><span />{t("Казахстан · Экология · Будущее")}</div>
          <h1>EcoCity KZ</h1>
          <p className="hero-tagline">{t("Понимать свой город.")}<br />{t("Заботиться о его будущем.")}</p>
          <p className="hero-description">
            {t("Воздух, вода и природа Казахстана в одном пространстве.")}<br className="desktop-break" />
            {t("Знакомьтесь с 20 городами, сравнивайте показатели")}<br className="desktop-break" />
            {t("и открывайте путь к более зелёному будущему.")}
          </p>
          <div className="hero-actions">
            <Button asChild variant="hero"><Link to="/eco-data">{t("Исследовать города")} <ArrowUpRight /></Link></Button>
            <Button asChild variant="heroOutline"><Link to="/analytics">{t("Перейти к аналитике")} <ArrowRight /></Link></Button>
          </div>
        </div>
        <div className="page-container hero-bottom">
          <span><MapPin />{t("Алматы, Казахстан")}</span>
          <span><Leaf />Open-Meteo / CAMS</span>
          <span>{t("Откройте больше")}<MoveDown /></span>
        </div>
      </section>
      <div className="page-container"><LiveAirPanel /></div>
      <section className="feature-strip">
        <div className="page-container feature-grid">
          <Link to="/eco-data" className="feature-link"><Wind /><div><strong>{t("Качество воздуха")}</strong><span>{t("Экологические показатели городов")}</span></div></Link>
          <Link to="/ai-forecast" className="feature-link"><Sparkles /><div><strong>{t("AI-прогноз")}</strong><span>{t("Взгляд на завтрашний день")}</span></div></Link>
          <Link to="/analytics" className="feature-link"><ChartNoAxesCombined /><div><strong>{t("Аналитика")}</strong><span>{t("Сравнение и динамика данных")}</span></div></Link>
          <Link to="/eco-assistant" className="feature-link"><Leaf /><div><strong>EcoAssistant</strong><span>{t("Ваш экологический помощник")}</span></div></Link>
        </div>
      </section>
      <div className="page-container">
        <section className="content-section">
          <SectionTitle eyebrow={t("Среда, в которой мы живём")} title={t("Почему важно следить за экологией городов Казахстана?")} text={t("Воздух, вода и зелёные пространства влияют на здоровье, повседневный комфорт и устойчивость города.")} />
          <div className="why-grid">
            <div className="why-intro">
              <span className="large-leaf"><Leaf strokeWidth={1} /></span>
              <h3>{t("Здоровая среда —")}<br />{t("не роскошь.")}</h3>
              <p>{t("Понимание экологических процессов помогает отличать факты от тревожных заголовков и видеть, где действительно нужны изменения.")}</p>
              <Button asChild variant="link"><Link to="/ecology">{t("Экология Казахстана")} <ArrowUpRight /></Link></Button>
            </div>
            <div className="why-points">
              {whyItems.map((item, index) => <div key={item.title}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}
            </div>
          </div>
        </section>
        <PollutantGuide />
      </div>
      <section className="page-container home-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="tiny-dot" />{t("Города Казахстана")}</div>
            <h2>{t("Каждый город — своя экология")}</h2>
            <p>{t("Начните знакомство с городами и их экологическими показателями.")}</p>
          </div>
          <Button asChild variant="link"><Link to="/eco-data">{t("Все города")} <ArrowUpRight /></Link></Button>
        </div>
        <div className="home-city-grid">
          <CityCard name={city("almaty")?.name ?? "Алматы"} region={t("У подножия Заилийского Алатау")} image={photos.almaty} />
          <CityCard name={city("astana")?.name ?? "Астана"} region={t("Столица в сердце степи")} image={photos.astana} />
          <article className="assistant-teaser">
            <div className="assistant-icon"><Sparkles size={21} /></div>
            <div className="eyebrow">{t("Знакомьтесь: EcoAssistant")}</div>
            <h3>{t("Большие вопросы.")}<br />{t("Понятные ответы.")}</h3>
            <p>{t("Качество воздуха, экологические привычки и забота о городе.")}</p>
            <Button asChild variant="link"><Link to="/eco-assistant">{t("Задать вопрос")} <ArrowUpRight /></Link></Button>
          </article>
          <CityCard name={city("shymkent")?.name ?? "Шымкент"} region={t("Южный город, сады и река Кошкар-ата")} image={city("shymkent")?.image ?? photos.almaty} />
          <CityCard name={city("atyrau")?.name ?? "Атырау"} region={t("Река Урал и прикаспийские экосистемы")} image={city("atyrau")?.image ?? photos.astana} />
          <CityCard name={city("oskemen")?.name ?? "Усть-Каменогорск"} region={t("Иртыш, Ульба и предгорья Алтая")} image={city("oskemen")?.image ?? photos.nature} />
        </div>
      </section>
      <section className="soft-band"><div className="page-container content-section"><SectionTitle eyebrow={t("Общие вызовы")} title={t("Главные экологические задачи Казахстана")} text={t("У городов разные условия, но воздух, вода и земля образуют связанную систему.")} /><ProblemCards /></div></section>
      <div className="page-container">
        <section className="content-section">
          <SectionTitle eyebrow={t("Знаете ли вы?")} title={t("Экологические факты Казахстана")} text={t("Четыре природные истории, которые помогают увидеть страну по-новому.")} />
          <div className="fact-grid">{facts.map((fact) => <article key={fact.title}><span>{fact.value}</span><h3>{fact.title}</h3><p>{fact.text}</p></article>)}</div>
          <Button asChild variant="link"><Link to="/ecology">{t("Узнать больше о природе страны")} <ArrowUpRight /></Link></Button>
        </section>
        <section className="content-section">
          <SectionTitle eyebrow={t("От знакомства к пониманию")} title={t("Как работает EcoCity KZ?")} text={t("Один путь — от контекста города до вопросов об экологическом будущем. Графики используют Open-Meteo / CAMS, помощник учитывает актуальную обстановку.")} />
          <div className="info-grid four-columns">
            {steps.map((item) => <article className="info-card" key={item.number}><span className="step-number">{item.number}</span><h3>{item.title}</h3><p>{item.text}</p><Button asChild variant="link"><Link to={item.to}>{t("Открыть раздел")} <ArrowUpRight /></Link></Button></article>)}
          </div>
        </section>
        <section className="content-section">
          <SectionTitle eyebrow={t("Города и окружающая среда")} title={t("За пределами одного показателя")} text={t("Промышленный воздух, горные долины и водные ресурсы — у каждой истории есть контекст.")} />
          <div className="info-grid three-columns"><ArticlePreview id="air" /><ArticlePreview id="water" /><ArticlePreview id="parks" /></div>
        </section>
        <TipsSection /><Publications />
      </div>
      <section className="nature-band">
        <img src={photos.nature} alt={t("Сосны в Ботаническом саду Астаны")} loading="lazy" />
        <div className="nature-content">
          <div className="eyebrow"><Globe2 size={14} />{t("Будущее начинается с нас")}</div>
          <h2>{t("Маленькие действия.")}<br />{t("Большие перемены.")}</h2>
          <p>{t("Чистый воздух и зелёные города — наша общая ценность.")}<br />{t("Узнайте больше об экологии и осознанных привычках.")}</p>
          <Button asChild variant="default"><Link to="/eco-assistant">{t("Узнать больше")} <ArrowUpRight /></Link></Button>
        </div>
      </section>
    </main>
  );
}
