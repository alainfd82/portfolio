import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Code2,
  Database,
  Mail,
  MapPin,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { productionProjects, practiceProjects, site, type Project } from "@/data/portfolio";
import type { AppLocale } from "@/i18n/routing";
import { ProjectCard } from "@/components/projects/project-card";
import { AnimeReveal } from "@/components/motion/anime-reveal";
import { HeroAnimation } from "@/components/motion/hero-animation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SectionHeading } from "./section-heading";

const serviceIcons = [Code2, Server, Smartphone, Wrench];

function Shell({
  eyebrow,
  children,
  className = "",
}: {
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {eyebrow ? <p className="sr-only">{eyebrow}</p> : null}
      {children}
    </section>
  );
}

export async function Hero({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "hero" });
  const availability = t("availability")?.trim();

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36" aria-labelledby="hero-title">
      <Shell className="relative pb-16 sm:pb-24">
        <HeroAnimation>
          <div
            data-hero-glow
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 top-16 size-[28rem] rounded-full bg-primary/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-72 size-[22rem] rounded-full bg-fuchsia-500/10 blur-3xl"
          />
          <div className="relative grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="flex flex-col gap-7">
              <div data-hero-line className="flex flex-wrap items-center gap-3">
                {availability ? (
                  <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1">
                    <span aria-hidden="true" className="size-2 rounded-full bg-emerald-400" />
                    {availability}
                  </Badge>
                ) : null}
                <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin aria-hidden="true" className="size-4" />
                  {t("location")}
                </span>
              </div>

              <div className="flex flex-col gap-5">
                <h1
                  id="hero-title"
                  data-hero-line
                  className="text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
                >
                  {t("name")}
                </h1>
                <p data-hero-line className="text-2xl font-medium tracking-tight text-primary sm:text-3xl">
                  {t("role")}
                </p>
                <span data-hero-accent aria-hidden="true" className="h-1 w-24 origin-left rounded-full bg-primary" />
                <p data-hero-fade className="max-w-2xl text-lg leading-8 text-muted-foreground">
                  {t("summary")}
                </p>
              </div>

              <div data-hero-fade className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full">
                  <a href="#projects">
                    {t("primaryCta")}
                    <ArrowDown data-icon="inline-end" aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full">
                  <a href="#contact">
                    {t("secondaryCta")}
                    <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                  </a>
                </Button>
                <div className="ml-1 flex items-center gap-2">
                  <Button asChild size="icon" variant="ghost" className="rounded-full" aria-label="GitHub">
                    <a href={site.github} target="_blank" rel="noreferrer">
                      <GithubIcon />
                    </a>
                  </Button>
                  <Button asChild size="icon" variant="ghost" className="rounded-full" aria-label="LinkedIn">
                    <a href={site.linkedin} target="_blank" rel="noreferrer">
                      <LinkedinIcon />
                    </a>
                  </Button>
                </div>
              </div>

              <dl data-hero-fade className="grid gap-3 pt-2 sm:grid-cols-3">
                {[
                  { label: t("stats.experience"), icon: Briefcase },
                  { label: t("stats.focus"), icon: Code2 },
                  { label: t("stats.languages"), icon: Database },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-card/70 px-4 py-3"
                  >
                    <stat.icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="text-sm font-medium leading-snug">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div data-hero-fade className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div className="overflow-hidden rounded-[2rem] border border-border bg-card p-3 shadow-2xl shadow-black/30">
                <Image
                  src={site.avatar}
                  alt={site.name}
                  width={640}
                  height={640}
                  priority
                  className="aspect-square w-full rounded-[1.6rem] object-cover"
                />
                <div className="flex items-center justify-between px-3 py-4">
                  <div>
                    <p className="font-semibold">{site.name}</p>
                    <p className="text-sm text-muted-foreground">{t("role")}</p>
                  </div>
                  <Badge variant="outline">@alainfd82</Badge>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-4 rounded-2xl border border-border bg-background px-4 py-3 shadow-xl sm:-left-8">
                <p className="font-mono text-xs text-muted-foreground">NEXT.JS · REACT · TYPESCRIPT</p>
                <p className="mt-1 text-sm font-semibold">Frontend · APIs · Docker</p>
              </div>
            </div>
          </div>
        </HeroAnimation>
      </Shell>
    </section>
  );
}

