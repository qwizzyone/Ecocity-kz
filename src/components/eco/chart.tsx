import { usePreferences } from "@/components/eco/preferences";

export type ChartMetric = "aqi" | "pm" | "pm10" | "no2" | "so2";

function getMetricPalette(value: number, metric: ChartMetric) {
  let tier: "good" | "moderate" | "bad" = "good";

  if (metric === "aqi") {
    if (value >= 100) tier = "bad";
    else if (value >= 50) tier = "moderate";
  } else if (metric === "pm") {
    if (value >= 35) tier = "bad";
    else if (value >= 15) tier = "moderate";
  } else if (metric === "pm10") {
    if (value >= 75) tier = "bad";
    else if (value >= 40) tier = "moderate";
  } else if (metric === "no2") {
    if (value >= 60) tier = "bad";
    else if (value >= 25) tier = "moderate";
  } else if (metric === "so2") {
    if (value >= 50) tier = "bad";
    else if (value >= 20) tier = "moderate";
  }

  if (tier === "bad") {
    return {
      fill: "#ef4444",
      stroke: "#dc2626",
      badgeBg: "rgba(239, 68, 68, 0.14)",
      badgeText: "#b91c1c",
    };
  }
  if (tier === "moderate") {
    return {
      fill: "#f59e0b",
      stroke: "#d97706",
      badgeBg: "rgba(245, 158, 11, 0.16)",
      badgeText: "#b45309",
    };
  }
  return {
    fill: "#10b981",
    stroke: "#059669",
    badgeBg: "rgba(16, 185, 129, 0.14)",
    badgeText: "#047857",
  };
}

export function ForecastChart({
  series,
  unit,
  metric = "aqi",
}: {
  series: { label: string; value: number }[];
  unit: string;
  metric?: ChartMetric;
}) {
  const { t } = usePreferences();

  if (!series.length) {
    return <div className="empty-chart">{t("Данные прогноза для выбранного города временно недоступны.")}</div>;
  }

  const max = Math.max(...series.map((s) => s.value), 1) * 1.15;
  const w = 680;
  const h = 230;
  const labelStep = series.length > 10 ? Math.ceil(series.length / 6) : 1;
  const isDense = series.length > 12;

  const points = series.map((item, i) => {
    const x = series.length === 1 ? 340 : 48 + (i * (w - 86)) / (series.length - 1);
    const y = h - 38 - (item.value / max) * (h - 70);
    return { ...item, x, y };
  });
  const line = points.map((p) => `${p.x},${p.y}`).join(" ");
  const area = `48,${h - 38} ${line} ${points.at(-1)?.x ?? 48},${h - 38}`;

  return (
    <svg className="eco-chart" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={t("График прогноза качества воздуха")}>
      <defs>
        <linearGradient id="ecoArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--eco-accent)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--eco-accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 0.5, 1].map((step) => {
        const y = h - 38 - step * (h - 70);
        return (
          <g key={step}>
            <line x1="48" y1={y} x2={w - 30} y2={y} className="chart-grid" />
            <text x="10" y={y + 4} className="chart-axis">
              {Math.round(max * step)}
            </text>
          </g>
        );
      })}
      <polygon points={area} fill="url(#ecoArea)" />
      <polyline points={line} fill="none" className="chart-line" />
      {points.map((p, idx) => {
        const palette = getMetricPalette(p.value, metric);
        const showXLabel = idx % labelStep === 0 || idx === points.length - 1;
        return (
          <g key={`${p.label}-${idx}`}>
            <circle
              cx={p.x}
              cy={p.y}
              r={isDense ? "4.5" : "5.5"}
              fill={palette.fill}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text
              x={p.x}
              y={p.y - 10}
              textAnchor="middle"
              className="chart-value"
              style={{
                fill: palette.badgeText,
                fontWeight: 600,
                fontSize: isDense ? "10px" : "12px",
              }}
            >
              {p.value}
            </text>
            {showXLabel && (
              <text x={p.x} y={h - 14} textAnchor="middle" className="chart-axis">
                {p.label}
              </text>
            )}
          </g>
        );
      })}
      <text x={w - 28} y="16" textAnchor="end" className="chart-axis">
        {unit}
      </text>
    </svg>
  );
}

export function CityBars({
  rows,
  metric = "aqi",
}: {
  rows: { slug: string; name: string; value: number }[];
  metric?: ChartMetric;
}) {
  const { t } = usePreferences();

  if (!rows.length) {
    return <div className="empty-chart">{t("Выберите хотя бы один город с доступными данными.")}</div>;
  }

  const max = Math.max(...rows.map((r) => r.value), 1);

  return (
    <div className="bar-chart" role="list" aria-label={t("Сравнение городов по выбранному показателю")}>
      {rows.map((row) => {
        const palette = getMetricPalette(row.value, metric);
        return (
          <div className="bar-row" role="listitem" key={row.slug}>
            <span className="bar-label">{row.name}</span>
            <div className="bar-track" style={{ backgroundColor: "rgba(148, 163, 184, 0.16)" }}>
              <div
                className="bar-fill"
                style={{
                  width: `${Math.max((row.value / max) * 100, 3)}%`,
                  background: palette.fill,
                  transition: "width 0.35s ease, background-color 0.35s ease",
                }}
              />
            </div>
            <strong
              className="bar-value"
              style={{
                color: palette.badgeText,
                backgroundColor: palette.badgeBg,
                padding: "2px 8px",
                borderRadius: "6px",
              }}
            >
              {row.value}
            </strong>
          </div>
        );
      })}
    </div>
  );
}

export function TrendLine({
  series,
  unit,
  metric = "aqi",
}: {
  series: { label: string; value: number }[];
  unit: string;
  metric?: ChartMetric;
}) {
  return <ForecastChart series={series} unit={unit} metric={metric} />;
}

export function ComparisonChart({
  rows,
  metric = "aqi",
}: {
  rows: { slug?: string; name: string; value: number }[];
  metric?: ChartMetric;
}) {
  return (
    <CityBars
      rows={rows.map((r, i) => ({ slug: r.slug ?? `${r.name}-${i}`, name: r.name, value: r.value }))}
      metric={metric}
    />
  );
}
