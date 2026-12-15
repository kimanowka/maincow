import type { ReactNode } from "react";

import { cn } from "../../utils/cn";
import { Eyebrow } from "./Eyebrow";
import { Heading } from "./Heading";

interface SectionHeadProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** Элементы справа от заголовка (например, стрелки карусели). */
  actions?: ReactNode;
}

export const SectionHead = ({ eyebrow, title, description, actions }: SectionHeadProps) => (
  <div
    className={cn(
      "mb-[clamp(40px,5vw,72px)]",
      actions
        ? "flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8"
        : "max-w-[720px]",
    )}
  >
    <div className="max-w-[640px]">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Heading>{title}</Heading>
      {description && (
        <p className="max-w-[560px] text-[15.5px] text-muted">{description}</p>
      )}
    </div>
    {actions}
  </div>
);
