import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BarChart3, Download, Search, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAirQuality } from "@/hooks/use-air-quality";
import { LiveMeta } from "@/components/eco/live-air";
import { PageHeading } from "@/components/eco/shared";
import { CityBars, TrendLine } from "@/components/eco/chart";
import { SectionTitle, PollutantGuide } from "@/components/eco/knowledge";
import { pageHead, cities as rawCities } from "@/lib/eco";
import { getLocalizedContent } from "@/lib/eco-localized";
import { usePreferences } from "@/components/eco/preferences";

export const Route = createFileRoute("/analytics")({
  head: () =>
    pageHead(
      "Аналитика и сравнение",
      "Сравнение городов Казахстана по актуальным индексам AQI, PM2.5, PM10, NO2 и SO2 из Open-Meteo / CAMS.",
    ),
  component: Analytics,
});

function Analytics() {
  const { language, t } = usePreferences();
  const { cities } = getLocalizedContent(language);
  const [selected, setSelected] = useState(["almaty", "astana", "shymkent", "karaganda", "ust-kamenogorsk", "atyrau"]);
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState<"now" | "3d" | "5d">("now");
  const [metric, setMetric] = useState<"aqi" | "pm" | "pm10" | "no2" | "so2">("aqi");
  const [view, setView] = useState<"bar" | "line">("bar");
  const [trendSlug, setTrendSlug] = useState("almaty");

  const air = useAirQuality();
  const snapshot = air.data?.data ?? null;

  const metricLabels: Record<typeof metric, string> = {
    aqi: "AQI",
    pm: `PM2.5 (${t("мкг/м³")})`,
    pm10: `PM10 (${t("мкг/м³")})`,
    no2: `NO₂ (${t("мкг/м³")})`,
    so2: `SO₂ (${t("мкг/м³")})`,
  };
  const metricLabel = metricLabels[metric];

  function rawNameFor(slug: string) {
    return rawCities.find((c) => c.slug === slug)?.name ?? "";
  }

  function liveFor(slug: string) {
    const rawName = rawNameFor(slug);
    return snapshot?.cities.find((c) => c.name === rawName);
  }

  function valueFor(slug: string): number | null {
    const live = liveFor(slug);
    if (!live) return null;
    if (period === "now") return live.current[metric];
    if (metric !== "aqi" && metric !== "pm") return null;
    const points = live.forecast[period];
    if (!points.length) return null;
    const avg = points.reduce((sum, point) => sum + point[metric], 0) / points.length;
    return Number(avg.toFixed(1));
  }

  const visibleCities = cities.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.zone.toLowerCase().includes(search.toLowerCase()),
  );

  const chosen = cities.filter((c) => selected.includes(c.slug));
  const chartRows = chosen
    .map((c) => ({ slug: c.slug, name: c.name, value: valueFor(c.slug) }))
    .filter((row): row is { slug: string; name: string; value: number } => row.value !== null)
    .sort((a, b) => b.value - a.value);

  const validValues = chartRows.map((row) => row.value);
  const average = validValues.length
    ? (validValues.reduce((sum, n) => sum + n, 0) / validValues.length).toFixed(1)
    : "—";

  const trendCity = cities.find((c) => c.slug === trendSlug) ?? cities[0];
  const trendRawName = rawNameFor(trendCity.slug);
  const trendLive = snapshot?.cities.find((c) => c.name === trendRawName);
  const trendSeries =
    period !== "now" && (metric === "aqi" || metric === "pm")
      ? (trendLive?.forecast[period] ?? []).map((point) => ({
          label: point.label,
          value: point[metric],
        }))
      : [];

  function toggle(slug: string) {
    setSelected((prev) => (prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]));
  }

  function exportCsv() {
    const periodLabel = period === "now" ? t("Сейчас") : period === "3d" ? t("Прогноз на 3 дня") : t("Прогноз на 5 дней");
    const rows = [
      [t("Город"), t("Регион"), t("Показатель"), t("Период"), metricLabel, t("Источник / дата")],
      ...chosen.map((c) => {
        const live = liveFor(c.slug);
        const value = valueFor(c.slug);
        return [
          c.name,
          c.zone,
          metric.toUpperCase(),
          periodLabel,
          value ?? t("Нет данных"),
          live ? `Open-Meteo / CAMS (${live.time})` : t("Нет данных"),
        ];
      }),
    ];
    const csv = "\uFEFF" + rows.map((row) => row.join(";")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `ecocity-kz-${metric}-${period}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
  return (
    <main className="page-container inner-page fade-in">
      <PageHeading
        eyebrow={t("Сравнение данных")}
        title={t("Аналитика и сравнение городов")}
        description={t("Выберите города и показатель, чтобы увидеть актуальные значения или модельный прогноз и выгрузить таблицу в CSV.")}
      >
        <span className="stage-label">
          <BarChart3 size={13} />
          Open-Meteo / CAMS
        </span>
      </PageHeading>
      <LiveMeta snapshot={snapshot} onRefresh={() => void air.refetch()} refreshing={air.isFetching} />
      <div className="workspace">
        <aside className="control-panel">
          <h2>{t("Города для сравнения")}</h2>
          <div className="search-field compact-search">
            <Search />
            <input
              aria-label={t("Найти город для сравнения")}
              placeholder={t("Поиск города…")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="selection-actions">
            <Button variant="link" size="sm" onClick={() => setSelected(cities.map((c) => c.slug))}>
              {t("Выбрать все")}
            </Button>
            <Button variant="link" size="sm" onClick={() => setSelected([])}>
              {t("Снять выбор")}
            </Button>
          </div>
          <div className="city-checkboxes">
            {visibleCities.map((c) => (
              <label key={c.slug} className="checkbox-row">
                <input type="checkbox" checked={selected.includes(c.slug)} onChange={() => toggle(c.slug)} />
                <span>{c.name}</span>
              </label>
            ))}
          </div>
        </aside>
        <section className="analytics-results">
          <div className="graph-panel">
            <div className="graph-heading">
              <div className="period-buttons">
                {[
                  ["now", t("Сейчас")],
                  ["3d", t("Прогноз на 3 дня")],
                  ["5d", t("Прогноз на 5 дней")],
                ].map(([id, label]) => (
                  <Button
                    key={id}
                    variant={period === id ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      const next = id as "now" | "3d" | "5d";
                      setPeriod(next);
                      if (next !== "now" && metric !== "aqi" && metric !== "pm") setMetric("aqi");
                    }}
                  >
                    {label}
                  </Button>
                ))}
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                <select
                  aria-label={t("Загрязняющее вещество")}
                  className="eco-select"
                  style={{ width: "auto", minWidth: "155px" }}
                  value={metric}
                  onChange={(e) => setMetric(e.target.value as typeof metric)}
                >
                  <option value="aqi">{t("AQI — индекс")}</option>
                  <option value="pm">PM2.5</option>
                  <option value="pm10" disabled={period !== "now"}>
                    PM10
                  </option>
                  <option value="no2" disabled={period !== "now"}>
                    NO₂
                  </option>
                  <option value="so2" disabled={period !== "now"}>
                    SO₂
                  </option>
                </select>
                <div className="segmented">
                  <Button variant="ghost" aria-pressed={view === "bar"} onClick={() => setView("bar")}>
                    {t("Сравнение")}
                  </Button>
                  <Button
                    variant="ghost"
                    aria-pressed={view === "line"}
                    disabled={period === "now"}
                    onClick={() => setView("line")}
                  >
                    {t("Динамика")}
                  </Button>
                </div>
                <Button variant="outline" size="sm" onClick={exportCsv} disabled={!chosen.length}>
                  <Download size={15} />
                  {t("Скачать CSV")}
                </Button>
              </div>
            </div>

            <div className="analytics-stats">
              <div>
                <span>{t("Выбрано городов")}</span>
                <strong>{chosen.length}</strong>
              </div>
              <div>
                <span>{t("Период")}</span>
                <strong>{period === "now" ? t("Сейчас") : period === "3d" ? `3 ${t("дней")}` : `5 ${t("дней")}`}</strong>
              </div>
              <div>
                <span>{t("Среднее значение")}</span>
                <strong>
                  {average} <small>{metric === "aqi" ? "AQI" : t("мкг/м³")}</small>
                </strong>
              </div>
            </div>

            {view === "bar" || period === "now" ? (
              <CityBars rows={chartRows} metric={metric} />
            ) : (
              <div>
                <div className="trend-city-select">
                  <label>
                    <span className="field-label">{t("Город на графике динамики")}</span>
                    <select className="eco-select" value={trendSlug} onChange={(e) => setTrendSlug(e.target.value)}>
                      {cities.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <TrendLine series={trendSeries} unit={metric === "aqi" ? "AQI" : t("мкг/м³")} metric={metric} />
              </div>
            )}

            <div className="analysis-summary">
              <h3>
                <TrendingUp size={15} style={{ display: "inline", marginRight: "6px", verticalAlign: "-2px" }} />
                {t("Краткий вывод")}
              </h3>
              <p>
                {chartRows.length
                  ? `${t("Наибольшее значение")} (${chartRows[0].name}: ${chartRows[0].value}) ${t("отмечается выше среднего уровня выбранной группы")} (${average}). ${t("Показатель")}: ${metricLabel}.`
                  : t("Выберите хотя бы один город с доступными данными Open-Meteo / CAMS.")}
              </p>
            </div>
          </div>

          <div className="table-wrap" style={{ marginTop: "24px" }}>
            <table className="eco-table">
              <thead>
                <tr>
                  <th>{t("Город")}</th>
                  <th>{t("Регион")}</th>
                  <th>{metricLabel}</th>
                  <th>{t("Период")}</th>
                  <th>{t("Источник / дата")}</th>
                </tr>
              </thead>
              <tbody>
                {chosen.map((c) => {
                  const live = liveFor(c.slug);
                  const value = valueFor(c.slug);
                  return (
                    <tr key={c.slug}>
                      <td>
                        <strong>{c.name}</strong>
                      </td>
                      <td>{c.zone}</td>
                      <td>{value ?? t("Нет данных")}</td>
                      <td>
                        {period === "now"
                          ? t("сейчас")
                          : period === "3d"
                            ? `3 ${t("дней")}`
                            : `5 ${t("дней")}`}
                      </td>
                      <td>{live ? `Open-Meteo / CAMS · ${live.time.replace("T", " ")}` : t("Нет данных")}</td>
                    </tr>
                  );
                })}
                {!chosen.length && (
                  <tr>
                    <td colSpan={5}>{t("Нет данных для сравнения.")}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
      <section className="content-section">
        <SectionTitle
          title={t("Справочник показателей")}
          text={t("Для корректного сравнения важно понимать, какой показатель и за какой период выбран.")}
        />
        <PollutantGuide />
      </section>
    </main>
  );
}
