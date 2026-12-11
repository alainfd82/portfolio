import Script from "next/script";

/**
 * Carga el script externo /accent-init.js (public/) con `beforeInteractive`:
 * se inyecta en el <head> antes de los módulos de Next y se ejecuta en el
 * primer paint, sin el aviso de React de "script tag" y sin bloquear el shell
 * (que en rutas 404 ni siquiera renderiza el layout).
 */
export function ThemeInitScript() {
  // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document -- root layout en [locale], patrón oficial para App Router
  return <Script id="accent-init" src="/accent-init.js" strategy="beforeInteractive" />;
}
