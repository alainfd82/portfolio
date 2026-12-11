import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — Página no encontrada",
  description: "La ruta que buscas no existe.",
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className="dark" data-accent="cyan" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/accent-init.js" />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center gap-6 px-6">
          <p className="font-mono text-sm uppercase tracking-[0.3em] text-primary">404</p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Página no encontrada
          </h1>
          <p className="max-w-xl text-lg leading-8 text-muted-foreground">
            La ruta que buscas no existe o cambió de lugar.
          </p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- global-not-found no tiene layout padre, Link no aplica */}
          <a
            href="/es"
            className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Ir al inicio
          </a>
        </main>
      </body>
    </html>
  );
}
