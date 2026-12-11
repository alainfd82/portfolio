"use client";

import { animate, createScope, onScroll, stagger, type Scope } from "animejs";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type AnimeRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function AnimeReveal({ children, className, delay = 0, y = 28 }: AnimeRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scope: Scope = createScope({ root: rootRef }).add(() => {
      animate("[data-anime-reveal]", {
        opacity: [0, 1],
        translateY: [y, 0],
        duration: 750,
        delay: stagger(90, { start: delay }),
        ease: "outExpo",
        autoplay: onScroll({
          enter: "bottom-=12% top",
          repeat: false,
        }),
      });
    });

    return () => scope.revert();
  }, [delay, y]);

  return (
    <div ref={rootRef} className={cn(className)}>
      <div data-anime-reveal className="h-full">
        {children}
      </div>
    </div>
  );
}
