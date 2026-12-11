import type { AppLocale } from "@/i18n/routing";

export const site = {
  name: "Alain Fernández Deroncere",
  email: "alainfd82@gmail.com",
  github: "https://github.com/alainfd82",
  linkedin: "https://www.linkedin.com/in/alainfd",
  avatar: "https://avatars.githubusercontent.com/u/30183745?v=4",
  cvPath: "/cv/Alain-Fernandez-Resume-USA-ATS-ES.pdf",
} as const;

export type Localized<T> = Record<AppLocale, T>;

export type ProjectCategory =
  | "marketplace"
  | "platform"
  | "internal"
  | "education"
  | "mobile"
  | "infrastructure"
  | "commerce"
  | "practice";

export type ProjectStatus = "live" | "inDevelopment" | "internal" | "practice" | "personal";

export interface Project {
  slug: string;
  category: ProjectCategory;
  status: ProjectStatus;
  stack: string[];
  demoUrl?: string;
  codeUrl?: string;
  /** CSS gradient stops used for a generated cover when the product is confidential. */
  cover: [string, string];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "sibucan",
    category: "marketplace",
    status: "live",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "next-intl", "NextAuth", "Stripe", "PayPal", "Mapbox", "TanStack Query"],
    demoUrl: "https://sibucan.com/",
    codeUrl: undefined,
    cover: ["#0e7490", "#155e75"],
    featured: true,
  },
  {
    slug: "cubazone",
    category: "platform",
    status: "inDevelopment",
    stack: ["Next.js", "TypeScript", "shadcn/ui", "Turborepo", "pnpm", "Frappe", "ERPNext", "Python", "FastAPI", "Docker", "OpenAPI"],
    cover: ["#334155", "#0f766e"],
    featured: true,
  },
  {
    slug: "tourism-platform",
    category: "platform",
    status: "inDevelopment",
    stack: ["Next.js", "TypeScript", "Material UI", "NextAuth", "next-intl", "React Hook Form", "Zod", "Docker", "Jest"],
    cover: ["#0369a1", "#7c3aed"],
    featured: true,
  },
  {
    slug: "enjoty",
    category: "platform",
    status: "live",
    stack: ["React", "Vite", "TypeScript", "Material UI", "MobX", "Sentry", "Google Maps", "React Router"],
    demoUrl: "https://www.enjoty.com/",
    cover: ["#b45309", "#be123c"],
    featured: true,
  },
  {
    slug: "hci-sop",
    category: "internal",
    status: "internal",
    stack: ["Next.js", "TypeScript", "Radix UI", "shadcn/ui", "Tailwind CSS", "GraphQL", "Apollo", "Python", "FastAPI", "Sentry", "Turborepo"],
    cover: ["#475569", "#1d4ed8"],
    featured: true,
  },
  {
    slug: "aba-ecosystem",
    category: "education",
    status: "live",
    stack: ["Next.js", "React", "TypeScript", "Ant Design", "AWS Amplify", "Cognito", "S3", "Stripe", "Socket.io", "Amazon Chime", "CKEditor"],
    demoUrl: "https://aba4love.com/",
    cover: ["#be185d", "#6d28d9"],
    featured: true,
  },
  {
    slug: "cenit",
    category: "platform",
    status: "live",
    stack: ["Ruby on Rails", "JavaScript", "REST APIs", "SPA", "Odoo", "Shopify", "Integraciones iPaaS"],
    codeUrl: "https://github.com/alainfd82/cenit",
    cover: ["#7c2d12", "#831843"],
    featured: true,
  },
  {
    slug: "tecopos",
    category: "platform",
    status: "live",
    stack: ["React", "TypeScript", "UI responsive", "Generación de reportes PDF"],
    demoUrl: "https://tecopos.com",
    cover: ["#0f766e", "#134e4a"],
  },
  {
    slug: "pdms",
    category: "infrastructure",
    status: "internal",
    stack: ["Python", "FastAPI", "Pydantic", "PostgreSQL", "Alembic", "Docker", "TypeScript"],
    cover: ["#365314", "#14532d"],
  },
  {
    slug: "a-tu-medida",
    category: "commerce",
    status: "live",
    stack: ["Next.js", "TypeScript", "Turborepo", "Expo", "React Native", "Express", "PostgreSQL", "Better Auth", "WhatsApp"],
    demoUrl: "https://my-little-shop-rho.vercel.app/sign-in",
    cover: ["#9a3412", "#854d0e"],
  },
  {
    slug: "mobile-movie-app",
    category: "mobile",
    status: "personal",
    stack: ["Expo", "React Native", "Expo Router", "React Navigation", "NativeWind", "TypeScript"],
    cover: ["#701a75", "#164e63"],
  },
  {
    slug: "cedrux",
    category: "platform",
    status: "internal",
    stack: ["Aplicaciones web", "JavaScript", "WorkFlow (SGFT)", "ERP", "Software libre"],
    codeUrl: "https://repositorio.uci.cu/jspui/handle/ident/TD_03329_10",
    cover: ["#713f12", "#365314"],
    featured: true,
  },
  {
    slug: "zoom-clone",
    category: "practice",
    status: "practice",
    stack: ["Next.js", "TypeScript", "Clerk", "Stream Video", "Radix UI", "Tailwind CSS"],
    codeUrl: "https://github.com/alainfd82/zoom_clone",
    cover: ["#1d4ed8", "#0369a1"],
  },
  {
    slug: "yc-directory",
    category: "practice",
    status: "practice",
    stack: ["Next.js", "TypeScript", "Clerk", "Sanity", "next-sanity", "Sentry", "Zod", "Tailwind CSS"],
    cover: ["#831843", "#713f12"],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const practiceProjects = projects.filter((project) => project.category === "practice");
export const productionProjects = projects.filter((project) => project.category !== "practice");

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
