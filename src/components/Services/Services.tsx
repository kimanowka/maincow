import { SECTION } from "../../config/sections";
import { Container, Section, SectionHead } from "../ui";
import { ServiceCard } from "./ServiceCard";

const SERVICES = [
  { title: "Пластика лица", text: "Блефаропластика (пластика век), подтяжка." },
  {
    title: "Пластика груди",
    text: "Увеличение груди, подтяжка, уменьшение, замена имплантатов, коррекция асимметрии.",
  },
  {
    title: "Пластика тела",
    text: "Абдоминопластика, липосакция, пластика после родов, коррекция рубцов.",
  },
] as const;

export const Services = () => (
  <Section id={SECTION.services} className="bg-sand">
    <Container>
      <SectionHead
        eyebrow="Направления"
        title="Операции"
        description="Пластическая хирургия в Санкт-Петербурге: лицо, грудь и тело. Объём операции обсуждаем на консультации."
      />

      <div className="grid border-t border-line md:grid-cols-3">
        {SERVICES.map(({ title, text }, index) => (
          <ServiceCard
            key={title}
            index={index + 1}
            title={title}
            text={text}
          />
        ))}
      </div>
    </Container>
  </Section>
);
