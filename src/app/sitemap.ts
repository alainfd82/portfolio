import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";
import { routing } from "@/i18n/routing";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alainfernandez.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    urls.push({
      url: `${baseUrl}/${locale}`,
      lastModified: new Date("2026-12-10"),
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          es: `${baseUrl}/es`,
          en: `${baseUrl}/en`,
        },
      },
    });

    for (const project of projects) {
      urls.push({
        url: `${baseUrl}/${locale}/projects/${project.slug}`,
        lastModified: new Date("2026-12-10"),
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: {
            es: `${baseUrl}/es/projects/${project.slug}`,
            en: `${baseUrl}/en/projects/${project.slug}`,
          },
        },
      });
    }
  }

  return urls;
}
