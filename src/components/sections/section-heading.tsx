import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  intro?: string;
  className?: string;
};

export function SectionHeading({ title, intro, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex max-w-3xl flex-col gap-4", className)}>
      <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {intro ? <p className="text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{intro}</p> : null}
      <span aria-hidden="true" className="h-px w-16 bg-primary" />
    </div>
  );
}
