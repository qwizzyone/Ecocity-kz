import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles, ArrowUpRight, AlertTriangle, CloudSun, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAirQuality } from "@/hooks/use-air-quality";
import { chartSeries } from "@/lib/air-quality";
import { LiveMeta } from "@/components/eco/live-air";
import { PageHeading } from "@/components/eco/shared";
import { ForecastChart } from "@/components/eco/chart";
import { SectionTitle, Methodology } from "@/components/eco/knowledge";
import { pageHead, cities as rawCities } from "@/lib/eco";
import { getLocalizedContent } from "@/lib/eco-localized";
import { usePreferences } from "@/components/eco/preferences";

export const Route = createFileRoute("/ai-forecast")({
  head: () =>
    pageHead(
      "AI-прогноз воздуха",
      "Справочный прогноз качества воздуха Open-Meteo / CAMS на 24 часа, 3 дня и 5 дней для восьми городов Казахстана.",
    ),
  component: Forecast,
});

function Forecast() {
  const { language, t } = usePreferences();
  const { cities, aqiLevel } = getLocalizedContent(language);
  const forecastSlugs = ["astana", "almaty", "shymkent", "karaganda", "aktobe", "atyrau", "ust-kamenogorsk", "pavlodar"];
  const forecastCities = cities.filter((c) => forecastSlugs.includes(c.slug));

  const [citySlug, setCitySlug] = useState("almaty");
  const [period, setPeriod] = useState<"24h" | "3d" | "5d">("3d");
  const [metric, setMetric] = useState<"aqi" | "pm">("aqi");
  const [shown, setShown] = useState({ citySlug: "almaty", period: "3d" as "24h" | "3d" | "5d" });

  const air = useAirQuality();
  const snapshot = air.data?.data ?? null;
  const active = forecastCities.find((c) => c.slug === shown.citySlug) ?? forecastCities[0];
  const rawCityName = rawCities.find((c) => c.slug === active.slug)?.name ?? active.name;
  const live = snapshot?.cities.find((c) => c.name === rawCityName);

  const daysCount = shown.period === "24h" ? 1 : shown.period === "3d" ? 3 : 5;
  const series = chartSeries(live, daysCount)
    .map((point) => ({
      label: point.day,
      value: metric === "aqi" ? point.aqi : point.pm,
    }))
    .filter((p): p is { label: string; value: number } => typeof p.value === "number");

  const currentVal = live ? (metric === "aqi" ? live.current.aqi : live.current.pm) : null;
  const endVal = series.at(-1)?.value ?? null;
  const unit = metric === "aqi" ? "AQI" : t("мкг/м³");
  const diff = currentVal !== null && endVal !== null ? Number((endVal - currentVal).toFixed(1)) : 0;

  return (
    <main className="page-container inner-page fade-in">
      <PageHeading
        eyebrow={t("Атмосферное моделирование")}
        title={t("AI-прогноз качества воздуха")}
        description={t("Модельный прогноз Open-Meteo / CAMS для восьми городов Казахстана с указанием источника, горизонта и ограничений.")}
      >
        <span className="stage-label">
          <Sparkles size={13} />
          Open-Meteo / CAMS
        </span>
      </PageHeading>
      <LiveMeta snapshot={snapshot} onRefresh={() => void air.refetch()} refreshing={air.isFetching} />
      <div className="workspace">
        <aside className="control-panel">
          <h2>{t("Параметры прогноза")}</h2>
          <div className="control-field">
            <label>
              <span className="field-label">{t("Город")}</span>
              <select
                aria-label={t("Город для прогноза")}
                className="eco-select"
                value={citySlug}
                onChange={(e) => setCitySlug(e.target.value)}
              >
                {forecastCities.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="control-field">
            <span className="field-label">{t("Период прогноза")}</span>
            <div className="segmented">
              {[
                ["24h", t("24 часа")],
                ["3d", t("3 дня")],
                ["5d", t("5 дней")],
              ].map(([id, label]) => (
                <Button
                  key={id}
                  variant="ghost"
                  aria-pressed={period === id}
                  onClick={() => setPeriod(id as "24h" | "3d" | "5d")}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
          <div className="control-field">
            <label>
              <span className="field-label">{t("Показатель на графике")}</span>
              <select
                aria-label={t("Показатель на графике")}
                className="eco-select"
                value={metric}
                onChange={(e) => setMetric(e.target.value as "aqi" | "pm")}
              >
                <option value="aqi">{t("AQI — индекс воздуха")}</option>
                <option value="pm">PM2.5 ({t("мкг/м³")})</option>
              </select>
            </label>
          </div>
          <Button className="w-full" onClick={() => setShown({ citySlug, period })}>
            {t("Показать прогноз")}
          </Button>
          <div className="control-note">
            <Wind />
            <h3>
              {active.name} — {t("природный контекст")}
            </h3>
            <p>{active.feature}</p>
          </div>
        </aside>
        <section className="forecast-results">
          <div className="graph-panel">
            <div className="graph-heading">
              <div>
                <h2>
                  {active.name}: {t("прогноз на")}{" "}
                  {shown.period === "24h" ? t("24 часа") : shown.period === "3d" ? t("3 дня") : t("5 дней")}
                </h2>
                <p>
                  {active.zone} · {active.region}
                </p>
              </div>
              <span>
                <CloudSun size={14} />
                Open-Meteo / CAMS
              </span>
            </div>

            <div className="metric-strip">
              <div>
                <small>{t("Текущая оценка")}</small>
                <strong>
                  {currentVal ?? "—"} <span>{unit}</span>
                </strong>
              </div>
              <div>
                <small>{t("Конец прогноза")}</small>
                <strong>
                  {endVal ?? "—"} <span>{unit}</span>
                </strong>
              </div>
              <div>
                <small>{t("Статус данных")}</small>
                <strong className="small-value">{live ? "Open-Meteo / CAMS" : t("Нет данных")}</strong>
              </div>
            </div>

            <ForecastChart series={series} unit={unit} metric={metric} />

            <div className="analysis-summary">
              <h3>{t("Интерпретация прогноза")}</h3>
              <p>
                {live
                  ? `${t("Расчёт Open-Meteo / CAMS для города")} ${active.name}: ${
                      Math.abs(diff) < 3
                        ? t("существенных колебаний по модели не ожидается.")
                        : diff > 0
                          ? `${t("модель показывает рост на")} ${diff} ${unit}.`
                          : `${t("модель показывает снижение на")} ${Math.abs(diff)} ${unit}.`
                    }`
                  : t("Модельный ряд временно недоступен.")}
              </p>
              <p style={{ marginTop: "8px" }}>
                <strong>{t("Рекомендации для жителей")}: </strong>
                {live
                  ? `${t("Категория")}: ${aqiLevel(live.current.aqi).label.toLowerCase()}. ${active.advice}`
                  : active.advice}
              </p>
            </div>
          </div>
        </section>
      </div>
      <section className="content-section">
        <SectionTitle
          title={t("Ограничения прогноза и важные уточнения")}
          text={t("Модели помогают планировать день, но не заменяют официальные предупреждения служб.")}
        />
        <div className="risk-notice">
          <AlertTriangle />
          <div>
            <h3>{t("Почему расчёт может отличаться от фактических наблюдений")}</h3>
            <p>
              {t("Погода, резкая смена ветра, локальные выбросы, плотность движения и работа станций влияют на показатели. Сверяйте расчёт с официальными сводками и самочувствием.")}
            </p>
          </div>
        </div>
        <div className="route-cta" style={{ marginTop: "20px" }}>
          <Button asChild variant="outline">
            <Link to="/analytics">
              {t("Открыть аналитику и сравнение")} <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/eco-assistant">
              {t("Спросить EcoAssistant")} <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <Methodology />
    </main>
  );
}
