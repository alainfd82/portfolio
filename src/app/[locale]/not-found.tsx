import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { site } from "@/data/portfolio";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("notFound");

  return {
    title: `${t("title")} — ${site.name}`,
    description: t("description"),
    robots: { index: false, follow: false },
  };
}

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col items-start justify-center gap-6 px-5 pb-20 pt-32 sm:px-8">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-primary">404</p>
      <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">{t("title")}</h1>
      <p className="max-w-xl text-lg leading-8 text-muted-foreground">{t("description")}</p>
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg" className="rounded-full">
          <Link href="/">
            {t("home")}
            <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="rounded-full">
          <Link href="/#projects">{t("projects")}</Link>
        </Button>
      </div>
    </section>
  );
}
