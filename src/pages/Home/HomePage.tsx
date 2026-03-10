import { useTranslation } from 'react-i18next';

import { Button } from '@components/ui/Button';

export function HomePage() {
  const { t } = useTranslation('common');

  return (
    <section className="container-padded py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-secondary-900 dark:text-secondary-50 sm:text-5xl">
          {t('pages.home.title')} 👋
        </h1>
        <p className="mb-8 text-lg text-secondary-600 dark:text-secondary-400">
          {t('pages.home.subtitle')}
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Button
            variant="primary"
            size="lg"
            onClick={() => window.open('https://vitejs.dev', '_blank')}
          >
            Vite Docs
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.open('https://react.dev', '_blank')}
          >
            React Docs
          </Button>
        </div>

        {/* Tech stack badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {['React 18', 'Vite', 'TypeScript', 'Tailwind', 'Zustand', 'i18n', 'Storybook'].map(
            (tech) => (
              <span
                key={tech}
                className="rounded-full bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
              >
                {tech}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
