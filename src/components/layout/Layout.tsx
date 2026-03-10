import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { Header } from './Header';

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
      <span className="sr-only">Loading page...</span>
    </div>
  );
}

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <footer className="border-t border-secondary-200 py-6 text-center text-sm text-secondary-500 dark:border-secondary-700">
        © {new Date().getFullYear()} React Vite Template
      </footer>
    </div>
  );
}
