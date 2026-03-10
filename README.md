# React Vite Template

> **Production-ready** React template with TypeScript, Tailwind CSS, testing, i18n, and more.

## 🚀 Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18 | UI library |
| Vite | 5 | Build tool & dev server |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3 | Utility-first styling |
| React Router | 6 | Client-side routing |
| Zustand | 4 | Global state management |
| react-i18next | 14 | Internationalization (EN/ES) |
| Jest + RTL | 29 / 15 | Unit & component testing |
| Storybook | 8 | Component documentation |
| ESLint + Prettier | 8 / 3 | Linting & formatting |
| Husky + lint-staged | 9 / 15 | Git hooks |

---

## 📁 Project Structure

```
src/
├── __mocks__/          # Jest mocks (file imports, etc.)
├── assets/             # Static assets (images, fonts)
├── components/
│   ├── ui/             # Reusable UI components (Button, Input, Modal…)
│   │   └── Button/
│   │       ├── Button.tsx
│   │       ├── Button.test.tsx
│   │       ├── Button.stories.tsx
│   │       └── index.ts
│   └── layout/         # Layout components (Header, Footer, Layout)
├── hooks/              # Custom React hooks
├── i18n/               # i18next configuration
├── pages/              # Route-level page components
│   ├── Home/
│   └── NotFound/
├── router/             # React Router configuration
├── store/              # Zustand stores
├── styles/             # Global CSS (Tailwind entry point)
├── types/              # Shared TypeScript types
├── utils/              # Utility functions
├── App.tsx             # Root component
├── main.tsx            # App entry point
├── setupTests.ts       # Jest global setup
└── vite-env.d.ts       # Vite environment types
```

---

## ⚡ Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9 (or pnpm / yarn)

### Installation

```bash
# Clone the template
git clone <your-repo-url> my-app
cd my-app

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Set up Git hooks
npm run prepare
```

### Development

```bash
npm run dev          # Start dev server on http://localhost:3000
npm run build        # Build for production
npm run preview      # Preview production build
```

### Testing

```bash
npm test             # Run tests once
npm run test:watch   # Watch mode
npm run test:coverage # With coverage report
```

### Linting & Formatting

```bash
npm run lint         # Check for ESLint issues
npm run lint:fix     # Auto-fix ESLint issues
npm run format       # Format with Prettier
npm run format:check # Check Prettier formatting
```

### Storybook

```bash
npm run storybook         # Start Storybook on http://localhost:6006
npm run build-storybook   # Build static Storybook
```

---

## 🌍 Internationalization (i18n)

Translations live in `public/locales/{lang}/{namespace}.json`.

```
public/locales/
├── en/
│   ├── common.json
│   └── errors.json
└── es/
    ├── common.json
    └── errors.json
```

**Add a new language:**

1. Create `public/locales/{lang}/` folder
2. Add translation files
3. Add lang to `SUPPORTED_LANGUAGES` in `src/i18n/index.ts`

**Usage in components:**

```tsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t, i18n } = useTranslation('common');
  return <h1>{t('pages.home.title')}</h1>;
}
```

---

## 🗂️ Path Aliases

Configured in both `tsconfig.json` and `vite.config.ts`:

| Alias | Maps to |
|-------|---------|
| `@/*` | `src/*` |
| `@components/*` | `src/components/*` |
| `@pages/*` | `src/pages/*` |
| `@hooks/*` | `src/hooks/*` |
| `@store/*` | `src/store/*` |
| `@utils/*` | `src/utils/*` |
| `@types/*` | `src/types/*` |
| `@i18n/*` | `src/i18n/*` |
| `@assets/*` | `src/assets/*` |
| `@styles/*` | `src/styles/*` |

---

## 🏪 State Management (Zustand)

The global store is in `src/store/useAppStore.ts`:

```ts
import { useAppStore } from '@store/useAppStore';

function MyComponent() {
  const theme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);
  // ...
}
```

**Adding a new store slice:** create a new file `src/store/useMyStore.ts`.

---

## 🎨 Styling

- Uses **Tailwind CSS** utility classes.
- Custom theme tokens in `tailwind.config.js` (colors, fonts, breakpoints).
- Custom CSS layers in `src/styles/index.css` (base, components, utilities).
- A `cn()` helper in `src/utils/index.ts` for merging class names.

---

## 📝 Commit Convention

Commits follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(scope): add new feature
fix(scope): fix a bug
docs: update readme
chore: update dependencies
```

Enforced automatically by **Husky** + **commitlint**.

---

## 📜 License

MIT
