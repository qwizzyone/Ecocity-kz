import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Leaf, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { navigation } from "@/lib/eco";
import { languageOptions } from "@/lib/i18n";
import { usePreferences } from "./preferences";

export function EcoHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const { language, setLanguage, theme, toggleTheme, t } = usePreferences();

  return (
    <header className="site-header sticky top-0 z-50 w-full shadow-md">
      <div className="page-container header-inner">
        <Link
          to="/"
          className="brand"
          aria-label="EcoCity KZ"
          onClick={() => setOpen(false)}
        >
          <span className="brand-symbol">
            <Leaf strokeWidth={1.6} />
          </span>
          <span>
            EcoCity <span className="brand-kz">KZ</span>
          </span>
        </Link>
        <nav aria-label={t("Главная")} className={`main-nav ${open ? "is-open" : ""}`}>
          {navigation.map((item) => (
            <Button asChild variant="header" key={item.to} data-active={pathname === item.to}>
              <Link
                to={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {t(item.label)}
                {item.to === "/eco-assistant" && <ArrowUpRight size={15} />}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="header-tools">
          <div className="language-switcher" role="group" aria-label={t("Язык интерфейса")}>
            {languageOptions.map((option) => (
              <Button
                key={option.value}
                variant="header"
                size="icon"
                className="language-button"
                aria-pressed={language === option.value}
                aria-label={option.label}
                onClick={() => setLanguage(option.value)}
              >
                {option.label}
              </Button>
            ))}
          </div>
          <Button
            variant="header"
            size="icon"
            className="theme-toggle"
            aria-label={t(theme === "light" ? "Включить тёмную тему" : "Включить светлую тему")}
            title={t(theme === "light" ? "Включить тёмную тему" : "Включить светлую тему")}
            onClick={toggleTheme}
          >
            {theme === "light" ? <Moon /> : <Sun />}
          </Button>
          <Button
            variant="header"
            size="icon"
            className="mobile-menu"
            aria-label={t(open ? "Закрыть меню" : "Открыть меню")}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
    </header>
  );
}

export function EcoFooter() {
  const { t } = usePreferences();
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-top">
          <div>
            <Link to="/" className="brand">
              <Leaf />
              <span>EcoCity KZ</span>
            </Link>
            <p className="footer-description">
              {t("Создание веб-платформы для визуализации экологических показателей городов Казахстана")}
            </p>
          </div>
          <div className="footer-school">
            <span>Narxoz University</span>
            <p>School of Digital Technologies</p>
            <p>ICT</p>
                        <p>{t("Учебный проект Narxoz University")}</p>
          </div>
          <div className="footer-authors">
            <span>{t("Авторы проекта")}</span>
            <p>{t("Абдримов Дильяр")}</p>
            <p>{t("Шакиров Абзал")}</p>

          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 EcoCity KZ</span>
          <span>{t("Учебный проект. Забота о будущем.")}</span>
        </div>
      </div>
    </footer>
  );
}
