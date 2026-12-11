export const ACCENT_THEMES = ["cyan", "violet", "emerald", "pink", "amber"] as const;

export type AccentTheme = (typeof ACCENT_THEMES)[number];

export const DEFAULT_ACCENT_THEME: AccentTheme = "cyan";

export const ACCENT_THEME_STORAGE_KEY = "alain-accent-theme";

export const ACCENT_SWATCHES: Record<AccentTheme, string> = {
  cyan: "#22d3ee",
  violet: "#a78bfa",
  emerald: "#34d399",
  pink: "#f472b6",
  amber: "#fbbf24",
};

export function isAccentTheme(value: string | null | undefined): value is AccentTheme {
  return typeof value === "string" && (ACCENT_THEMES as readonly string[]).includes(value);
}

export function getStoredAccentTheme(): AccentTheme {
  if (typeof window === "undefined") return DEFAULT_ACCENT_THEME;
  const stored = window.localStorage.getItem(ACCENT_THEME_STORAGE_KEY);
  return isAccentTheme(stored) ? stored : DEFAULT_ACCENT_THEME;
}

export function applyAccentTheme(theme: AccentTheme) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.accent = theme;
  window.localStorage.setItem(ACCENT_THEME_STORAGE_KEY, theme);
  window.dispatchEvent(new Event("alain-accent-theme-change"));
}

const listeners = new Set<() => void>();

export function subscribeAccentTheme(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === ACCENT_THEME_STORAGE_KEY) onStoreChange();
  };
  const onCustom = () => onStoreChange();
  window.addEventListener("storage", onStorage);
  window.addEventListener("alain-accent-theme-change", onCustom);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("alain-accent-theme-change", onCustom);
  };
}
