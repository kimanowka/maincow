import { SECTION, toAnchor } from "../../config/sections";
import { useReveal } from "../../hooks/useReveal";
import { cn } from "../../utils/cn";

interface ServiceCardProps {
  index: number;
  title: string;
  text: string;
}

export const ServiceCard = ({ index, title, text }: ServiceCardProps) => {
  const { ref, revealClassName } = useReveal<HTMLAnchorElement>();

  return (
    <a
      ref={ref}
      href={toAnchor(SECTION.contact)}
      className={cn(
        "group flex flex-col bg-sand p-[clamp(26px,2.6vw,40px)] hover:bg-white md:min-h-[clamp(240px,26vw,320px)]",
        revealClassName,
      )}
    >
      <span className="font-serif text-[13px] tracking-[.08em] text-accent md:mb-auto">
        {String(index).padStart(2, "0")}
      </span>
      <h3 className="mt-[18px] mb-3 font-serif text-[clamp(22px,2.1vw,28px)] leading-[1.15] font-normal md:mt-[26px]">
        {title}
      </h3>
      <p className="mb-6 text-sm leading-[1.6] text-muted">{text}</p>
      <span className="text-xs tracking-[.08em] text-ink uppercase opacity-75 transition duration-400 ease-soft lg:translate-y-1.5 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-85">
        Подробнее →
      </span>
    </a>
  );
};
