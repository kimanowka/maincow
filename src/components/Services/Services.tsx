import { SECTION } from "../../config/sections";
import { Container, Section, SectionHead } from "../ui";
import { ServiceCard } from "./ServiceCard";

const SERVICES = [
  { title: "Пластика лица", text: "Подтяжка, блефаропластика." },
  {
    title: "Пластика груди",
    text: "Увеличение, подтяжка, уменьшение, замена имплантатов, коррекция асимметрии.",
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
        description="Полный спектр эстетической хирургии — лицо, грудь, тело. Карточки с описанием и ценами добавим на следующем этапе."
      />

      <div className="grid gap-px border border-line bg-line md:grid-cols-3">
        {SERVICES.map(({ title, text }, index) => (
          <ServiceCard key={title} index={index + 1} title={title} text={text} />
        ))}
      </div>
    </Container>
  </Section>
);
