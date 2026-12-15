import { SECTION, toAnchor } from "../../config/sections";
import { useReveal } from "../../hooks/useReveal";
import { cn } from "../../utils/cn";
import { Container, Eyebrow, Heading, Section } from "../ui";

const STATS = [
  { value: "5", label: "лет практики" },
  { value: "более 200", label: "эстетических операций" },
  { value: "98%", label: "довольны результатом" },
] as const;

const PRINCIPLES = [
  "Индивидуальное планирование операции",
  "Современные методики и оборудование",
  "Сопровождение пациента на всех этапах восстановления",
] as const;

export const About = () => {
  const { ref: asideRef, revealClassName: asideRevealClassName } = useReveal<HTMLDivElement>();
  const { ref: textRef, revealClassName: textRevealClassName } = useReveal<HTMLDivElement>();

  return (
    <Section id={SECTION.about} className="bg-cream">
      <Container className="grid items-start gap-11 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:gap-[clamp(40px,7vw,110px)]">
        <div ref={asideRef} className={asideRevealClassName}>
          <Eyebrow>О хирурге</Eyebrow>
          <div className="flex flex-wrap gap-x-10 gap-y-5 md:flex-col md:gap-[26px]">
            {STATS.map(({ value, label }) => (
              <div key={label} className="flex-[1_1_140px] border-t border-line pt-4 md:flex-none">
                <span className="block font-serif text-[clamp(34px,3.4vw,46px)] leading-none font-light tracking-[-.02em]">
                  {value}
                </span>
                <span className="mt-2 block text-xs tracking-[.11em] text-muted uppercase">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div ref={textRef} className={cn("max-w-[640px]", textRevealClassName)}>
          <Heading>
            Хирургия, в которой
            <br />
            слышно пациента
          </Heading>
          <p className="mb-[18px] text-[clamp(17px,1.35vw,20px)] leading-[1.6] text-ink-soft">
            В основе каждого вмешательства — желание пациента. Я слышу, что именно вас беспокоит
            и выстраиваю план исходя из вашего запроса, а не из усреднённых стандартов красоты.
            При этом я разграничиваю реалистичные ожидания и запросы, которые могут навредить
            вашему здоровью или привести к результату, которым вы можете быть недовольны.
            Использование современных техник с доказанной эффективностью и как следствие:
            минимальная травматизация тканей, предсказуемый результат, адекватный период
            восстановления. Но современное не всегда означает автоматически лучшее: я опираюсь
            на собственный клинический опыт и на опыт моих учителей и наставников, чьи руки и
            решения я видел в операционной. Там, где проверенный подход надёжнее нового, я
            выбираю надёжность. Результат должен выглядеть естественно и служить вам долго — это
            главный критерий любого моего решения.
          </p>
          <ul className="mt-8 mb-10 grid gap-3.5">
            {PRINCIPLES.map((principle) => (
              <li
                key={principle}
                className="relative pl-[30px] text-[15px] text-ink-soft before:absolute before:top-[.55em] before:left-0 before:h-2 before:w-3.5 before:-rotate-45 before:border-b-[1.4px] before:border-l-[1.4px] before:border-accent"
              >
                {principle}
              </li>
            ))}
          </ul>
          <a
            href={toAnchor(SECTION.contact)}
            className="group inline-flex items-center gap-2.5 border-b border-line pb-1.5 text-[13.5px] tracking-[.06em] uppercase transition-colors hover:border-accent"
          >
            Записаться на консультацию
            <span className="transition-transform duration-300 ease-soft group-hover:translate-x-[5px]">
              →
            </span>
          </a>
        </div>
      </Container>
    </Section>
  );
};
