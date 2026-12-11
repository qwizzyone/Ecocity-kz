import { translateUi } from "./i18n-ui";
import type { Language } from "./i18n";
import { articleTranslations, categoryTranslations } from "./i18n-articles";
import { cityTranslations } from "./i18n-cities";
import {
  factTranslations,
  problemTranslations,
  pollutantTranslations,
  publicationTranslations,
  tipTranslations,
} from "./i18n-content";
import { articles, cities, facts, metricInfo, pollutants, problems, publications, tips } from "./eco-data-source";

export function localizeCity<T extends { slug: string }>(city: T, language: Language) {
  if (language === "ru") return city;
  const translation = cityTranslations[language][city.slug];
  return translation ? { ...city, ...translation } : city;
}

export function localizeArticle<T extends { id: string; read: string }>(article: T, language: Language) {
  if (language === "ru") return article;
  const translation = articleTranslations[language][article.id];
  if (!translation) return article;
  const minutes = article.read.match(/\d+/)?.[0] ?? article.read;
  return {
    ...article,
    ...translation,
    read: language === "kz" ? `${minutes} мин` : `${minutes} min`,
  };
}

export function localizePollutant<T extends { key: string }>(pollutant: T, language: Language) {
  if (language === "ru") return pollutant;
  const translation = pollutantTranslations[pollutant.key]?.[language];
  return translation ? { ...pollutant, ...translation } : pollutant;
}

export function localizeCategory(category: string, language: Language) {
  if (language === "ru") return category;
  return categoryTranslations[category]?.[language] ?? category;
}

export function localizedMetricInfo(metric: Parameters<typeof metricInfo>[0], language: Language) {
  const info = metricInfo(metric);
  if (language === "ru") return info;
  if (metric === "aqi") {
    return {
      symbol: "AQI",
      unit: language === "kz" ? "индекс" : "index",
      title: language === "kz" ? "Ауа сапасы" : "Air quality",
    };
  }
  const translation = pollutantTranslations[metric]?.[language];
  return translation ? { ...info, ...translation } : info;
}

export function getLocalizedContent(language: Language) {
  return {
    cities: cities.map((city) => localizeCity(city, language)),
    articles: articles.map((article) => localizeArticle(article, language)),
    pollutants: pollutants.map((pollutant) => localizePollutant(pollutant, language)),
    problems: problems.map((problem, index) =>
      language === "ru" ? problem : { ...problem, ...problemTranslations[language][index] },
    ),
    tips: tips.map((tip, index) =>
      language === "ru" ? tip : { ...tip, ...tipTranslations[language][index] },
    ),
    facts: facts.map((fact, index) =>
      language === "ru" ? fact : { ...fact, ...factTranslations[language][index] },
    ),
    publications: publications.map((publication, index) =>
      language === "ru" ? publication : { ...publication, ...publicationTranslations[language][index] },
    ),
        aqiLevel: (aqi: number) => {
      const label =
        aqi <= 50
          ? translateUi("Хорошо", language)
          : aqi <= 100
            ? translateUi("Умеренно", language)
            : aqi <= 150
              ? translateUi("Вредно для чувствительных групп", language)
              : aqi <= 200
                ? translateUi("Вредно", language)
                : aqi <= 300
                  ? translateUi("Очень вредно", language)
                  : translateUi("Опасно", language);
      return { label };
    },

  };
}
