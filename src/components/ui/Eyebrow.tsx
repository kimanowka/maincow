import type { ReactNode } from "react";

import { cn } from "../../utils/cn";

interface EyebrowProps {
  light?: boolean;
  children: ReactNode;
}

export const Eyebrow = ({ light, children }: EyebrowProps) => (
  <p
    className={cn(
      "mb-3.5 text-[15px] font-medium tracking-[.18em] uppercase",
      light ? "text-cream/72" : "text-accent",
    )}
  >
    {children}
  </p>
);
