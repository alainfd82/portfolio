import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { isAppLocale, type AppLocale } from "@/i18n/routing";
import { About, Contact, Experience, Hero, Projects, Services, Stack } from "@/components/sections/home-sections";
import { Separator } from "@/components/ui/separator";

type PageProps = {
  params: Promise<{ locale: string }>;
};

async function LocalizedHome({ params }: PageProps) {
  const { locale } = await params;

  if (!isAppLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const activeLocale: AppLocale = locale;

  return (
    <>
      <Hero locale={activeLocale} />
      <Separator decorative className="mx-auto max-w-6xl" />
      <About locale={activeLocale} />
      <Experience locale={activeLocale} />
      <Stack locale={activeLocale} />
      <Projects locale={activeLocale} />
      <Services locale={activeLocale} />
      <Contact locale={activeLocale} />
    </>
  );
}

export default function HomePage({ params }: PageProps) {
  return (
    <Suspense>
      <LocalizedHome params={params} />
    </Suspense>
  );
}
