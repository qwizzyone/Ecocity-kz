import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getAirSnapshot } from "@/lib/air-quality.functions";

export const airQualityOptions = queryOptions({
  queryKey: ["air-quality"],
  queryFn: () => getAirSnapshot(),
  staleTime: 10 * 60 * 1000,
  retry: false,
});

export function useAirQuality() {
  return useSuspenseQuery(airQualityOptions);
}
