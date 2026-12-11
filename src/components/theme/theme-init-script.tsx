import { ACCENT_THEME_STORAGE_KEY } from "./accent-theme";

/**
 * Aplica el acento guardado antes del primer pintado para evitar flash
 * de tema al recargar (equivalente al patrón de next-themes).
 */
export function ThemeInitScript() {
  const script = `
    try {
      var t = localStorage.getItem(${JSON.stringify(ACCENT_THEME_STORAGE_KEY)});
      if (t && ["cyan","violet","emerald","pink","amber"].indexOf(t) !== -1) {
        document.documentElement.dataset.accent = t;
      }
    } catch (e) {}
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} suppressHydrationWarning />;
}
