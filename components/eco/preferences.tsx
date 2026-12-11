import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { htmlLanguage, interpolate, type Language, type Theme } from "@/lib/i18n";
import { translateUi } from "@/lib/i18n-ui";

const STORAGE_KEYS = {
  language: "ecocity-language",
  theme: "ecocity-theme",
  favorites: "ecocity-favorite-cities",
} as const;

type PreferencesValue = {
  language: Language;
  theme: Theme;
  favorites: string[];
  setLanguage: (language: Language) => void;
  toggleTheme: () => void;
  toggleFavorite: (slug: string) => void;
  isFavorite: (slug: string) => boolean;
  t: (text: string, values?: Record<string, string | number>) => string;
};

const defaultContext: PreferencesValue = {
  language: "ru",
  theme: "light",
  favorites: [],
  setLanguage: () => undefined,
  toggleTheme: () => undefined,
  toggleFavorite: () => undefined,
  isFavorite: () => false,
  t: (text, values) => interpolate(text, values),
};

const PreferencesContext = createContext<PreferencesValue>(defaultContext);

function isLanguage(value: string | null): value is Language {
  return value === "ru" || value === "kz" || value === "en";
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("ru");
  const [theme, setTheme] = useState<Theme>("light");
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const savedLanguage = localStorage.getItem(STORAGE_KEYS.language);
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    const savedFavorites = localStorage.getItem(STORAGE_KEYS.favorites);
    if (isLanguage(savedLanguage)) setLanguage(savedLanguage);
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    if (savedFavorites) {
      try {
        const parsed: unknown = JSON.parse(savedFavorites);
        if (Array.isArray(parsed)) {
          setFavorites([...new Set(parsed.filter((item): item is string => typeof item === "string"))]);
        }
      } catch {
        localStorage.removeItem(STORAGE_KEYS.favorites);
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = htmlLanguage(language);
    localStorage.setItem(STORAGE_KEYS.language, language);
  }, [language]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = useCallback((slug: string) => {
    setFavorites((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
  }, []);

  const value = useMemo<PreferencesValue>(
    () => ({
      language,
      theme,
      favorites,
      setLanguage,
      toggleTheme: () => setTheme((current) => (current === "light" ? "dark" : "light")),
      toggleFavorite,
      isFavorite: (slug) => favorites.includes(slug),
      t: (text, values) => interpolate(translateUi(text, language), values),
    }),
    [favorites, language, theme, toggleFavorite],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
