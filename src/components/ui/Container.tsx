import type { ReactNode } from "react";

import { cn } from "../../utils/cn";

interface ContainerProps {
  className?: string;
  children: ReactNode;
}

export const Container = ({ className, children }: ContainerProps) => (
  <div className={cn("mx-auto w-full max-w-site px-pad", className)}>{children}</div>
);
