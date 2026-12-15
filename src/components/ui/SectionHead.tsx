import { Eyebrow } from "./Eyebrow";
import { Heading } from "./Heading";

interface SectionHeadProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export const SectionHead = ({ eyebrow, title, description }: SectionHeadProps) => (
  <div className="mb-8 max-w-[40rem] sm:mb-10">
    <Eyebrow>{eyebrow}</Eyebrow>
    <Heading>{title}</Heading>
    {description && <p className="max-w-[560px] text-[19px] text-muted">{description}</p>}
  </div>
);
