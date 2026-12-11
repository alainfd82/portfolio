"use client";

import { createScope, createTimeline, stagger, type Scope } from "animejs";
import { useEffect, useRef, type ReactNode } from "react";

export function HeroAnimation({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scope: Scope = createScope({ root: rootRef }).add(() => {
      const timeline = createTimeline({
        defaults: { ease: "outExpo", duration: 850 },
      });

      timeline
        .add("[data-hero-line]", {
          opacity: [0, 1],
          translateY: [26, 0],
          delay: stagger(110),
        })
        .add(
          "[data-hero-fade]",
          {
            opacity: [0, 1],
            translateY: [18, 0],
            delay: stagger(80),
          },
          "-=550",
        )
        .add(
          "[data-hero-accent]",
          { scaleX: [0, 1], opacity: [0, 1], duration: 700 },
          "-=650",
        );
    });

    return () => scope.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
