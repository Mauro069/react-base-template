import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router-dom';

import { useAppStore } from '@store/useAppStore';

const NAV_ITEMS = [
  { label: 'nav.home', path: '/' },
  // Add more nav items here
] as const;

export function Header() {
  const { t, i18n } = useTranslation('common');
  const { theme, setTheme } = useAppStore();

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'es' : 'en';
    i18n.changeLanguage(nextLang);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="border-b border-secondary-200 bg-white dark:border-secondary-700 dark:bg-secondary-900">
      <div className="container-padded flex h-16 items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-bold text-primary-600 hover:text-primary-700"
        >
          {t('app.title')}
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary-600'
                    : 'text-secondary-600 hover:text-secondary-900 dark:text-secondary-400 dark:hover:text-secondary-50'
                }`
              }
            >
              {t(label)}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Language toggle */}
          <button
            onClick={toggleLanguage}
            className="rounded-md px-3 py-1.5 text-sm font-medium text-secondary-600 hover:bg-secondary-100 dark:text-secondary-400 dark:hover:bg-secondary-800"
            aria-label="Toggle language"
          >
            {i18n.language === 'en' ? 'ES' : 'EN'}
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-md p-2 text-secondary-600 hover:bg-secondary-100 dark:text-secondary-400 dark:hover:bg-secondary-800"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  );
}
