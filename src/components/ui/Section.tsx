import type { ReactNode } from "react";

import { cn } from "../../utils/cn";

interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
}

export const Section = ({ id, className, children }: SectionProps) => (
  <section id={id} className={cn("py-16 sm:py-section", className)}>
    {children}
  </section>
);
