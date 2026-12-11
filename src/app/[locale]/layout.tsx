import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { isAppLocale, routing, type AppLocale } from "@/i18n/routing";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { site } from "@/data/portfolio";
import { ThemeInitScript } from "@/components/theme/theme-init-script";
import { personJsonLd, profilePageJsonLd } from "@/components/seo/person-jsonld";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type LocaleLayoutProps = {
  children: ReactNode;
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const activeLocale: AppLocale = locale === "en" ? "en" : "es";
  const messages =
    activeLocale === "en"
      ? ((await import("@/messages/en.json")).default as {
          metadata: { title: string; description: string };
        })
      : ((await import("@/messages/es.json")).default as {
          metadata: { title: string; description: string };
        });

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://alainfernandez.dev"),
    title: messages.metadata.title,
    description: messages.metadata.description,
    keywords: [
      "Alain Fernández Deroncere",
      "Frontend Developer",
      "React Developer",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Full-stack Developer",
      "Cuba",
    ],
    authors: [{ name: site.name, url: site.github }],
    creator: site.name,
    publisher: site.name,
    applicationName: site.name,
    category: "portfolio",
    alternates: {
      canonical: `/${activeLocale}`,
      languages: {
        es: "/es",
        en: "/en",
        "x-default": "/es",
      },
    },
    openGraph: {
      type: "website",
      locale: activeLocale === "es" ? "es_ES" : "en_US",
      alternateLocale: [activeLocale === "es" ? "en_US" : "es_ES"],
      url: `/${activeLocale}`,
      title: messages.metadata.title,
      description: messages.metadata.description,
      siteName: site.name,
      images: [{ url: site.avatar, width: 460, height: 460, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: messages.metadata.title,
      description: messages.metadata.description,
      images: [site.avatar],
      creator: "@alainfd82",
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
  };
}

export default async function LocaleLayout({ children }: LocaleLayoutProps) {
  const locale = await getLocale();

  if (!isAppLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const otherLocale: AppLocale = locale === "es" ? "en" : "es";

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      data-accent="cyan"
      className={`dark h-full ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Scripts del <head>:
          - ThemeInitScript (next/script beforeInteractive): Next lo inyecta
            en el HTML inicial del servidor; se ejecuta antes del primer
            paint sin ser un host element montado por React en el cliente.
          - JSON-LD: data blocks (application/ld+json); React los exime del
            aviso de script tag al hidratar el fallback 404.
          Un <script> nativo ejecutable aquí sí dispararía el aviso en el
          404 localizado, donde el <head> llega en el payload RSC y React
          lo monta al hidratar.
        */}
        <ThemeInitScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale)) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd(locale)) }}
        />
      </head>
      <body className="min-h-full bg-background font-sans text-foreground">
        <NextIntlClientProvider messages={messages}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
          >
            {locale === "es" ? "Saltar al contenido principal" : "Skip to main content"}
          </a>
          <div className="scroll-progress" aria-hidden="true" />
          <SiteHeader locale={locale} otherLocale={otherLocale} />
          <main id="main-content" className="mx-auto w-full">
            {children}
          </main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
