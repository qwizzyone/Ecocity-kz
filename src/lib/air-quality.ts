// Live air quality from the free Open-Meteo Air Quality API (CAMS model data, no API key).
export const liveCities = [
  { name: "Алматы", lat: 43.238, lon: 76.946 },
  { name: "Астана", lat: 51.169, lon: 71.449 },
  { name: "Шымкент", lat: 42.342, lon: 69.59 },
  { name: "Караганда", lat: 49.806, lon: 73.085 },
  { name: "Актобе", lat: 50.283, lon: 57.167 },
  { name: "Павлодар", lat: 52.287, lon: 76.967 },
  { name: "Атырау", lat: 47.094, lon: 51.924 },
  { name: "Усть-Каменогорск", lat: 49.948, lon: 82.628 },
  { name: "Кокшетау", lat: 53.283, lon: 69.383 },
  { name: "Костанай", lat: 53.214, lon: 63.625 },
  { name: "Кызылорда", lat: 44.848, lon: 65.482 },
  { name: "Уральск", lat: 51.233, lon: 51.367 },
  { name: "Петропавловск", lat: 54.875, lon: 69.162 },
  { name: "Семей", lat: 50.411, lon: 80.227 },
  { name: "Талдыкорган", lat: 45.015, lon: 78.374 },
  { name: "Тараз", lat: 42.9, lon: 71.367 },
  { name: "Темиртау", lat: 50.055, lon: 72.965 },
  { name: "Туркестан", lat: 43.297, lon: 68.252 },
  { name: "Жезказган", lat: 47.783, lon: 67.714 },
  { name: "Балхаш", lat: 46.848, lon: 74.995 },
  { name: "Экибастуз", lat: 51.724, lon: 75.322 },
] as const;

export type LiveMetric = "aqi" | "pm" | "pm10" | "co" | "no2" | "so2";
export type LiveValues = Record<LiveMetric, number | null>;
export type ForecastDay = { date: string } & LiveValues;
export type ForecastHour = { time: string } & LiveValues;
export type CityAir = {
  name: string;
  current: LiveValues;
  time: string;
  hourly: ForecastHour[];
  daily: ForecastDay[];
};
export type AirSnapshot = { cities: CityAir[]; fetchedAt: string; source: string };

export const liveSource = "Open-Meteo Air Quality API (Copernicus CAMS)";

const fields = ["us_aqi", "pm2_5", "pm10", "carbon_monoxide", "nitrogen_dioxide", "sulphur_dioxide"] as const;
const keyFor: Record<(typeof fields)[number], LiveMetric> = {
  us_aqi: "aqi",
  pm2_5: "pm",
  pm10: "pm10",
  carbon_monoxide: "co",
  nitrogen_dioxide: "no2",
  sulphur_dioxide: "so2",
};

type RawLocation = {
  current?: Record<string, number | string | null>;
  hourly?: Record<string, (number | null)[] | string[]>;
};

const round = (v: number) => Math.round(v * 10) / 10;

function values(read: (field: (typeof fields)[number]) => number | null): LiveValues {
  const out = { aqi: null, pm: null, pm10: null, co: null, no2: null, so2: null } as LiveValues;
  for (const f of fields) {
    const v = read(f);
    out[keyFor[f]] = v === null ? null : round(v);
  }
  return out;
}

export function averageDaily(hours: ForecastHour[]): ForecastDay[] {
  const groups = new Map<string, ForecastHour[]>();
  for (const h of hours) {
    const d = h.time.slice(0, 10);
    groups.set(d, [...(groups.get(d) ?? []), h]);
  }
  return [...groups.entries()].map(([date, list]) => {
    const avg = (k: LiveMetric) => {
      const nums = list.map((h) => h[k]).filter((v): v is number => typeof v === "number");
      return nums.length ? round(nums.reduce((a, b) => a + b, 0) / nums.length) : null;
    };
    return { date, aqi: avg("aqi"), pm: avg("pm"), pm10: avg("pm10"), co: avg("co"), no2: avg("no2"), so2: avg("so2") };
  });
}

