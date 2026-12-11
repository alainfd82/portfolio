"use client";

import { Check, Palette } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  ACCENT_SWATCHES,
  ACCENT_THEMES,
  applyAccentTheme,
  getStoredAccentTheme,
  subscribeAccentTheme,
  type AccentTheme,
} from "./accent-theme";
import { cn } from "@/lib/utils";

export function AccentPicker({ className }: { className?: string }) {
  const t = useTranslations("theme");
  const tNav = useTranslations("nav");
  // useSyncExternalStore resuelve el hydration mismatch: en servidor y en
  // el primer render del cliente devuelve el snapshot fijo (cyan); tras
  // hidratar React lee el valor real de localStorage. Sin efectos ni
  // setState en render.
  const theme = useSyncExternalStore<AccentTheme>(
    subscribeAccentTheme,
    getStoredAccentTheme,
    () => "cyan",
  );
  const [open, setOpen] = useState(false);

  // Al montar, asegura que data-accent refleja el valor GUARDADO. En las
  // rutas normales el script beforeInteractive ya lo aplicó antes del
  // paint (no-op aquí); en el shell del 404 localizado ese script no viene
  // en el HTML inicial, así que sin esto la página quedaría en cyan hasta
  // el primer clic. Se lee directo de localStorage: depender del snapshot
  // de useSyncExternalStore pisaría el guardado con el fallback del
  // servidor ("cyan") en el primer mount.
  useEffect(() => {
    const stored = getStoredAccentTheme();
    if (document.documentElement.dataset.accent !== stored) {
      applyAccentTheme(stored);
    }
  }, []);

  function select(next: AccentTheme) {
    applyAccentTheme(next);
    setOpen(false);
  }

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${tNav("accentTheme")}: ${t(theme)}`}
        onClick={() => setOpen((value) => !value)}
        className="grid size-10 place-items-center rounded-full border border-border bg-card/70 text-muted-foreground transition-colors hover:text-foreground"
      >
        <Palette aria-hidden="true" className="size-4" />
        <span
          aria-hidden="true"
          suppressHydrationWarning
          className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-background"
          style={{ backgroundColor: ACCENT_SWATCHES[theme] }}
        />
      </button>

      {open ? (
        <div
          role="menu"
          aria-label={`${tNav("accentTheme")} (${t("label")})`}
          className="absolute right-0 top-[calc(100%+0.5rem)] flex w-52 flex-col gap-1 rounded-2xl border border-border bg-popover p-2 shadow-xl"
        >
          {ACCENT_THEMES.map((option) => {
            const selected = option === theme;
            return (
              <button
                key={option}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                onClick={() => select(option)}
                className="flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <span
                  aria-hidden="true"
                  className="size-4 shrink-0 rounded-full ring-2 ring-background"
                  style={{ backgroundColor: ACCENT_SWATCHES[option] }}
                />
                <span className="flex-1">{t(option)}</span>
                {selected ? <Check aria-hidden="true" className="size-4 text-primary" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
