import { localizedMetricInfo } from "@/lib/eco-localized";
import { interpolate, type Language } from "@/lib/i18n";
import { translateUi } from "@/lib/i18n-ui";
import type { Metric } from "@/lib/eco-content";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  LabelList,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";
import { usePreferences } from "./preferences";

function metricLabel(metric: Metric, language: Language) {
  return localizedMetricInfo(metric, language).symbol;
}

const RED = "var(--chart-series)";
const RED_HOVER = "var(--chart-series-hover)";

function ValueLabel(props: { x?: number | string | undefined; y?: number | string | undefined; width?: number | string | undefined; value?: unknown }) {
  const { x, y, width, value } = props;
  if (value === null || value === undefined) return null;
  const cx = Number(x ?? 0) + Number(width ?? 0) / 2;
  return <text x={cx} y={Number(y ?? 0) - 10} textAnchor="middle" className="chart-value-label">{String(value)}</text>;
}

function localizedDay(day: string, language: Language) {
  const match = day.match(/^День (\d+)$/);
  if (!match?.[1]) return day;
  return interpolate(translateUi("День {day}", language), { day: match[1] });
}

export function TrendChart({
  data,
  metric = "aqi",
}: {
  data: {
    day: string;
    aqi: number | null;
    pm: number | null;
    pm10?: number | null;
    no2?: number | null;
    so2?: number | null;
    co?: number | null;
  }[];
  metric?: Metric;
}) {
    const { language, t } = usePreferences();
  const localizedData = data.map((row) => ({ ...row, day: localizedDay(row.day, language) }));

  return (
    <div className="chart-scroll"><div className="chart-frame" style={{ minWidth: `${Math.max(300, data.length * 65)}px` }} role="img" aria-label={t("График экологических показателей")}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={localizedData} margin={{ top: 36, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" vertical={false} />
          <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} dy={12} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
          <Tooltip
            contentStyle={{ background: "var(--card)", borderColor: "var(--border)", borderRadius: 8 }}
            labelStyle={{ color: "var(--foreground)" }}
            itemStyle={{ color: "var(--foreground)" }}
            formatter={(value: number) => [value, metricLabel(metric, language)]}
          />
          <Line
            isAnimationActive={false}
            type="monotone"
            dataKey={metric}
            stroke={RED}
            strokeWidth={2.5}
            dot={{ r: 3.5, fill: RED, stroke: RED }}
            activeDot={{ r: 6, fill: RED_HOVER, stroke: RED_HOVER }}
          >
            <LabelList dataKey={metric} content={(p) => <ValueLabel {...p}  />} />
          </Line>
        </LineChart>
      </ResponsiveContainer>
    </div></div>
  );
}

export function ComparisonChart({
  data,
  metric,
}: {
  data: {
    name: string;
    aqi: number | null;
    pm: number | null;
    pm10?: number | null;
    no2?: number | null;
    so2?: number | null;
    co?: number | null;
  }[];
  metric: Metric;
}) {
  const { language, t } = usePreferences();
  return (
    <div className="chart-scroll"><div className="chart-frame" style={{ minWidth: `${Math.max(300, data.length * 100)}px` }} role="img" aria-label={t("Сравнение показателей городов")}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 36, right: 25, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" vertical={false} />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} dy={10} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
          <Tooltip
            cursor={{ fill: "var(--muted)" }}
            contentStyle={{ background: "var(--card)", borderColor: "var(--border)", borderRadius: 8 }}
            labelStyle={{ color: "var(--foreground)" }}
            itemStyle={{ color: "var(--foreground)" }}
            formatter={(value: number) => [value, metricLabel(metric, language)]}
          />
          <Bar isAnimationActive={false} dataKey={metric} fill={RED} activeBar={{ fill: RED_HOVER }} radius={[5, 5, 0, 0]} maxBarSize={70}>
            <LabelList dataKey={metric} content={(p) => <ValueLabel {...p}  />} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div></div>
  );
}
