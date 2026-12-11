import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
Sparkles,
ArrowRight,
Leaf,
ShieldAlert,
Database,
CloudSun,
ChartNoAxesCombined,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/eco/shared";
import { SectionTitle, EcoIcon, PollutantGuide } from "@/components/eco/knowledge";
import { TrendChart } from "@/components/eco/chart";
import { cities, pageHead } from "@/lib/eco";
import { useAirQuality } from "@/hooks/use-air-quality";
import { LiveMeta } from "@/components/eco/live-air";
import { liveCities, chartSeries } from "@/lib/air-quality";
import { type Metric, pollutants } from "@/lib/eco-content";
import { localizeCity, localizedMetricInfo } from "@/lib/eco-localized";
import { usePreferences } from "@/components/eco/preferences";
export const Route = createFileRoute("/ai-forecast")({
head: () =>
pageHead(
"AI-прогноз",
"Текущая оценка качества воздуха и модельный прогноз Open-Meteo / CAMS для городов Казахстана.",
),
component: Forecast,
});
function Forecast() {
const { language, t } = usePreferences();
const [city, setCity] = useState("Алматы");
const [days, setDays] = useState(3);
const [shown, setShown] = useState(true);
const [metric, setMetric] = useState("aqi");
const getCityName = (rawName: string) => {
const profile = cities.find((c) => c.name === rawName);
return profile ? localizeCity(profile, language).name : t(rawName);
};
const rawCurrent = cities.find((c) => c.name === city);
const current = rawCurrent ? localizeCity(rawCurrent, language) : undefined;
const cityName = current?.name ?? t(city);
const air = useAirQuality();
const snapshot = air.data?.data ?? null;
const live = snapshot?.cities.find((c) => c.name === city);
const data = chartSeries(live, days);
const forecastPeriods = [
{ value: 1, label: t("24 часа") },
{ value: 3, label: t("3 дня") },
{ value: 5, label: t("5 дней") },
];
const last = data.at(-1);
const info = localizedMetricInfo(metric, language);
return (

<PageHeading
eyebrow={t("Взгляд в будущее")}
title={t("AI-прогноз")}
description={t("Текущая оценка воздуха и прогноз на ближайшие дни. Источник — атмосферная модель CAMS, доступная через Open-Meteo.")}
>


{t("Модельный прогноз CAMS")}


<LiveMeta snapshot={snapshot} onRefresh={() => void air.refetch()} refreshing={air.isFetching} />
{air.data?.error && (
{t(air.data.error)}. {t("Попробуйте обновить данные.")}
)}


{t("Параметры прогноза")}
{t("Город")}
<select
id="forecast-city"
className="eco-select"
value={city}
onChange={(e) => {
setCity(e.target.value);
setShown(false);
}}
>
{liveCities.map((c) => (

{getCityName(c.name)}

))}



{t("Период прогноза")}

{forecastPeriods.map((p) => (
<Button
key={p.value}
variant={days === p.value ? "default" : "outline"}
aria-pressed={days === p.value}
onClick={() => {
setDays(p.value);
setShown(false);
}}
>
{p.label}

))}


{t("Показатель на графике")}
<select
id="forecast-metric"
className="eco-select"
value={metric}
onChange={(e) => setMetric(e.target.value as Metric)}
>
{t("AQI — индекс воздуха")}
{pollutants.map((p) => {
const pInfo = localizedMetricInfo(p.key, language);
return (

{pInfo.symbol} — {pInfo.title}

);
})}


<Button className="w-full" onClick={() => setShown(true)}>
{t("Показать прогноз")} 




{cityName}: {t("природный контекст")}
{current?.feature}
{t("Динамика")} · {info.symbol}
{cityName} · {forecastPeriods.find((p) => p.value === days)?.label} · Open-Meteo / CAMS
{info.unit}


{shown ? (
<>


{t("Текущая оценка")}

{live?.current[metric] ?? "—"} {info.symbol}



{t("Конец прогноза")}

{last?.[metric] ?? "—"} {info.symbol}



{t("Статус данных")}
CAMS



</>
) : (


{t("Выберите параметры прогноза")}
{t("Нажмите «Показать прогноз», чтобы увидеть динамику выбранного показателя.")}
)}
{t("CAMS предоставляет прогноз до 5 дней. Линия показывает прогноз, а текущая оценка приведена отдельно выше. Время — местное (UTC+5), концентрации — мкг/м³.")}
{pollutants.map((p) => {
const pInfo = localizedMetricInfo(p.key, language);
return (

{pInfo.symbol}

{live?.current[p.key] ?? "—"} {pInfo.unit}
{pInfo.title}
{t("Сейчас")} · {live?.time.replace("T", " ") ?? "—"}


);
})}


<SectionTitle
title={t("Что показывает прогноз?")}
text={t("CAMS рассчитывает атмосферные процессы. Прогноз является оценкой будущего, а не гарантией точных концентраций.")}
/>

{[
{
icon: "wind",
title: t("Изменение концентраций"),
text: t("Линия показывает, как значения одного загрязнителя могут меняться с течением времени."),
},
{
icon: "weather",
title: t("Возможные сценарии"),
text: t("Настоящая модель учитывает неопределённость: прогноз не равен гарантированному будущему."),
},
{
icon: "leaf",
title: t("Контекст для жителей"),
text: t("Общие рекомендации помогают понимать риски, но для действий нужны актуальные сообщения служб."),
},
].map((i) => (




{i.title}
{i.text}
))}
<SectionTitle
eyebrow={t("От наблюдений к модели")}
title={t("Как работает AI-прогноз?")}
text={t("Open-Meteo передаёт результаты атмосферной модели Copernicus CAMS. Это не отдельно обученная AI-модель EcoCity KZ.")}
/>

{[
{
Icon: Database,
n: "01",
title: t("История измерений"),
text: t("Наблюдения за концентрациями, временем и расположением станций."),
},
{
Icon: CloudSun,
n: "02",
title: t("Погода и город"),
text: t("Ветер, осадки, температура, рельеф, сезон и режим городских источников."),
},
{
Icon: ChartNoAxesCombined,
n: "03",
title: t("Обучение и проверка"),
text: t("Модель ищет закономерности и проверяется на данных, которых не видела при обучении."),
},
{
Icon: ShieldAlert,
n: "04",
title: t("Неопределённость"),
text: t("Результат должен сопровождаться оценкой ошибки, ограничениями и датой расчёта."),
},
].map((i) => (

{i.n}
<i.Icon strokeWidth={1.4} />
{i.title}
{i.text}
))}
<SectionTitle
title={${t("Рекомендации для жителей")} · ${cityName}}
text={t("Общие экологические советы для жителей города.")}
/>



{t("Начните с особенностей своего города")}
{current?.description}
{current?.advice}
{t("Перед прогулкой изучайте актуальные наблюдения и сообщения местных служб. Не оценивайте воздух только по запаху или видимости.")}
{t("По возможности выбирайте общественный транспорт и маршруты вдали от загруженных магистралей.")}
{t("Возможные риски — не текущие предупреждения")}
{t("Безветрие, инверсии, пыль и отопительный сезон могут влиять на воздух. Прогноз имеет ограничения и не заменяет предупреждений служб. При ухудшении самочувствия ориентируйтесь на рекомендации врача, а при чрезвычайной ситуации — на сообщения официальных служб.")}
);
}