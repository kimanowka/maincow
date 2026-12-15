import type { ReactNode } from "react";

export const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="mb-6 font-serif text-[clamp(32px,4.4vw,62px)] leading-[1.06] font-light tracking-[-.015em]">
    {children}
  </h2>
);
