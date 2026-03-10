import { Suspense } from 'react';

import './i18n'; // Initialize i18n before anything else
import { AppRouter } from './router';

function App() {
  return (
    <Suspense fallback={null}>
      <AppRouter />
    </Suspense>
  );
}

export default App;
