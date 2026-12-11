import Script from "next/script";

/**
 * Script de acento (public/accent-init.js) con `beforeInteractive`: Next lo
 * inyecta en el HTML inicial del servidor y se ejecuta antes del primer
 * paint. Es el patrón que la documentación de Next 16 prescribe para el
 * root layout (incluido app/[locale]/layout.tsx).
 *
 * Nota (solo dev): en las rutas 404 localizadas el <head> llega en el
 * payload RSC y el loader del Script se monta en el cliente; React emite
 * entonces el aviso "Encountered a script tag..." al crear su elemento
 * interno. Es un artefacto del streaming del fallback en desarrollo: en
 * producción (build) React no emite ese aviso y el script ya viene en el
 * HTML inicial de las rutas normales.
 */
export function ThemeInitScript() {
  // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document -- root layout en [locale], patrón oficial para App Router
  return <Script id="accent-init" src="/accent-init.js" strategy="beforeInteractive" />;
}
