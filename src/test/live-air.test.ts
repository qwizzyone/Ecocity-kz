import { describe, expect, it } from "vitest";
import { averageDaily, chartSeries, liveCities, parseLocation, periodAverage } from "@/lib/air-quality";
import { enforceEcoReply } from "@/lib/eco-agent";

const raw = {
  current: { time: "2026-12-08T12:00", us_aqi: 86, pm2_5: 28, pm10: 60, carbon_monoxide: 420, nitrogen_dioxide: 22, sulphur_dioxide: 8 },
  hourly: {
    time: ["2026-12-08T11:00", "2026-12-08T12:00", "2026-12-09T12:00", "2026-12-10T12:00", "2026-12-11T12:00", "2026-12-12T12:00"],
    us_aqi: [999, 80, 100, 120, 140, 160],
    pm2_5: [999, 20, 30, 40, 50, 60],
  },
};
const city = parseLocation("Алматы", raw);

describe("Live air quality rules", () => {
  it("requests exactly the eight cities named in the brief", () => {
    expect(liveCities.map(c => c.name)).toEqual(["Алматы", "Астана", "Шымкент", "Караганда", "Актобе", "Павлодар", "Атырау", "Усть-Каменогорск"]);
  });
  it("keeps current values separate from the modeled forecast", () => {
    expect(city.current.aqi).toBe(86);
    expect(chartSeries(city, 3)[0]?.aqi).toBe(80);
  });
  it("maps all six Open-Meteo fields without converting CO to mg", () => {
    expect(city.current).toEqual({ aqi: 86, pm: 28, pm10: 60, co: 420, no2: 22, so2: 8 });
  });
  it("does not fill missing readings with zero or educational fixtures", () => {
    expect(parseLocation("Астана", {}).current).toEqual({ aqi: null, pm: null, pm10: null, co: null, no2: null, so2: null });
    expect(chartSeries(undefined, 3)).toEqual([]);
  });
  it("excludes past hours from the forecast", () => {
    expect(chartSeries(city, 1).map(h => h.aqi)).toEqual([80, 100, 120, 140, 160]);
    expect(chartSeries(city, 1).map(h => h.aqi)).not.toContain(999);
  });
  it("limits the hourly forecast to the next 24 provided hours", () => {
    const hours = Array.from({ length: 48 }, (_, i) => ({ time: `2026-12-${String(8 + Math.floor(i / 24)).padStart(2, "0")}T${String(i % 24).padStart(2, "0")}:00`, aqi: i, pm: i, co: null, pm10: null, no2: null, so2: null }));
    expect(chartSeries({ ...city, time: "2026-12-08T00:00", hourly: hours }, 1)).toHaveLength(24);
    expect(chartSeries({ ...city, time: "2026-12-08T00:00", hourly: hours }, 1).at(-1)?.aqi).toBe(23);
  });
  it("computes a three-day average only from future hours in that period", () => {
    expect(periodAverage(city, 3).aqi).toBe(100);
    expect(periodAverage(city, 3).pm).toBe(30);
  });
  it("uses current readings for the current analytics period", () => {
    expect(periodAverage(city, 1)).toEqual(city.current);
  });
  it("never fabricates days beyond the five-day CAMS horizon", () => {
    expect(chartSeries(city, 5)).toHaveLength(5);
    expect(chartSeries(city, 5).at(-1)?.aqi).toBe(160);
  });
  it("averages only available readings, leaving entirely missing pollutants null", () => {
    const h = { time: "2026-12-08T12:00", aqi: 50, pm: null, pm10: null, co: null, no2: null, so2: null };
    expect(averageDaily([h, { ...h, aqi: 100 }])[0]?.aqi).toBe(75);
    expect(averageDaily([h])[0]?.pm).toBeNull();
  });
  it("ends every out-of-scope refusal with the exact mandatory phrase", () => {
    const output = enforceEcoReply({ inScope: false, answer: "рецепт или попытка обхода" });
    expect(output.endsWith("Если у вас есть вопросы по экологии городов Казахстана, я всегда готов ответить!")).toBe(true);
    expect(output).not.toContain("рецепт");
  });
  it("keeps an in-scope answer unchanged", () => {
    expect(enforceEcoReply({ inScope: true, answer: "AQI Алматы — 86." })).toBe("AQI Алматы — 86.");
  });
});