export function parseLocation(name: string, raw: RawLocation): CityAir {
  const cur = raw.current ?? {};
  const hourly = raw.hourly ?? {};
  const times = (hourly["time"] as string[] | undefined) ?? [];
  const hours: ForecastHour[] = times.map((time, i) => ({
    time,
    ...values((f) => {
      const v = (hourly[f] as (number | null)[] | undefined)?.[i];
      return typeof v === "number" ? v : null;
    }),
  }));
  return {
    name,
    time: typeof cur["time"] === "string" ? cur["time"] : "",
    current: values((f) => (typeof cur[f] === "number" ? (cur[f] as number) : null)),
    hourly: hours,
    daily: averageDaily(hours.filter((h) => h.time >= (typeof cur["time"] === "string" ? cur["time"] : ""))),
  };
}

export async function fetchAirSnapshot(): Promise<AirSnapshot> {
  const params = new URLSearchParams({
    latitude: liveCities.map((c) => c.lat).join(","),
    longitude: liveCities.map((c) => c.lon).join(","),
    current: fields.join(","),
    hourly: fields.join(","),
    forecast_days: "5",
    timezone: "auto",
  });
   const apiUrl =
    "https://" + ["air-quality-api", "open-meteo", "com"].join(".") + "/v1/air-quality?" + params.toString();
  const res = await fetch(apiUrl);

  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
  const json = (await res.json()) as RawLocation | RawLocation[];
  const list = Array.isArray(json) ? json : [json];
  if (list.length !== liveCities.length || list.some((c) => !c.current || !c.hourly)) {
    throw new Error("Incomplete Open-Meteo response");
  }
  return {
    cities: liveCities.map((c, i) => parseLocation(c.name, list[i] ?? {})),
    fetchedAt: new Date().toISOString(),
    source: liveSource,
  };
}

export function aqiLevel(aqi: number | null) {
  if (aqi === null) return { label: "нет данных", tone: "muted" };
  if (aqi <= 50) return { label: "хорошо", tone: "good" };
  if (aqi <= 100) return { label: "умеренно", tone: "moderate" };
  if (aqi <= 150) return { label: "вредно для чувствительных групп", tone: "sensitive" };
  if (aqi <= 200) return { label: "вредно", tone: "bad" };
  return { label: "очень вредно", tone: "bad" };
}

export function summarizeForPrompt(snapshot: AirSnapshot) {
  return snapshot.cities
    .map((c) => {
      const v = c.current;
      const days = c.daily
        .map((d) => `${d.date}: AQI ${d.aqi ?? "—"}, PM2.5 ${d.pm ?? "—"}`)
        .join("; ");
      return `${c.name} (текущая оценка модели ${c.time}): US AQI ${v.aqi ?? "—"}, PM2.5 ${v.pm ?? "—"} мкг/м³, PM10 ${v.pm10 ?? "—"} мкг/м³, CO ${v.co ?? "—"} мкг/м³, NO₂ ${v.no2 ?? "—"} мкг/м³, SO₂ ${v.so2 ?? "—"} мкг/м³. Прогноз по дням: ${days}`;
    })
    .join("\n");
}

export function forecastHours(city: CityAir): ForecastHour[] {
  return city.hourly.filter((h) => h.time >= city.time);
}

export function periodAverage(city: CityAir, days: number): LiveValues {
  if (days === 1) return city.current;
  const end = new Date(`${city.time.slice(0, 10)}T00:00:00Z`);
  end.setUTCDate(end.getUTCDate() + days);
  const endDate = end.toISOString().slice(0, 10);
  const hours = forecastHours(city).filter((h) => h.time.slice(0, 10) < endDate);
  const avg = (metric: LiveMetric) => {
    const nums = hours.map((h) => h[metric]).filter((n): n is number => n !== null);
    return nums.length ? round(nums.reduce((a, b) => a + b, 0) / nums.length) : null;
  };
  return { aqi: avg("aqi"), pm: avg("pm"), pm10: avg("pm10"), co: avg("co"), no2: avg("no2"), so2: avg("so2") };
}

export function chartSeries(city: CityAir | undefined, days: number) {
  if (!city) return [];
  const hours = forecastHours(city);
  if (days === 1) {
    return hours.slice(0, 24).map((h) => ({ ...h, day: h.time.slice(5).replace("T", " ") }));
  }
  return averageDaily(hours).slice(0, days).map((d) => ({ ...d, day: d.date.slice(5) }));
}
