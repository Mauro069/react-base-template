// ─── Common Types ──────────────────────────────────────────────────────────────

/** Generic API response wrapper */
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

/** Generic paginated response */
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

/** Generic async operation state */
export interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

/** Nullable type helper */
export type Nullable<T> = T | null;

/** Optional type helper */
export type Maybe<T> = T | null | undefined;

/** Extract keys of an object whose values match a type */
export type KeysOfType<T, V> = {
  [K in keyof T]: T[K] extends V ? K : never;
}[keyof T];

// ─── UI Types ─────────────────────────────────────────────────────────────────

export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type Variant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
export type ColorScheme = 'light' | 'dark';

// ─── React Helpers ─────────────────────────────────────────────────────────────

export type PropsWithClassName<T = object> = T & {
  className?: string;
};

export type PropsWithChildren<T = object> = T & {
  children?: React.ReactNode;
};