export async function About({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "about" });
  const paragraphs = t.raw("paragraphs") as string[];
  const facts = t.raw("facts") as { label: string; value: string }[];

  return (
    <Shell className="py-16 sm:py-24">
      <div id="about" className="flex flex-col gap-10">
        <AnimeReveal>
          <SectionHeading title={t("title")} />
        </AnimeReveal>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <AnimeReveal className="flex flex-col gap-5">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-8 text-muted-foreground first:text-foreground">
                {paragraph}
              </p>
            ))}
          </AnimeReveal>
          <AnimeReveal delay={120}>
            <Card className="bg-card/80 shadow-none">
              <CardContent className="flex flex-col gap-0 px-5 py-2">
                {facts.map((fact, index) => (
                  <div key={fact.label}>
                    {index > 0 ? <Separator className="my-4" /> : null}
                    <div className="flex flex-col gap-1 py-2">
                      <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        {fact.label}
                      </dt>
                      <dd className="font-medium">{fact.value}</dd>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </AnimeReveal>
        </div>
      </div>
    </Shell>
  );
}

export async function Experience({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "experience" });
  const items = t.raw("items") as {
    role: string;
    company: string;
    period: string;
    description: string;
    tags: string[];
  }[];

  return (
    <Shell className="py-16 sm:py-24">
      <div id="experience" className="flex flex-col gap-12">
        <AnimeReveal>
          <SectionHeading title={t("title")} intro={t("intro")} />
        </AnimeReveal>

        <ol className="relative flex flex-col gap-0 border-l border-border pl-6 sm:pl-10">
          {items.map((item, index) => (
            <li key={`${item.role}-${item.period}`} className="relative pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[1.9375rem] top-1.5 size-3 -translate-x-1/2 rounded-full border-2 border-background bg-primary ring-1 ring-primary/40 sm:-left-[2.5625rem]"
              />
              <AnimeReveal delay={index * 40}>
                <article className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold tracking-tight">{item.role}</h3>
                    <time className="font-mono text-xs font-medium text-primary">{item.period}</time>
                  </div>
                  <p className="font-medium text-muted-foreground">{item.company}</p>
                  <p className="max-w-3xl leading-7 text-muted-foreground">{item.description}</p>
                  <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Stack">
                    {item.tags.map((tag) => (
                      <li key={tag}>
                        <Badge variant="secondary" className="font-normal">
                          {tag}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </article>
              </AnimeReveal>
            </li>
          ))}
        </ol>
      </div>
    </Shell>
  );
}

type StackItem = { name: string; context: "production" | "personal" | "practice" };

export async function Stack({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "stack" });
  const categories = t.raw("categories") as Record<string, string>;
  const items = t.raw("items") as Record<string, StackItem[]>;
  const contextLabel = {
    production: t("production"),
    personal: t("personal"),
    practice: t("practice"),
  } as const;

  return (
    <Shell className="py-16 sm:py-24">
      <div id="stack" className="flex flex-col gap-12">
        <AnimeReveal>
          <SectionHeading title={t("title")} intro={t("intro")} />
        </AnimeReveal>

        <div className="grid gap-5 md:grid-cols-2">
          {Object.entries(items).map(([category, skills], index) => (
            <AnimeReveal key={category} delay={index * 70}>
              <Card className="h-full bg-card/80 shadow-none">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <span className="grid size-9 place-items-center rounded-full bg-primary/10 text-primary">
                      {category === "frontend" ? (
                        <Code2 aria-hidden="true" className="size-4" />
                      ) : category === "backend" ? (
                        <Server aria-hidden="true" className="size-4" />
                      ) : category === "data" ? (
                        <Database aria-hidden="true" className="size-4" />
                      ) : (
                        <Wrench aria-hidden="true" className="size-4" />
                      )}
                    </span>
                    {categories[category]}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2">
                    {skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background/40 px-3.5 py-2.5"
                      >
                        <span className="font-medium">{skill.name}</span>
                        <Badge
                          variant={skill.context === "production" ? "default" : skill.context === "personal" ? "secondary" : "outline"}
                          className="shrink-0 font-normal"
                        >
                          {contextLabel[skill.context]}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </AnimeReveal>
          ))}
        </div>
      </div>
    </Shell>
  );
}

export async function Projects({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "projects" });

  return (
    <Shell className="py-16 sm:py-24">
      <div id="projects" className="flex flex-col gap-20">
        <div className="flex flex-col gap-10">
          <AnimeReveal>
            <SectionHeading title={t("title")} intro={t("intro")} />
          </AnimeReveal>
          <ProjectGrid projects={productionProjects} locale={locale} />
        </div>

        <div className="flex flex-col gap-8 rounded-[2rem] border border-dashed border-border bg-card/40 p-5 sm:p-8">
          <AnimeReveal>
            <div className="flex max-w-3xl flex-col gap-3">
              <h3 className="text-2xl font-semibold tracking-tight">{t("practiceTitle")}</h3>
              <p className="leading-7 text-muted-foreground">{t("practiceIntro")}</p>
            </div>
          </AnimeReveal>
          <ProjectGrid projects={practiceProjects} locale={locale} />
        </div>
      </div>
    </Shell>
  );
}

async function ProjectGrid({ projects, locale }: { projects: Project[]; locale: AppLocale }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project, index) => (
        <AnimeReveal key={project.slug} delay={index * 60} className="h-full">
          <ProjectCard project={project} locale={locale} />
        </AnimeReveal>
      ))}
    </div>
  );
}

