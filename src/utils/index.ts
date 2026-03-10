// ─── String Utils ──────────────────────────────────────────────────────────────

/** Capitalize the first letter of a string */
export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1);

/** Truncate a string to a max length */
export const truncate = (str: string, maxLength: number, suffix = '...'): string =>
  str.length > maxLength ? str.slice(0, maxLength - suffix.length) + suffix : str;

// ─── Class Names ──────────────────────────────────────────────────────────────

/**
 * Simple className utility (like clsx/cn without the dependency).
 * Use 'clsx' or 'tailwind-merge' for more complex use cases.
 *
 * @example cn('base-class', condition && 'conditional-class', 'always-class')
 */
export const cn = (...classes: (string | boolean | undefined | null)[]): string =>
  classes.filter(Boolean).join(' ');

// ─── Object Utils ─────────────────────────────────────────────────────────────

/** Remove undefined/null keys from an object */
export const cleanObject = <T extends Record<string, unknown>>(obj: T): Partial<T> =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v != null)) as Partial<T>;

// ─── Date Utils ───────────────────────────────────────────────────────────────

/** Format a date to locale string */
export const formatDate = (
  date: Date | string | number,
  locale: string = navigator.language,
  options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' },
): string => new Intl.DateTimeFormat(locale, options).format(new Date(date));

// ─── Async Utils ──────────────────────────────────────────────────────────────

/** Sleep for a given number of milliseconds */
export const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/** Retry an async function up to `retries` times */
export async function retry<T>(
  fn: () => Promise<T>,
  retries = 3,
  delay = 500,
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries === 0) throw error;
    await sleep(delay);
    return retry(fn, retries - 1, delay * 2);
  }
}
