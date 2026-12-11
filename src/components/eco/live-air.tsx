import { RefreshCw, Satellite } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAirQuality } from "@/hooks/use-air-quality";
import { aqiLevel, liveSource, type AirSnapshot } from "@/lib/air-quality";
import { ComparisonChart } from "./chart";

function formatTime(iso: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso.replace("T", " ") : d.toLocaleString("ru-RU", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Almaty" });
}

export function LiveMeta({ snapshot, onRefresh, refreshing }: { snapshot: AirSnapshot | null; onRefresh: () => void; refreshing: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="live-meta">
        <Satellite size={14} className="mr-1 inline" />
        Источник: <a href="https://open-meteo.com/en/docs/air-quality-api" target="_blank" rel="noreferrer" className="underline">Open-Meteo / CAMS</a> · Обновлено: {snapshot ? formatTime(snapshot.fetchedAt) : "—"} (UTC+5)
      </span>
      <Button variant="outline" size="sm" onClick={onRefresh} disabled={refreshing}>
        <RefreshCw className={refreshing ? "animate-spin" : ""} /> Обновить данные
      </Button>
    </div>
  );
}

export function LiveAirPanel({ title = "Качество воздуха сейчас", withChart = false }: { title?: string; withChart?: boolean }) {
  const query = useAirQuality();
  const snapshot = query.data?.data ?? null;
  const error = query.data?.error ?? (query.isError ? "Не удалось загрузить данные" : null);
  return (
    <section className="live-panel" aria-label={title}>
      <div className="live-head">
        <div>
          <h2>{title}</h2>
          <p className="live-meta">{liveSource} · US AQI и концентрации в мкг/м³</p>
        </div>
        <LiveMeta snapshot={snapshot} onRefresh={() => void query.refetch()} refreshing={query.isFetching} />
      </div>
      {query.isPending && <p className="live-meta">Загружаем актуальные показатели…</p>}
      {error && <p className="live-meta">{error}. Попробуйте обновить данные.</p>}
      {snapshot && (
        <>
          {withChart && (
            <div className="mb-6">
              <h3 className="mb-2 font-semibold">AQI по городам</h3>
              <ComparisonChart metric="aqi" data={snapshot.cities.map((c) => ({ name: c.name, ...c.current }))} />
            </div>
          )}
          <div className="live-grid">
            {snapshot.cities.map((c) => {
              const level = aqiLevel(c.current.aqi);
              return (
                <article className="live-card" key={c.name}>
                  <h3 className="truncate">{c.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="live-aqi">{c.current.aqi ?? "—"}</span>
                    <span className="live-meta">AQI</span>
                  </div>
                  <span className="live-tone" data-tone={level.tone}>{level.label}</span>
                  <dl>
                    <div><dt>PM2.5</dt><dd>{c.current.pm ?? "—"}</dd></div>
                    <div><dt>PM10</dt><dd>{c.current.pm10 ?? "—"}</dd></div>
                    <div><dt>CO</dt><dd>{c.current.co ?? "—"}</dd></div>
                    <div><dt>NO₂</dt><dd>{c.current.no2 ?? "—"}</dd></div>
                    <div><dt>SO₂</dt><dd>{c.current.so2 ?? "—"}</dd></div>
                  </dl>
                  <p className="live-meta mt-2">Расчёт: {c.time.replace("T", " ")}</p>
                </article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}

export function LiveSourceStatus() {
  const air = useAirQuality();
  return <><LiveMeta snapshot={air.data?.data ?? null} refreshing={air.isFetching} onRefresh={() => void air.refetch()} />{air.data?.error && <p role="alert" className="live-meta">{air.data.error}</p>}</>;
}