export async function Services({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "services" });
  const items = t.raw("items") as { title: string; description: string }[];

  return (
    <Shell className="py-16 sm:py-24">
      <div id="services" className="flex flex-col gap-12">
        <AnimeReveal>
          <SectionHeading title={t("title")} intro={t("intro")} />
        </AnimeReveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = serviceIcons[index] ?? Code2;
            return (
              <AnimeReveal key={item.title} delay={index * 70}>
                <Card className="h-full bg-card/80 shadow-none">
                  <CardHeader className="gap-4">
                    <span className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <CardTitle className="text-lg leading-snug">{item.title}</CardTitle>
                    <CardDescription className="leading-6">{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              </AnimeReveal>
            );
          })}
        </div>
      </div>
    </Shell>
  );
}

export async function Contact({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <Shell className="py-16 sm:py-24">
      <div id="contact">
        <AnimeReveal>
          <Card className="overflow-hidden bg-card/80 shadow-none">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              <CardHeader className="gap-5 p-7 sm:p-10">
                <CardTitle className="text-3xl font-semibold tracking-tight sm:text-4xl">{t("title")}</CardTitle>
                <CardDescription className="max-w-xl text-base leading-7">{t("intro")}</CardDescription>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button asChild size="lg" className="rounded-full">
                    <a href={`mailto:${site.email}?subject=${encodeURIComponent("Portfolio — Alain Fernández Deroncere")}`}>
                      <Mail data-icon="inline-start" aria-hidden="true" />
                      {t("sendEmail")}
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-full">
                    <a href={`/cv/Alain-Fernandez-Resume-USA-ATS-${locale.toUpperCase()}.pdf`} download>
                      {locale === "es" ? "Descargar CV (ATS)" : "Download CV (ATS)"}
                    </a>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col justify-center gap-0 border-t border-border p-7 sm:p-10 lg:border-l lg:border-t-0">
                {[
                  { label: t("emailLabel"), value: site.email, href: `mailto:${site.email}`, icon: Mail },
                  { label: t("githubLabel"), value: "github.com/alainfd82", href: site.github, icon: GithubIcon },
                  { label: t("linkedinLabel"), value: "linkedin.com/in/alainfd", href: site.linkedin, icon: LinkedinIcon },
                ].map((row, index) => (
                  <div key={row.label}>
                    {index > 0 ? <Separator className="my-4" /> : null}
                    <a
                      href={row.href}
                      target={row.href.startsWith("http") ? "_blank" : undefined}
                      rel={row.href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 py-2"
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary">
                          <row.icon aria-hidden="true" className="size-4" />
                        </span>
                        <span>
                          <span className="block font-mono text-xs uppercase tracking-widest text-muted-foreground">
                            {row.label}
                          </span>
                          <span className="block font-medium group-hover:text-primary">{row.value}</span>
                        </span>
                      </span>
                      <ArrowUpRight aria-hidden="true" className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
                    </a>
                  </div>
                ))}
                <Separator className="my-4" />
                <div className="flex items-center gap-3 py-2">
                  <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary">
                    <MapPin aria-hidden="true" className="size-4" />
                  </span>
                  <span>
                    <span className="block font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      {t("locationLabel")}
                    </span>
                    <span className="block font-medium">{t("location")}</span>
                  </span>
                </div>
              </CardContent>
            </div>
          </Card>
        </AnimeReveal>
      </div>
    </Shell>
  );
}
