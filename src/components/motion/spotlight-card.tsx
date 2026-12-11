"use client";

import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Tarjeta con iluminación que sigue al cursor mediante variables CSS
 * (--spot-x/--spot-y). Sin estado de React en cada movimiento: solo
 * escribe dos custom properties en el elemento, barato y sin re-renders.
 */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function onMouseMove(event: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  function onMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--spot-opacity", "0");
  }

  function onMouseEnter() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--spot-opacity", "1");
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ "--spot-opacity": "0" } as CSSProperties}
      className={cn("spotlight-card group/spotlight relative h-full overflow-hidden", className)}
    >
      <div aria-hidden="true" className="spotlight-glow" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
