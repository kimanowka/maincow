import { SECTION, toAnchor } from "../../config/sections";

interface ServiceCardProps {
  index: number;
  title: string;
  text: string;
}

export const ServiceCard = ({ index, title, text }: ServiceCardProps) => (
  <a
    href={toAnchor(SECTION.contact)}
    className="group flex h-full flex-col border-b border-line py-7 md:border-b-0 md:px-8 md:py-8 md:not-first:border-l"
  >
    <span className="font-serif text-[17px] tracking-[.08em] text-accent">
      {String(index).padStart(2, "0")}
    </span>
    <h3 className="mt-4 mb-2 font-serif text-[clamp(30px,2.6vw,40px)] leading-[1.15] font-normal">
      {title}
    </h3>
    <p className="mb-6 text-lg leading-[1.6] text-muted">{text}</p>
    <span className="text-base tracking-[.08em] text-ink uppercase opacity-75 transition duration-400 ease-soft lg:translate-y-1.5 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-85">
      Подробнее →
    </span>
  </a>
);
