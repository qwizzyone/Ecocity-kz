import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, LayoutGrid, List, MapPin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { PageHeading } from "@/components/eco/shared";
import { PollutantGuide, SectionTitle } from "@/components/eco/knowledge";
import { useAirQuality } from "@/hooks/use-air-quality";
import { LiveMeta } from "@/components/eco/live-air";
import { cities as rawCities, type City, pageHead } from "@/lib/eco";
import { getLocalizedContent } from "@/lib/eco-localized";
import { usePreferences } from "@/components/eco/preferences";

export const Route = createFileRoute("/eco-data")({
  head: () =>
    pageHead(
      "Данные о городах",
      "20 городов Казахстана: фотографии, экологические особенности, поиск и актуальные показатели Open-Meteo / CAMS.",
    ),
  component: EcoData,
});

function EcoData() {
  const { language, t } = usePreferences();
  const { cities } = getLocalizedContent(language);
  const [query, setQuery] = useState("");
  const [zone, setZone] = useState("all");
  const [sort, setSort] = useState("name");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [detailSlug, setDetailSlug] = useState<string | null>(null);

  const air = useAirQuality();
  const snapshot = air.data?.data ?? null;

  const rawNameFor = (slug: string) => rawCities.find((c) => c.slug === slug)?.name ?? "";
  const liveFor = (slug: string) => snapshot?.cities.find((c) => c.name === rawNameFor(slug));
  const valueFor = (slug: string, metric: "aqi" | "pm" | "pm10" | "co" | "no2" | "so2") =>
    liveFor(slug)?.current[metric] ?? "—";

  const zones = [...new Set(cities.map((c) => c.zone))];

  const filtered = cities
    .filter((c) => {
      const q = query.trim().toLowerCase();
      const rawName = rawNameFor(c.slug).toLowerCase();
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.zone.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        rawName.includes(q);
      const matchesZone = zone === "all" || c.zone === zone;
      return matchesQuery && matchesZone;
    })
    .sort((a, b) => {
      if (sort === "aqi") {
        return (liveFor(a.slug)?.current.aqi ?? Infinity) - (liveFor(b.slug)?.current.aqi ?? Infinity);
      }
      if (sort === "region") {
        return a.zone.localeCompare(b.zone);
      }
      return a.name.localeCompare(b.name);
    });

  const detail: City | null = detailSlug ? (cities.find((c) => c.slug === detailSlug) ?? null) : null;

  return (
    <main className="page-container inner-page fade-in">
      <PageHeading
        eyebrow={t("Экологический атлас")}
        title={t("Данные о городах")}
        description={t("От степных столиц до горных долин: познакомьтесь с природой, источниками загрязнения и экологическими задачами 20 городов Казахстана.")}
      >
        <span className="stage-label">
          <MapPin size={13} />
          {t("20 городов · 7 регионов")}
        </span>
      </PageHeading>
      <LiveMeta snapshot={snapshot} onRefresh={() => void air.refetch()} refreshing={air.isFetching} />
      <div className="overview-strip">
        <div>
          <strong>20</strong>
          <span>{t("городских профилей")}</span>
        </div>
        <div>
          <strong>5</strong>
          <span>{t("основных загрязнителей")}</span>
        </div>
        <div>
          <strong>1</strong>
          <span>{t("источник качества воздуха")}</span>
        </div>
        <p>
          {t("20 городских профилей. Актуальное качество воздуха доступно для восьми городов; для остальных числовые показатели не отображаются.")}
        </p>
      </div>
      <div className="catalog-toolbar">
        <div className="search-field">
          <Search />
          <input
            aria-label={t("Поиск города")}
            placeholder={t("Найти город…")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <label>
          <span className="field-label">{t("Регион")}</span>
          <select
            aria-label={t("Фильтр по региону")}
            className="eco-select"
            value={zone}
            onChange={(e) => setZone(e.target.value)}
          >
            <option value="all">{t("Все регионы")}</option>
            {zones.map((z) => (
              <option key={z} value={z}>
                {z}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="field-label">{t("Сортировка")}</span>
          <select
            aria-label={t("Сортировка городов")}
            className="eco-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="name">{t("По названию")}</option>
            <option value="region">{t("По региону")}</option>
            <option value="aqi">{t("По AQI")}</option>
          </select>
        </label>
        <div className="segmented">
          <Button
            variant="ghost"
            size="icon"
            title={t("Карточки")}
            aria-label={t("Карточки")}
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
          >
            <LayoutGrid />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            title={t("Таблица")}
            aria-label={t("Таблица")}
            aria-pressed={view === "table"}
            onClick={() => setView("table")}
          >
            <List />
          </Button>
        </div>
      </div>
      <div className="catalog-count">
        <span>
          {t("Найдено городов:")} {filtered.length}
        </span>
        {(query || zone !== "all") && (
          <Button
            variant="link"
            onClick={() => {
              setQuery("");
              setZone("all");
            }}
          >
            {t("Сбросить фильтры")}
          </Button>
        )}
      </div>
      {!filtered.length ? (
        <div className="empty-results">{t("Город не найден. Попробуйте другое название или регион.")}</div>
      ) : view === "grid" ? (
        <div className="data-grid">
          {filtered.map((city) => (
            <article className="catalog-card" key={city.slug}>
              <img src={city.image} alt={t("Фотография города {name}", { name: city.name })} loading="lazy" />
              <div className="catalog-body">
                <span className="eyebrow">
                  <MapPin size={12} />
                  {city.zone} · {city.region}
                </span>
                <h2>{city.name}</h2>
                <p>{city.description}</p>
                <div className="catalog-metrics">
                  <div>
                    <span>AQI</span>
                    <strong>{valueFor(city.slug, "aqi")}</strong>
                  </div>
                  <div>
                    <span>PM2.5</span>
                    <strong>
                      {valueFor(city.slug, "pm")}
                      <small> {t("мкг/м³")}</small>
                    </strong>
                  </div>
                  <span className="live-meta">{liveFor(city.slug)?.time.replace("T", " ") ?? t("Нет данных")}</span>
                </div>
                <div className="catalog-context">
                  <strong>{t("Экологическая особенность")}</strong>
                  <p>{city.feature}</p>
                </div>
                <Button variant="outline" className="w-full" onClick={() => setDetailSlug(city.slug)}>
                  {t("О городе и экологии")} <ArrowUpRight />
                </Button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="table-wrap">
          <table className="eco-table">
            <thead>
              <tr>
                <th>{t("Город")}</th>
                <th>{t("Регион")}</th>
                <th>AQI</th>
                <th>PM2.5</th>
                <th>PM10</th>
                <th>NO₂</th>
                <th>SO₂</th>
                <th>CO</th>
                <th>{t("Источник / дата")}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.slug}>
                  <td>
                    <Button variant="link" onClick={() => setDetailSlug(c.slug)}>
                      {c.name}
                    </Button>
                  </td>
                  <td>{c.zone}</td>
                  <td>{valueFor(c.slug, "aqi")}</td>
                  <td>{valueFor(c.slug, "pm")}</td>
                  <td>{valueFor(c.slug, "pm10")}</td>
                  <td>{valueFor(c.slug, "no2")}</td>
                  <td>{valueFor(c.slug, "so2")}</td>
                  <td>{valueFor(c.slug, "co")}</td>
                  <td>
                    {liveFor(c.slug) ? (
                      <>
                        Open-Meteo / CAMS
                        <br />
                        {liveFor(c.slug)?.time.replace("T", " ")}
                      </>
                    ) : (
                      t("Нет данных")
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="table-note">
            {t("Все концентрации, включая CO, — мкг/м³. AQI — американская шкала US AQI. Источник: Open-Meteo / CAMS.")}
          </p>
        </div>
      )}
      <section className="content-section">
        <SectionTitle
          title={t("Как читать данные о городе")}
          text={t("Сначала — контекст, затем — проверенные наблюдения. Не сравнивайте города только по одному числу.")}
        />
        <div className="info-grid three-columns">
          {[
            {
              title: t("Проверяйте источник"),
              text: t("Для фактического значения нужны станция, дата и время наблюдения, единицы и методика."),
            },
            {
              title: t("Учитывайте сезон"),
              text: t("Отопительный сезон, пыль, погода и режим движения могут менять концентрации."),
            },
            {
              title: t("Смотрите шире воздуха"),
              text: t("Вода, зелёные зоны, почвы и отходы тоже формируют качество городской среды."),
            },
          ].map((i) => (
            <article className="info-card" key={i.title}>
              <h3>{i.title}</h3>
              <p>{i.text}</p>
            </article>
          ))}
        </div>
        <Button asChild variant="link">
          <Link to="/analytics">
            {t("Сравнить показатели")} <ArrowUpRight />
          </Link>
        </Button>
      </section>
      <PollutantGuide />
      <Dialog
        open={detail !== null}
        onOpenChange={(open) => {
          if (!open) setDetailSlug(null);
        }}
      >
        <DialogContent className="city-dialog">
          {detail && (
            <>
              <img className="detail-photo" src={detail.image} alt={detail.name} />
              <DialogTitle>
                {detail.name}: {t("город и окружающая среда")}
              </DialogTitle>
              <DialogDescription>{detail.description}</DialogDescription>
              <div className="detail-grid">
                {[
                  { title: t("Экологические особенности"), text: detail.feature },
                  { title: t("Возможные источники загрязнения"), text: detail.pollution },
                  { title: t("Основные экологические задачи"), text: detail.issues },
                  { title: t("Зелёные зоны и природа"), text: detail.green },
                ].map((i) => (
                  <section key={i.title}>
                    <h3>{i.title}</h3>
                    <p>{i.text}</p>
                  </section>
                ))}
              </div>
              <div className="detail-callout">
                <strong>{t("Что можно сделать")}</strong>
                <p>{detail.advice}</p>
              </div>
              <p className="section-note">
                {t("Качество воздуха:")} AQI {valueFor(detail.slug, "aqi")}; PM2.5 {valueFor(detail.slug, "pm")}{" "}
                {t("мкг/м³")}.{" "}
                {liveFor(detail.slug)
                  ? `Open-Meteo / CAMS · ${liveFor(detail.slug)?.time.replace("T", " ")}`
                  : t("Нет данных")}
              </p>
              <a className="source-link" href={detail.photoSource} target="_blank" rel="noreferrer">
                {t("Справка о городе и источник фотографии")} <ArrowUpRight size={14} />
              </a>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
