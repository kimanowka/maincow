import type { ReactNode } from "react";

import { cn } from "../../utils/cn";

interface EyebrowProps {
  light?: boolean;
  className?: string;
  children: ReactNode;
}

export const Eyebrow = ({ light, className, children }: EyebrowProps) => (
  <p
    className={cn(
      "mb-3.5 font-medium tracking-[.18em] uppercase",
      light ? "text-cream/72" : "text-accent",
      className ?? "text-[15px]",
    )}
  >
    {children}
  </p>
);
