import { site } from "@/data/portfolio";
import type { AppLocale } from "@/i18n/routing";

const knowsAbout = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "Node.js",
  "Express",
  "NestJS",
  "Python",
  "FastAPI",
  "REST APIs",
  "GraphQL",
  "PostgreSQL",
  "MongoDB",
  "AWS Amplify",
  "Docker",
  "CI/CD",
  "Expo",
  "React Native",
];

export function PersonJsonLd({ locale }: { locale: AppLocale }) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alainfernandez.dev";

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: `${baseUrl}/${locale}`,
    image: site.avatar,
    email: `mailto:${site.email}`,
    jobTitle: locale === "es" ? "Desarrollador Frontend" : "Frontend Developer",
    description:
      locale === "es"
        ? "Desarrollador web full-stack con especialidad frontend (React, Next.js, TypeScript), integraciones mediante APIs y despliegue con Docker."
        : "Full-stack web developer specializing in frontend (React, Next.js, TypeScript), API integrations and Docker deployments.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Havana",
      addressCountry: "CU",
    },
    sameAs: [site.github, site.linkedin],
    knowsAbout,
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "Universidad Tecnológica de La Habana José Antonio Echeverría (CUJAE)",
      },
      {
        "@type": "EducationalOrganization",
        name: "Universidad de Holguín Oscar Lucero Moya",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ProfilePageJsonLd({ locale }: { locale: AppLocale }) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alainfernandez.dev";

  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: site.name,
      url: `${baseUrl}/${locale}`,
    },
    inLanguage: locale,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
