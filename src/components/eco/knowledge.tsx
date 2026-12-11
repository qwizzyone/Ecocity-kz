import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Wind,
  Droplets,
  Mountain,
  Recycle,
  ShoppingBag,
  Leaf,
  Trees,
  ArrowUpRight,
  BookOpen,
  Factory,
  Car,
  CloudSun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getLocalizedContent } from "@/lib/eco-localized";
import { cityPhotos } from "@/lib/eco-media";
import { photos } from "@/lib/eco";
import { usePreferences } from "./preferences";

export function EcoIcon({ name }: { name: string }) {
  const Icon =
    ({ wind: Wind, water: Droplets, soil: Mountain, recycle: Recycle, bag: ShoppingBag, leaf: Leaf, tree: Trees, factory: Factory, car: Car, weather: CloudSun } as Record<string, typeof Leaf>)[name] ?? Leaf;
  return <Icon strokeWidth={1.5} />;
}

export function SectionTitle({ eyebrow, title, text, children }: { eyebrow?: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <div className="eyebrow"><span className="tiny-dot" />{eyebrow}</div>}
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {children}
    </div>
  );
}

export function PollutantGuide() {
  const { language, t } = usePreferences();
  const { pollutants } = getLocalizedContent(language);
  return (
    <section className="content-section">
      <SectionTitle
        eyebrow={t("Азбука качества воздуха")}
        title={t("Что находится в воздухе?")}
        text={t("Пять веществ, которые помогают понять источники загрязнения. Концентрация и индекс AQI — не одно и то же.")}
      />
      <div className="pollutant-grid">
        {pollutants.map((item) => (
          <article className="pollutant-card" key={item.key}>
            <span className="chemical-symbol">{item.symbol}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="card-detail">
              <strong>{t("Основные источники")}</strong>
              <p>{item.sources}</p>
            </div>
            <span className="unit-label">{t("Единица измерения: {unit}", { unit: item.unit })}</span>
          </article>
        ))}
      </div>
      <p className="section-note">
        {t("Справочная информация:")}{" "}
        <a href="https://www.who.int/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health" target="_blank" rel="noreferrer">
          {t("Всемирная организация здравоохранения")} <ArrowUpRight size={12} />
        </a>
        . {t("Численные примеры платформы не являются измерениями.")}
      </p>
    </section>
  );
}

export function ProblemCards() {
  const { language, t } = usePreferences();
  const { problems } = getLocalizedContent(language);
  return (
    <div className="info-grid four-columns">
      {problems.map((item) => (
        <article className="info-card" key={item.article}>
          <div className="info-icon"><EcoIcon name={item.icon} /></div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <Button asChild variant="link"><Link to="/ecology">{t("Подробнее")} <ArrowUpRight /></Link></Button>
        </article>
      ))}
    </div>
  );
}

export function TipsSection() {
  const { language, t } = usePreferences();
  const { tips } = getLocalizedContent(language);
  return (
    <section className="content-section">
      <SectionTitle
        eyebrow={t("Действуйте каждый день")}
        title={t("Что может сделать каждый?")}
        text={t("Шесть простых направлений. Выберите то, что подходит вашему городу и образу жизни.")}
      />
      <div className="info-grid three-columns">
        {tips.map((item, index) => (
          <article className="info-card tip-card" key={item.title}>
            <div className="info-icon"><EcoIcon name={item.icon} /></div>
            <h3>{item.title}</h3>
            <ol>{item.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Publications() {
  const { language, t } = usePreferences();
  const { publications } = getLocalizedContent(language);
  return (
    <section className="content-section">
      <SectionTitle
        eyebrow={t("Проверенные источники")}
        title={t("Экологическая повестка и полезные материалы")}
        text={t("Документы и публикации для дальнейшего чтения. Это подборка источников, а не автоматически обновляемая новостная лента.")}
      />
      <div className="info-grid three-columns">
        {publications.map((item) => (
          <article className="editorial-card" key={item.url}>
            <img src={cityPhotos[item.image] ?? photos.almaty} alt={t("Пейзаж Казахстана — иллюстрация к материалу")} loading="lazy" />
            <div className="editorial-body">
              <span className="eyebrow">{item.organization} · {item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Button asChild variant="link"><a href={item.url} target="_blank" rel="noreferrer">{t("Читать источник")} <ArrowUpRight /></a></Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Factors() {
  const { t } = usePreferences();
  const items = [
    { icon: "factory", title: t("Промышленность и тепло"), text: t("Топливо, технологии и очистка выбросов определяют нагрузку производств и котельных.") },
    { icon: "car", title: t("Транспорт"), text: t("Интенсивность движения, состояние автомобилей и доступность общественного транспорта влияют на выбросы.") },
    { icon: "weather", title: t("Погода и рельеф"), text: t("Ветер, осадки и инверсии меняют рассеивание примесей даже без изменения выбросов.") },
    { icon: "tree", title: t("Городская среда"), text: t("Зелёные зоны, плотность застройки, пыль и состояние почв влияют на комфорт и устойчивость.") },
  ];
  return (
    <section className="content-section">
      <SectionTitle title={t("Какие факторы влияют на экологию городов?")} text={t("Выбросы — только часть картины. Важно учитывать условия, в которых живёт город.")} />
      <div className="info-grid four-columns">
        {items.map((item) => (
          <article className="info-card" key={item.title}>
            <div className="info-icon"><EcoIcon name={item.icon} /></div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ArticlePreview({ id }: { id: string }) {
  const { language, t } = usePreferences();
  const item = getLocalizedContent(language).articles.find((article) => article.id === id);
  if (!item) return null;
  return (
    <article className="editorial-card">
      <img
        src={cityPhotos[item.image] ?? photos.nature}
        alt={item.image === "burabay" ? t("Лесной пейзаж Казахстана") : item.image === "balkhash" ? t("Водный пейзаж Казахстана") : item.title}
        loading="lazy"
      />
      <div className="editorial-body">
        <span className="eyebrow"><BookOpen size={12} />{item.category} · {item.read}</span>
        <h3>{item.title}</h3>
        <p>{item.intro}</p>
        <Button asChild variant="link"><Link to="/ecology">{t("Читать материал")} <ArrowUpRight /></Link></Button>
      </div>
    </article>
  );
}
export function Methodology() {
  const { t } = usePreferences();
  return (
    <section className="content-section">
      <SectionTitle
        eyebrow={t("Методология и источники")}
        title={t("Как формируется прогноз")}
        text={t("Прогноз строится на открытых модельных данных Open-Meteo / CAMS (Copernicus Atmosphere Monitoring Service).")}
      />
      <div className="info-grid three-columns">
        <article className="info-card">
          <h3>{t("Атмосферная модель")}</h3>
          <p>{t("Глобальные и региональные поля концентраций рассчитываются с учётом метеоусловий, переноса воздушных масс и химии атмосферы.")}</p>
        </article>
        <article className="info-card">
          <h3>{t("Горизонт расчёта")}</h3>
          <p>{t("Доступны почасовая динамика на 24 часа и усреднённые суточные оценки на 3 и 5 дней вперёд.")}</p>
        </article>
        <article className="info-card">
          <h3>{t("Ограничения")}</h3>
          <p>{t("Модельные значения носят справочный характер и могут отличаться от замеров локальных наземных постов в конкретном районе города.")}</p>
        </article>
      </div>
    </section>
  );
}
