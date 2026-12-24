"use client";

import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/portfolio";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AccentPicker } from "@/components/theme/accent-picker";

const links = [
  { href: "#about", key: "about" },
  { href: "#experience", key: "experience" },
  { href: "#stack", key: "stack" },
  { href: "#projects", key: "projects" },
  { href: "#services", key: "services" },
  { href: "#contact", key: "contact" },
] as const;

type SiteHeaderProps = {
  locale: AppLocale;
  otherLocale: AppLocale;
};

export function SiteHeader({ locale, otherLocale }: SiteHeaderProps) {
  const t = useTranslations("nav");
  const tCv = useTranslations("cvDownloads");
  const [cvOpen, setCvOpen] = useState(false);
  const cvSuffix = locale.toUpperCase();
  const cvDefault = `/cv/Alain-Fernandez-Resume-USA-ATS-${cvSuffix}.pdf`;
  const cvVariants = [
    { region: "europass" as const, file: `/cv/Alain-Fernandez-CV-Europass-${cvSuffix}.pdf` },
    { region: "usa" as const, file: cvDefault },
    { region: "uk" as const, file: `/cv/Alain-Fernandez-CV-UK-${cvSuffix}.pdf` },
    { region: "global" as const, file: `/cv/Alain-Fernandez-CV-Global-${cvSuffix}.pdf` },
  ] as const;
  const pathname = usePathname();
  // En la home los anclas son locales (#about); desde cualquier otra ruta
  // (p. ej. detalle de proyecto) deben apuntar a la home del locale activo,
  // porque allí sí existen las secciones.
  const sectionHref = (hash: string) => (pathname === "/" ? hash : `/${locale}${hash}`);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cvMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cierra menús al cambiar de página (locale/path). Patrón "ajustar estado
  // durante el render" de React en vez de un effect: evita la cascada de
  // renders y el aviso de react-hooks/set-state-in-effect.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setCvOpen(false);
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setCvOpen(false);
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (cvOpen && cvMenuRef.current && !cvMenuRef.current.contains(event.target as Node)) {
        setCvOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [cvOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors",
        scrolled
          ? "border-border bg-background/85 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 text-sm font-semibold tracking-tight"
          aria-label={site.name}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-mono text-xs font-bold text-primary-foreground">
            AF
          </span>
          <span className="truncate">
            Alain<span className="text-primary">.</span>
          </span>
        </Link>

        <nav aria-label={t("primary")} className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.key}
              href={sectionHref(link.href)}
              className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid size-10 place-items-center rounded-full border border-border bg-card/70 text-muted-foreground transition-colors hover:text-foreground"
          >
            <GithubIcon className="size-4" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="grid size-10 place-items-center rounded-full border border-border bg-card/70 text-muted-foreground transition-colors hover:text-foreground"
          >
            <LinkedinIcon className="size-4" />
          </a>
          <AccentPicker className="hidden sm:block" />
          <Link
            href={pathname}
            locale={otherLocale}
            aria-label={t("switchLanguage")}
            className="grid h-10 min-w-10 place-items-center rounded-full border border-border bg-card/70 px-2 font-mono text-xs font-semibold uppercase text-muted-foreground transition-colors hover:text-foreground"
          >
            {otherLocale}
          </Link>
          <div className="relative hidden sm:block" ref={cvMenuRef}>
            <Button
              type="button"
              className="rounded-full"
              aria-haspopup="menu"
              aria-controls="cv-menu"
              aria-expanded={cvOpen}
              onClick={() => setCvOpen((value) => !value)}
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {t("downloadCv")}
            </Button>
            {cvOpen ? (
              <div
                id="cv-menu"
                role="menu"
                aria-label={t("downloadCv")}
                className="absolute right-0 top-[calc(100%+0.5rem)] flex w-64 flex-col gap-1 rounded-2xl border border-border bg-popover p-2 shadow-xl"
              >
                {cvVariants.map((variant) => (
                  <a
                    key={variant.region}
                    role="menuitem"
                    href={variant.file}
                    download
                    onClick={() => setCvOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <span className="block font-medium">{tCv(`regions.${variant.region}.label`)}</span>
                    <span className="block text-xs text-muted-foreground">{tCv(`regions.${variant.region}.hint`)}</span>
                  </a>
                ))}
              </div>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("closeMenu") : t("menu")}
            className="grid size-11 place-items-center rounded-full border border-border bg-card/70 lg:hidden"
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label={t("primary")}
          className="border-t border-border bg-background/95 px-5 py-4 backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.key}>
                <a
                  href={sectionHref(link.href)}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {t(link.key)}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 sm:hidden">
            <p className="px-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {t("downloadCv")}
            </p>
            {cvVariants.map((variant) => (
              <a
                key={variant.region}
                href={variant.file}
                download
                className="flex items-center justify-between rounded-xl border border-border px-3 py-3 text-sm font-medium"
              >
                <span>
                  <span className="block">{tCv(`regions.${variant.region}.label`)}</span>
                  <span className="block text-xs font-normal text-muted-foreground">
                    {tCv(`regions.${variant.region}.hint`)}
                  </span>
                </span>
                <Download aria-hidden="true" className="size-4 shrink-0" />
              </a>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 px-3">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {locale} / {otherLocale}
            </p>
            <AccentPicker />
          </div>
        </nav>
      ) : null}
    </header>
  );
}
