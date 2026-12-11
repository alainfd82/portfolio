import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Project } from "@/data/portfolio";
import type { AppLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

type ProjectCardProps = {
  project: Project;
  locale: AppLocale;
};

const statusVariant = {
  live: "default",
  inDevelopment: "secondary",
  internal: "outline",
  practice: "secondary",
  personal: "outline",
} as const;

export async function ProjectCard({ project, locale }: ProjectCardProps) {
  const t = await getTranslations({ locale, namespace: "projects" });
  const item = t.raw(`items.${project.slug}`) as {
    title: string;
    description: string;
    role: string;
  };
  const visibleStack = project.stack.map((tech) => tech.trim()).filter(Boolean);
  const featuredStack = visibleStack.slice(0, 7);
  const statusLabel = t(`statuses.${project.status}`)?.trim();
  const categoryLabel = t(`categories.${project.category}`)?.trim();
  const roleLabel = item.role?.trim();

  return (
    <Card className="project-card group flex h-full flex-col overflow-hidden bg-card/80 py-0 shadow-none">
      <div
        className="relative aspect-[16/8] overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.cover[0]}, ${project.cover[1]})`,
          viewTransitionName: `project-${project.slug}`,
        }}
      >
        <div className="project-cover-parallax-layer absolute -inset-y-[7%] inset-x-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.22),transparent_42%),linear-gradient(to_top,rgba(0,0,0,0.32),transparent_55%)]" />
        <div
          aria-hidden="true"
          className="project-cover-shine pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
        <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
          <p className="max-w-[75%] text-lg font-semibold leading-tight text-white">{item.title}</p>
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`${t("details")}: ${item.title}`}
            className="project-card-arrow grid size-10 shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur-sm"
          >
            <ArrowUpRight aria-hidden="true" className="project-card-arrow-icon size-5" />
          </Link>
        </div>
        {statusLabel ? (
          <Badge
            variant={statusVariant[project.status]}
            className="absolute left-4 top-4 border-white/25 bg-black/55 text-white shadow-sm backdrop-blur-sm"
          >
            {statusLabel}
          </Badge>
        ) : null}
      </div>

      <CardHeader className="gap-2 px-5 pt-5">
        {categoryLabel || roleLabel ? (
          <div className="flex flex-wrap items-center gap-2">
            {categoryLabel ? <Badge variant="outline">{categoryLabel}</Badge> : null}
            {roleLabel ? <span className="text-xs font-medium text-muted-foreground">{roleLabel}</span> : null}
          </div>
        ) : null}
        <CardTitle className="text-xl leading-snug">{item.title}</CardTitle>
        <CardDescription className="leading-6">{item.description}</CardDescription>
      </CardHeader>

      {featuredStack.length > 0 ? (
        <CardContent className="flex flex-col gap-4 px-5">
          <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
            {featuredStack.map((tech) => (
              <li key={tech}>
                <Badge variant="secondary" className="font-normal">
                  {tech}
                </Badge>
              </li>
            ))}
            {visibleStack.length > 7 ? (
              <li>
                <Badge variant="outline" className="font-normal">
                  +{visibleStack.length - 7}
                </Badge>
              </li>
            ) : null}
          </ul>
        </CardContent>
      ) : null}

      <CardFooter className="mt-auto flex flex-wrap items-center gap-2 px-5 pb-5">
        <Button asChild size="sm" variant="outline" className="rounded-full">
          <Link href={`/projects/${project.slug}`}>
            {t("details")}
            <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
          </Link>
        </Button>
        {project.demoUrl ? (
          <Button asChild size="sm" className="rounded-full">
            <a href={project.demoUrl} target="_blank" rel="noreferrer">
              <ExternalLink data-icon="inline-start" aria-hidden="true" />
              {t("liveDemo")}
            </a>
          </Button>
        ) : null}
        {project.codeUrl ? (
          <Button asChild size="sm" variant="ghost" className="rounded-full">
            <a href={project.codeUrl} target="_blank" rel="noreferrer">
              <Code2 data-icon="inline-start" aria-hidden="true" />
              {t("code")}
            </a>
          </Button>
        ) : null}
      </CardFooter>
    </Card>
  );
}
