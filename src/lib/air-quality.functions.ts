import { createServerFn } from "@tanstack/react-start";
import { fetchAirSnapshot } from "./air-quality";

export const getAirSnapshot = createServerFn({ method: "GET" }).handler(async () => {
  try {
    return { data: await fetchAirSnapshot(), error: null };
  } catch (error) {
    console.error("Open-Meteo request failed", error);
    return { data: null, error: "Не удалось загрузить данные Open-Meteo" };
  }
});
