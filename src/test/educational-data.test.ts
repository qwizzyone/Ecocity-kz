import { describe, expect, it } from "vitest";
import {
  educationalData,
  filterCities,
  forecastPeriods,
  sampleSeries,
  demoAverage,
} from "@/lib/eco";

describe("Environmental data provenance", () => {
  it("identifies all initial city fixtures as educational rather than real measurements", () => {
    expect(educationalData.kind).toBe("educational");
    expect(educationalData.cities).toHaveLength(20);
    expect(
      educationalData.cities.every(
        (city) => city.measuredAt === null && city.source === "Учебный пример",
      ),
    ).toBe(true);
  });
  it("includes each of the twenty requested cities", () => {
    expect(educationalData.cities.map((city) => city.name)).toEqual([
      "Алматы",
      "Астана",
      "Шымкент",
      "Караганда",
      "Актобе",
      "Павлодар",
      "Атырау",
      "Усть-Каменогорск",
      "Семей",
      "Костанай",
      "Кокшетау",
      "Петропавловск",
      "Тараз",
      "Кызылорда",
      "Уральск",
      "Талдыкорган",
      "Туркестан",
      "Жезказган",
      "Темиртау",
      "Экибастуз",
    ]);
  });
  it("filters city names and regions and sorts educational values", () => {
    expect(filterCities("  Астана  ").map((city) => city.name)).toEqual(["Астана"]);
    expect(filterCities("", "Восток").map((city) => city.name)).toEqual([
      "Семей",
      "Усть-Каменогорск",
    ]);
    expect(filterCities("", "Все регионы", "aqi")[0]?.aqi).toBe(42);
  });
  it("offers the requested 24 hour, 3 day and 7 day forecast periods", () => {
    expect(forecastPeriods.map((period) => period.value)).toEqual([1, 3, 7]);
    expect(sampleSeries("Астана", 1).map((row) => row.day)).toEqual([
      "0:00",
      "3:00",
      "6:00",
      "9:00",
      "12:00",
      "15:00",
      "18:00",
      "21:00",
    ]);
    expect(sampleSeries("Астана", 3)).toHaveLength(3);
    expect(sampleSeries("Астана", 7)).toHaveLength(7);
  });
  it("changes the calculated educational comparison when the period changes", () => {
    expect(demoAverage(["Алматы"], "aqi", 7)[0]?.aqi).not.toBe(
      demoAverage(["Алматы"], "aqi", 30)[0]?.aqi,
    );
  });
});
