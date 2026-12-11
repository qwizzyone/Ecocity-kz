import type { ReactNode } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useAirQuality } from "@/hooks/use-air-quality";
import { cities } from "@/lib/eco";
import { localizeCity } from "@/lib/eco-localized";
import { usePreferences } from "./preferences";

export function PageHeading({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">
          <span className="tiny-dot" />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}

export function DemoNotice() {
  return null;
}

export function CityCard({ name, region, image }: { name: string; region: string; image: string }) {
  const { t, language } = usePreferences();
  const air = useAirQuality();
  const profile = cities.find(c => localizeCity(c, language).name === name);
  const current = air.data?.data?.cities.find(c => c.name === (profile?.name ?? name));
  return (
    <article className="city-card">
      <Link to="/eco-data" className="city-image-link" aria-label={t("Данные о городе {name}", { name })}>
        <img src={image} alt={t("Фотография города {name}", { name })} loading="lazy" />
        <span className="city-photo-label">
          <MapPin size={14} /> {t("Казахстан")}
        </span>
      </Link>
      <div className="city-card-body">
        <div>
          <h3>{name}</h3>
          <p>{region}</p>
        </div>
        <Button asChild variant="outline" size="icon">
          <Link to="/eco-data" aria-label={t("Изучить {name}", { name })}>
            <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <div className="city-card-footer">
        <span className="tiny-dot muted-dot" />
        Open-Meteo / CAMS
        <span>AQI {current?.current.aqi ?? "—"}</span>
      </div>
    </article>
  );
}
