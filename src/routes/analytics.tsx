import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChartNoAxesCombined, Search, Leaf, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/eco/shared";
import { SectionTitle, Factors, EcoIcon } from "@/components/eco/knowledge";
import { ComparisonChart, TrendChart } from "@/components/eco/chart";
import { cities, pageHead } from "@/lib/eco";
import { useAirQuality } from "@/hooks/use-air-quality";
import { LiveMeta } from "@/components/eco/live-air";
import { liveCities, periodAverage, chartSeries } from "@/lib/air-quality";
import { downloadBlob } from "@/lib/download";
import { buildAnalyticsCsv } from "@/lib/eco";
import { type Metric, pollutants } from "@/lib/eco-content";
import { localizeCity, localizedMetricInfo } from "@/lib/eco-localized";
import { usePreferences } from "@/components/eco/preferences";
export const Route = createFileRoute("/analytics")({
head: () =>
pageHead(
"Аналитика",
"Актуальные показатели восьми городов Казахстана и сравнение прогнозов Open-Meteo / CAMS.",
),
component: Analytics,
});
function Analytics() {
const { language, t } = usePreferences();
const [selected, setSelected] = useState<string[]>(["Алматы", "Астана", "Шымкент"]);
const [metric, setMetric] = useState("aqi");
const [view, setView] = useState<"comparison" | "trend">("comparison");
const [period, setPeriod] = useState(3);
const [query, setQuery] = useState("");
const [trendCity, setTrendCity] = useState("Алматы");
const getCityName = (rawName: string) => {
const profile = cities.find((c) => c.name === rawName);
return profile ? localizeCity(profile, language).name : t(rawName);
};
const getCityRegion = (rawName: string) => {
const profile = cities.find((c) => c.name === rawName);
return profile ? localizeCity(profile, language).region : t("Казахстан");
};
const air = useAirQuality();
const snapshot = air.data?.data ?? null;
const available = snapshot?.cities ?? [];
const filtered = available
.filter((c) => selected.includes(c.name))
.map((c) => ({ rawName: c.name, name: getCityName(c.name), ...periodAverage(c, period) }));
const info = localizedMetricInfo(metric, language);
const currentTrend = selected.includes(trendCity) ? trendCity : selected[0];
const currentTrendLabel = currentTrend ? getCityName(currentTrend) : t("Город не выбран");
const values = filtered.map((c) => c[metric]).filter((v): v is number => v !== null);
const avg = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
return (

<PageHeading
eyebrow={t("От данных к пониманию")}
title={t("Аналитика")}
description={t("Сравнивайте города по одинаковым показателям, меняйте период и исследуйте динамику. Полезные пояснения помогут не делать поспешных выводов.")}
>


Open-Meteo / CAMS


<LiveMeta snapshot={snapshot} onRefresh={() => void air.refetch()} refreshing={air.isFetching} />
{air.data?.error && (
{t(air.data.error)}. {t("Попробуйте обновить данные.")}
)}


{t("Города для сравнения")}


<input
aria-label={t("Найти город для сравнения")}
value={query}
onChange={(e) => setQuery(e.target.value)}
placeholder={t("Поиск города…")}
/>


{liveCities
.filter((c) => {
const q = query.toLowerCase();
return c.name.toLowerCase().includes(q) || getCityName(c.name).toLowerCase().includes(q);
})
.map((c) => (
))}


<Button variant="link" onClick={() => setSelected(liveCities.map((c) => c.name))}>
{t("Выбрать все")}

<Button variant="link" onClick={() => setSelected([])} disabled={!selected.length}>
{t("Снять выбор")}


{t("Период анализа")}
<select
id="analytics-period"
className="eco-select"
value={period}
onChange={(e) => setPeriod(Number(e.target.value))}
>
{t("Сейчас")}
{t("Прогноз на 3 дня")}
{t("Прогноз на 5 дней")}


{t("Загрязняющее вещество")}
<select
id="analytics-metric"
className="eco-select"
value={metric}
onChange={(e) => setMetric(e.target.value as Metric)}
>
{t("AQI — индекс")}
{pollutants.map((p) => (

{p.symbol}

))}




{t("Сравнение без рейтинга")}
{t("Сравнивайте одинаковые периоды и вещества. CAMS рассчитывает качество воздуха по модели; значения не заменяют наблюдения местных станций.")}
<Button
variant="ghost"
aria-pressed={view === "comparison"}
onClick={() => setView("comparison")}
>
{t("Сравнение")}

<Button
variant="ghost"
aria-pressed={view === "trend"}
onClick={() => setView("trend")}
>
{t("Динамика")}



<Button
variant="ghost"
aria-pressed={metric === "aqi"}
onClick={() => setMetric("aqi")}
>
AQI

<Button
variant="ghost"
aria-pressed={metric === "pm"}
onClick={() => setMetric("pm")}
>
PM2.5



<Button
variant="outline"
disabled={!values.length}
onClick={() => {
const csv = buildAnalyticsCsv(
filtered
.filter((c) => c[metric] !== null)
.map((c) => ({
name: c.name,
zone: getCityRegion(c.rawName),
average: c[metric] ?? 0,
})),
{
city: t("Город"),
region: t("Регион"),
pollutant: t("Показатель"),
period: t("Период"),
average: t("Среднее значение"),
pollutantName: info.symbol,
periodName: period === 1 ? t("Сейчас") : t("{days} дней прогноза", { days: period }),
},
);
downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8" }), "ecocity-air-quality.csv");
}}
>
 {t("Скачать CSV")}



{t("Выбрано городов")}
{selected.length}


{t("Среднее значение")}

{values.length ? Number(avg.toFixed(metric === "co" ? 2 : 0)) : "—"}
 {info.unit}



{t("Период")}

{period}
 {t("дней")}


{view === "comparison"
? t("Сравнение городов")
: ${t("Динамика")} · ${currentTrendLabel}}
{info.symbol} · {info.unit} · {period === 1 ? t("сейчас") : t("{days} дней прогноза", { days: period })}
Open-Meteo / CAMS


{view === "trend" && selected.length > 0 && (
{t("Город на графике динамики")}
<select
id="trend-city"
className="eco-select"
value={currentTrend}
onChange={(e) => setTrendCity(e.target.value)}
>
{selected.map((n) => (

{getCityName(n)}

))}


)}
{filtered.length ? (
view === "comparison" ? (

 5 ? "wide-chart" : ""}>



) : (
<TrendChart data={chartSeries(available.find((c) => c.name === currentTrend), period)} metric={metric} />
)
) : (


{t("Города не выбраны")}
{t("Нет данных для сравнения.")}
)}
{period === 1
? t("Текущая оценка модели CAMS.")
: t("Средние суточные значения прогноза на {days} дней.", { days: period })}{" "}
{t("US AQI; концентрации — мкг/м³.")}
{t("Краткий вывод")}
{values.length
? t("В выбранном наборе {symbol} меняется от {min} до {max} {unit}. Значения рассчитаны по данным CAMS.", {
symbol: info.symbol,
min: Math.min(...values),
max: Math.max(...values),
unit: info.unit,
})
: t("Для сравнения, выберите хотя бы один город.")}{" "}
{t("Для реальных выводов нужны проверенные наблюдения и оценка полноты данных.")}
<SectionTitle
eyebrow={t("Одинаковые единицы — корректное сравнение")}
title={t("Сравнение городов Казахстана")}
text={t("Текущие значения Open-Meteo / CAMS по всем основным веществам. Индекс AQI не измеряется в единицах концентрации.")}
/>
{pollutants.map((p) => (
))}
{available
.filter((c) => selected.includes(c.name))
.map((c) => (
{pollutants.map((p) => (
))}
))}

{t("Город")}	AQI	{p.symbol}
{localizedMetricInfo(p.key, language).unit}
	{t("Источник / дата")}
{getCityName(c.name)}
	{c.current.aqi ?? "—"}	{c.current[p.key] ?? "—"}	Open-Meteo / CAMS
{c.time.replace("T", " ")}

{!selected.length && {t("Города не выбраны")}}
{t("Таблица содержит текущие значения, график — выбранный период. Все концентрации, включая CO, указаны в мкг/м³.")}
<SectionTitle
title={t("Диаграммы основных загрязняющих веществ")}
text={t("Отдельная шкала для каждого вещества — чтобы не складывать несопоставимые значения.")}
/>

{pollutants
.filter((p) => ["pm", "no2", "co"].includes(p.key))
.map((p) => {
const pInfo = localizedMetricInfo(p.key, language);
return (
{pInfo.symbol}
{pInfo.title} · {pInfo.unit}
{selected.length ? (
<ComparisonChart data={filtered.slice(0, 5)} metric={p.key} />
) : (
{t("Нет выбранных городов.")}
)}
{period === 1
? t("Текущая оценка модели CAMS.")
: t("Средние суточные значения прогноза на {days} дней.", { days: period })}{" "}
{t("US AQI; концентрации — мкг/м³.")}
);
})}
<SectionTitle
title={t("Главные экологические наблюдения")}
text={t("Общие закономерности качества воздуха в городах.")}
/>

{[
{
icon: "weather",
title: t("Один день — не вся история"),
text: t("Погода может заметно изменить концентрации. Для выводов о тенденции нужны длительные ряды наблюдений."),
},
{
icon: "wind",
title: t("Разные вещества — разные источники"),
text: t("PM2.5 и NO₂ могут вести себя по-разному. Сравнение каждого вещества помогает сформулировать гипотезу."),
},
{
icon: "tree",
title: t("Среднее не описывает каждый район"),
text: t("У дороги и в парке условия могут различаться. Важны положение станции и охват сети наблюдения."),
},
].map((i) => (




{i.title}
{i.text}
))}



);
}