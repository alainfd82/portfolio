import type { ReactNode } from "react";
import { ThemeInitScript } from "@/components/theme/theme-init-script";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      data-accent="cyan"
      className="dark h-full"
      suppressHydrationWarning
    >
      <head>
        <ThemeInitScript />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
