import almaty from "@/assets/almaty.jpg.asset.json";
import astana from "@/assets/astana.jpg.asset.json";
import nature from "@/assets/nature.jpg.asset.json";
import { cityProfiles, type Metric } from "./eco-content";
import { cityPhotos } from "./eco-media";

export const photos = { almaty: almaty.url, astana: astana.url, nature: nature.url };
export const navigation = [
  { to: "/", label: "Главная" },
  { to: "/eco-data", label: "Данные о городах" },
  { to: "/ai-forecast", label: "AI-прогноз" },
  { to: "/analytics", label: "Аналитика" },
  { to: "/eco-assistant", label: "EcoAssistant" },
  { to: "/ecology", label: "Экология Казахстана" },
] as const;
export const cities = cityProfiles.map((profile, index) => {
  const original = [
    { aqi: 86, pm: 28 },
    { aqi: 42, pm: 12 },
    { aqi: 63, pm: 19 },
    { aqi: 94, pm: 32 },
    { aqi: 54, pm: 16 },
    { aqi: 78, pm: 24 },
  ][index];
  const aqi = original?.aqi ?? 45 + ((index * 13) % 55);
  const pm = original?.pm ?? 12 + ((index * 7) % 24);
  return {
    ...profile,
    image: cityPhotos[profile.slug] ?? photos.nature,
    aqi,
    pm,
    pm10: pm * 2 + 4,
    no2: 14 + (index % 7) * 4,
    so2: 5 + (index % 5) * 3,
    co: Number((0.4 + (index % 6) * 0.15).toFixed(2)),
    measuredAt: null,
    source: "Учебный пример",
    photoSource: `https://en.wikipedia.org/wiki/${({ oskemen: "Oskemen", oral: "Oral,_Kazakhstan", petropavl: "Petropavl", turkistan: "Turkistan_(city)" } as Record<string, string>)[profile.slug] ?? profile.slug.charAt(0).toUpperCase() + profile.slug.slice(1)}`,
  };
});
export type City = (typeof cities)[number];
export function filterCities(query = "", zone = "Все регионы", sort = "name") {
  return cities
    .filter(
      (city) =>
        city.name.toLocaleLowerCase("ru").includes(query.trim().toLocaleLowerCase("ru")) &&
        (zone === "Все регионы" || city.zone === zone),
    )
    .sort((a, b) =>
      sort === "aqi"
        ? a.aqi - b.aqi
        : sort === "region"
          ? a.zone.localeCompare(b.zone, "ru")
          : a.name.localeCompare(b.name, "ru"),
    );
}
export const forecastPeriods = [
  { value: 1, label: "24 часа" },
  { value: 3, label: "3 дня" },
  { value: 7, label: "7 дней" },
] as const;
export const educationalData = {
  kind: "educational",
  label: "Учебные данные · не реальные измерения",
  cities,
} as const;
export function pageHead(title: string, description: string, image?: string) {
  return {
    meta: [
      { title: `${title} — EcoCity KZ` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — EcoCity KZ` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith("https://") ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
    ],
  };
}
export function sampleSeries(cityName: string, days = 7) {
  const city = cities.find((item) => item.name === cityName);
  const baseline = city ?? { aqi: 60, pm: 18, pm10: 40, no2: 22, so2: 8, co: 0.6 };
  return Array.from({ length: days === 1 ? 8 : days }, (_, index) => {
    const factor = 1 + Math.sin(index * 1.2) * 0.13 - index * 0.013;
    return {
      day: days === 1 ? `${index * 3}:00` : `День ${index + 1}`,
      aqi: Math.round(baseline.aqi * factor),
      pm: Math.round(baseline.pm * factor),
      pm10: Math.round(baseline.pm10 * factor),
      no2: Math.round(baseline.no2 * factor),
      so2: Math.round(baseline.so2 * factor),
      co: Number((baseline.co * factor).toFixed(2)),
    };
  });
}
export function demoAverage(cityNames: string[], metric: Metric, days: number) {
  return cities
    .filter((city) => cityNames.includes(city.name))
    .map((city) => {
      const rows = sampleSeries(city.name, days);
      const average = rows.reduce((total, row) => total + row[metric], 0) / rows.length;
      return { ...city, [metric]: Number(average.toFixed(metric === "co" ? 2 : 0)) };
    });
}

export function prioritizeFavorites<T extends { slug: string }>(items: T[], favorites: string[]) {
  const saved = new Set(favorites);
  return [...items].sort((a, b) => Number(saved.has(b.slug)) - Number(saved.has(a.slug)));
}

export function escapeCsvCell(value: string | number) {
  const text = String(value);
  return /[",\n\r;]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function buildAnalyticsCsv(
  rows: { name: string; zone: string; average: number }[],
  options: { city: string; region: string; pollutant: string; period: string; average: string; pollutantName: string; periodName: string },
) {
  const header = [options.city, options.region, options.pollutant, options.period, options.average];
  const lines = rows.map((row) => [
    row.name,
    row.zone,
    options.pollutantName,
    options.periodName,
    row.average,
  ]);
  return `\uFEFF${[header, ...lines].map((line) => line.map(escapeCsvCell).join(",")).join("\r\n")}`;
}
