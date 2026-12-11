import { RefreshCw, Satellite } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAirQuality } from "@/hooks/use-air-quality";
import { aqiLevel, liveSource, type AirSnapshot } from "@/lib/air-quality";
import { usePreferences } from "./preferences";
import { ComparisonChart } from "./chart";

function formatTime(iso: string, lang: "ru" | "kz" | "en") {
  if (!iso) return "—";
  const d = new Date(iso);
  const locale = lang === "kz" ? "kk-KZ" : lang === "en" ? "en-GB" : "ru-RU";
  return Number.isNaN(d.getTime())
    ? iso.replace("T", " ")
    : d.toLocaleString(locale, { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Almaty" });
}

export function LiveMeta({ snapshot, onRefresh, refreshing }: { snapshot: AirSnapshot | null; onRefresh: () => void; refreshing: boolean }) {
  const { language, t } = usePreferences();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="live-meta">
        <Satellite size={14} className="mr-1 inline" />
        {t("Источник")}: <a href="https://open-meteo.com/en/docs/air-quality-api" target="_blank" rel="noreferrer" className="underline">Open-Meteo / CAMS</a> · {t("Обновлено")}: {snapshot ? formatTime(snapshot.fetchedAt, language) : "—"} (UTC+5)
      </span>
      <Button variant="outline" size="sm" onClick={onRefresh} disabled={refreshing}>
        <RefreshCw className={refreshing ? "animate-spin" : ""} /> {t("Обновить данные")}
      </Button>
    </div>
  );
}

export function LiveAirPanel({ title = "Качество воздуха сейчас", withChart = false }: { title?: string; withChart?: boolean }) {
  const { t } = usePreferences();
  const query = useAirQuality();
  const snapshot = query.data?.data ?? null;
  const error = query.data?.error ?? (query.isError ? t("Не удалось загрузить данные") : null);
  const localizedTitle = t(title);

  return (
    <section className="live-panel" aria-label={localizedTitle}>
      <div className="live-head">
        <div>
          <h2>{localizedTitle}</h2>
          <p className="live-meta">{liveSource} · {t("US AQI и концентрации в мкг/м³")}</p>
        </div>
        <LiveMeta snapshot={snapshot} onRefresh={() => void query.refetch()} refreshing={query.isFetching} />
      </div>
      {query.isPending && <p className="live-meta">{t("Загружаем актуальные показатели…")}</p>}
      {error && <p className="live-meta">{error}. {t("Попробуйте обновить данные.")}</p>}
      {snapshot && (
        <>
          {withChart && (
            <div className="mb-6">
              <h3 className="mb-2 font-semibold">{t("AQI по городам")}</h3>
              <ComparisonChart metric="aqi" rows={snapshot.cities.map((c) => ({ name: t(c.name), ...c.current }))} />
            </div>
          )}
          <div className="live-grid">
            {snapshot.cities.map((c) => {
              const level = aqiLevel(c.current.aqi);
              return (
                <article className="live-card" key={c.name}>
                  <h3 className="truncate">{t(c.name)}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="live-aqi">{c.current.aqi ?? "—"}</span>
                    <span className="live-meta">AQI</span>
                  </div>
                  <span className="live-tone" data-tone={level.tone}>{t(level.label)}</span>
                  <dl>
                    <div><dt>PM2.5</dt><dd>{c.current.pm ?? "—"}</dd></div>
                    <div><dt>PM10</dt><dd>{c.current.pm10 ?? "—"}</dd></div>
                    <div><dt>CO</dt><dd>{c.current.co ?? "—"}</dd></div>
                    <div><dt>NO₂</dt><dd>{c.current.no2 ?? "—"}</dd></div>
                    <div><dt>SO₂</dt><dd>{c.current.so2 ?? "—"}</dd></div>
                  </dl>
                  <p className="live-meta mt-2">{t("Расчёт")}: {c.time.replace("T", " ")}</p>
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
