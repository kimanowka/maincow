import type { ReactNode } from "react";

export const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="mb-5 font-serif text-[clamp(40px,4.8vw,68px)] leading-[1.08] font-light tracking-[-.02em]">
    {children}
  </h2>
);
