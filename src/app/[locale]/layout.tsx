import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Suspense, type ReactNode } from "react";
import { routing, type AppLocale } from "@/i18n/routing";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { site } from "@/data/portfolio";
import { PersonJsonLd, ProfilePageJsonLd } from "@/components/seo/person-jsonld";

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
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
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
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
  };
}

async function LocalizedChrome({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as AppLocale)) {
    notFound();
  }

  const activeLocale = locale as AppLocale;
  setRequestLocale(activeLocale);
  const messages = await getMessages();
  const otherLocale: AppLocale = activeLocale === "es" ? "en" : "es";

  return (
    <NextIntlClientProvider messages={messages}>
      <PersonJsonLd locale={activeLocale} />
      <ProfilePageJsonLd locale={activeLocale} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        {activeLocale === "es" ? "Saltar al contenido principal" : "Skip to main content"}
      </a>
      <SiteHeader locale={activeLocale} otherLocale={otherLocale} />
      <main id="main-content" className="mx-auto w-full">
        {children}
      </main>
      <SiteFooter />
    </NextIntlClientProvider>
  );
}

export default function LocaleLayout({ children, params }: LocaleLayoutProps) {
  return (
    <div
      className={`${geistSans.variable} ${geistMono.variable} min-h-full bg-background font-sans text-foreground`}
    >
      <div className="scroll-progress" aria-hidden="true" />
      <Suspense>
        <LocalizedChrome params={params}>{children}</LocalizedChrome>
      </Suspense>
    </div>
  );
}
