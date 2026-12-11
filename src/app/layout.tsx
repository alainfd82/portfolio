import type { ReactNode } from "react";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className="dark h-full" suppressHydrationWarning>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
