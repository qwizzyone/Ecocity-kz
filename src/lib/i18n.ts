export type Language = "ru" | "kz" | "en";
export type Theme = "light" | "dark";

export const languageOptions: { value: Language; label: string }[] = [
  { value: "ru", label: "RU" },
  { value: "kz", label: "KZ" },
  { value: "en", label: "EN" },
];

export function htmlLanguage(language: Language) {
  return language === "kz" ? "kk" : language;
}

export function interpolate(text: string, values?: Record<string, string | number>) {
  if (!values) return text;
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    text,
  );
}
