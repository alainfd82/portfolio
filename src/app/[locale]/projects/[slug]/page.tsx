import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowLeft, ArrowUpRight, Check, Code2, ExternalLink } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getProject, projects, site } from "@/data/portfolio";
import { isAppLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { AnimeReveal } from "@/components/motion/anime-reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type ProjectPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return projects.flatMap((project) =>
    (["es", "en"] as const).map((locale) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project || !isAppLocale(locale)) return {};

  const t = await getTranslations({ locale, namespace: "projects" });
  const item = t.raw(`items.${project.slug}`) as { title: string; description: string };

  return {
    title: `${item.title} — ${site.name}`,
    description: item.description,
    alternates: {
      canonical: `/${locale}/projects/${project.slug}`,
      languages: {
        es: `/es/projects/${project.slug}`,
        en: `/en/projects/${project.slug}`,
        "x-default": `/es/projects/${project.slug}`,
      },
    },
    openGraph: {
      type: "article",
      locale: locale === "es" ? "es_ES" : "en_US",
      alternateLocale: [locale === "es" ? "en_US" : "es_ES"],
      url: `/${locale}/projects/${project.slug}`,
      title: `${item.title} — ${site.name}`,
      description: item.description,
      siteName: site.name,
      images: [{ url: site.avatar, width: 460, height: 460, alt: site.name }],
      tags: project.stack,
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.title} — ${site.name}`,
      description: item.description,
      images: [site.avatar],
      creator: "@alainfd82",
    },
  };
}

async function LocalizedProjectPage({ params }: ProjectPageProps) {
  const { locale, slug } = await params;

  if (!isAppLocale(locale)) notFound();

  const project = getProject(slug);
  if (!project) notFound();

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "projects" });
  const item = t.raw(`items.${project.slug}`) as {
    title: string;
    description: string;
    role: string;
    highlights: string[];
  };

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alainfernandez.dev";
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: item.title,
    description: item.description,
    url: `${baseUrl}/${locale}/projects/${project.slug}`,
    applicationCategory: t(`categories.${project.category}`),
    operatingSystem: "Web",
    author: {
      "@type": "Person",
      name: site.name,
      url: `${baseUrl}/${locale}`,
    },
    offers: project.demoUrl
      ? { "@type": "Offer", price: "0", priceCurrency: "USD", url: project.demoUrl }
      : undefined,
  };

  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <Button asChild variant="ghost" className="mb-8 rounded-full px-0 hover:bg-transparent">
        <Link href="/#projects">
          <ArrowLeft data-icon="inline-start" aria-hidden="true" />
          {t("back")}
        </Link>
      </Button>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <AnimeReveal>
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{t(`statuses.${project.status}`)}</Badge>
              <Badge variant="outline">{t(`categories.${project.category}`)}</Badge>
            </div>
            <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {item.title}
            </h1>
            <p className="text-lg leading-8 text-muted-foreground">{item.description}</p>
            <p className="font-medium">{item.role}</p>

            <Separator />

            <div>
              <h2 className="text-xl font-semibold">Highlights</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 leading-7 text-muted-foreground">
                    <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                      <Check aria-hidden="true" className="size-3.5" />
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {project.demoUrl ? (
                <Button asChild className="rounded-full">
                  <a href={project.demoUrl} target="_blank" rel="noreferrer">
                    <ExternalLink data-icon="inline-start" aria-hidden="true" />
                    {t("liveDemo")}
                  </a>
                </Button>
              ) : null}
              {project.codeUrl ? (
                <Button asChild variant="outline" className="rounded-full">
                  <a href={project.codeUrl} target="_blank" rel="noreferrer">
                    <Code2 data-icon="inline-start" aria-hidden="true" />
                    {t("code")}
                  </a>
                </Button>
              ) : null}
              <Button asChild variant="ghost" className="rounded-full">
                <Link href="/#contact">
                  {t("details") === "View details" ? "Discuss a similar project" : "Conversar sobre un proyecto similar"}
                  <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </AnimeReveal>

        <AnimeReveal delay={120}>
          <div className="flex flex-col gap-5">
            <div
              className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] border border-border"
              style={{
                background: `linear-gradient(135deg, ${project.cover[0]}, ${project.cover[1]})`,
                viewTransitionName: `project-${project.slug}`,
              }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.24),transparent_45%),linear-gradient(to_top,rgba(0,0,0,0.35),transparent_55%)]" />
              <div className="absolute inset-x-6 bottom-6">
                <p className="text-2xl font-semibold text-white">{item.title}</p>
                <p className="mt-1 text-sm text-white/80">{t(`categories.${project.category}`)}</p>
              </div>
            </div>

            <Card className="bg-card/80 shadow-none">
              <CardHeader>
                <CardTitle>Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <Badge variant="secondary" className="font-normal">
                        {tech}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </AnimeReveal>
      </div>
    </div>
  );
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense>
      <LocalizedProjectPage params={params} />
    </Suspense>
  );
}
