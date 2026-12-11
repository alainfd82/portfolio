"use client";

import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type HeroPhotoParallaxProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Parallax por hover para la foto del Hero: al mover el cursor sobre la
 * tarjeta, la foto se desplaza dentro del marco (overflow:hidden) en
 * dirección contraria al puntero, con un leve barrido 3D. Escribe solo
 * custom properties (--hero-px / --hero-py normalizadas a [-1, 1]) sin
 * estado de React: barato y sin re-renders, igual que SpotlightCard.
 *
 * Recorrido: ±2% a lo ancho y ±3.5% a lo alto de la capa media, con
 * escala 1.08 sobre la imagen centrada. El desplazamiento nunca supera
 * el margen, así que en los bordes no se asoma el final de la foto.
 */
export function HeroPhotoParallax({ children, className }: HeroPhotoParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  function onMouseMove(event: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const py = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.setProperty("--hero-px", px.toFixed(3));
    el.style.setProperty("--hero-py", py.toFixed(3));
  }

  function onMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--hero-px", "0");
    el.style.setProperty("--hero-py", "0");
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ "--hero-px": "0", "--hero-py": "0" } as CSSProperties}
      className={cn("hero-photo-parallax", className)}
    >
      {children}
    </div>
  );
}
