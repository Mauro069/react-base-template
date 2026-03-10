// jest-dom adds custom jest matchers for asserting on DOM nodes.
// Allows using matchers like .toBeInTheDocument(), .toHaveTextContent(), etc.
// See: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// Mock i18n to avoid issues in tests
jest.mock('./i18n', () => ({
  default: {
    t: (key: string) => key,
    language: 'en',
    changeLanguage: jest.fn(),
  },
}));

// Mock react-i18next
jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: {
      changeLanguage: jest.fn(),
      language: 'en',
    },
  }),
  Trans: ({ children }: { children: React.ReactNode }) => children,
  initReactI18next: { type: '3rdParty', init: jest.fn() },
}));

// Global test setup
beforeEach(() => {
  // Clear all mocks before each test
  jest.clearAllMocks();
});
