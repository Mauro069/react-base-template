import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { Button } from '@components/ui/Button';

export function NotFoundPage() {
  const { t } = useTranslation('common');

  return (
    <section className="container-padded flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-7xl font-bold text-primary-600">404</p>
      <h1 className="mt-4 text-3xl font-bold text-secondary-900 dark:text-secondary-50">
        {t('pages.notFound.title')}
      </h1>
      <p className="mt-2 text-secondary-600 dark:text-secondary-400">
        {t('pages.notFound.description')}
      </p>
      <Button as={Link} to="/" variant="primary" size="md" className="mt-8">
        {t('pages.notFound.backHome')}
      </Button>
    </section>
  );
}
