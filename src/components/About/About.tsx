import { SECTION, toAnchor } from "../../config/sections";
import { Container, Heading, Section } from "../ui";

const PRINCIPLES = [
  "Индивидуальное планирование операции",
  "Современные методики и оборудование",
  "Сопровождение пациента на всех этапах восстановления",
] as const;

const PARAGRAPHS = [
  "В основе каждого вмешательства — желание пациента. Я слышу, что именно вас беспокоит и выстраиваю план исходя из вашего запроса, а не из усреднённых стандартов красоты. При этом я разграничиваю реалистичные ожидания и запросы, которые могут навредить вашему здоровью или привести к результату, которым вы можете быть недовольны.",
  "Использование современных техник с доказанной эффективностью и как следствие: минимальная травматизация тканей, предсказуемый результат, адекватный период восстановления. Но современное не всегда означает автоматически лучшее: я опираюсь на собственный клинический опыт и на опыт моих учителей и наставников, чьи руки и решения я видел в операционной.",
  "Там, где проверенный подход надёжнее нового, я выбираю надёжность. Результат должен выглядеть естественно и служить вам долго — это главный критерий любого моего решения.",
] as const;

export const About = () => (
  <Section id={SECTION.about} className="bg-cream">
    <Container>
      <Heading>
        Хирургия, в которой
        <br />
        слышно пациента
      </Heading>
      <div className="columns-1 gap-x-14 text-justify text-[21px] leading-[1.75] hyphens-auto text-ink-soft md:columns-2">
        {PARAGRAPHS.map((paragraph) => (
          <p key={paragraph} className="mb-6 break-inside-avoid last:mb-0">
            {paragraph}
          </p>
        ))}
      </div>
      <ul className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-3 sm:gap-8">
        {PRINCIPLES.map((principle) => (
          <li key={principle} className="text-[19px] leading-snug text-ink-soft">
            <span className="mb-2 block h-px w-6 bg-accent" />
            {principle}
          </li>
        ))}
      </ul>
      <a
        href={toAnchor(SECTION.contact)}
        className="group mt-8 inline-flex items-center gap-2.5 border-b border-line pb-1 text-[17px] tracking-[.06em] uppercase transition-colors hover:border-accent"
      >
        Записаться на консультацию
        <span className="transition-transform duration-300 ease-soft group-hover:translate-x-[5px]">
          →
        </span>
      </a>
    </Container>
  </Section>
);
