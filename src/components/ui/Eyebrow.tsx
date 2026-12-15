import type { ReactNode } from "react";

import { cn } from "../../utils/cn";

interface EyebrowProps {
  light?: boolean;
  children: ReactNode;
}

export const Eyebrow = ({ light, children }: EyebrowProps) => (
  <p
    className={cn(
      "mb-[22px] text-[11px] font-medium tracking-[.22em] uppercase",
      light ? "text-cream/72" : "text-accent",
    )}
  >
    {children}
  </p>
);
