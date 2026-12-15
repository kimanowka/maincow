import { SECTION } from "../../config/sections";
import { cn } from "../../utils/cn";
import { CAROUSEL_TRACK, CarouselNav, useCarousel } from "../Carousel";
import { Container, Section, SectionHead } from "../ui";

const REVIEWS = [
  {
    author: "Анна М.",
    meta: "Увеличение груди · 2025",
    text: "Долго выбирала хирурга и не пожалела. Всё объяснили до операции, восстановление прошло спокойно. Результат естественный — никто не догадался.",
  },
  {
    author: "Ирина К.",
    meta: "Блефаропластика · 2025",
    text: "Очень внимательное отношение — на консультации разобрали все вопросы, ничего не навязывали. Отдельное спасибо за поддержку после операции.",
  },
  {
    author: "Дмитрий С.",
    meta: "Липосакция · 2024",
    text: "Пришёл с сомнениями, ушёл с уверенностью. Хирург честно сказал, что нужно и что не нужно делать. Такое отношение дорогого стоит.",
  },
  {
    author: "Екатерина В.",
    meta: "Абдоминопластика · 2024",
    text: "Восстановление прошло легче, чем ожидала. Все рекомендации были понятными, на связи 24/7. Чувствовалась настоящая забота.",
  },
] as const;

export const Reviews = () => {
  const { trackRef, canScrollPrev, canScrollNext, scrollPrev, scrollNext } =
    useCarousel<HTMLDivElement>();

  return (
    <Section id={SECTION.reviews} className="bg-sand">
      <Container>
        <SectionHead
          eyebrow="Отзывы"
          title="Что говорят пациенты"
          actions={
            <CarouselNav
              prevLabel="Предыдущие отзывы"
              nextLabel="Следующие отзывы"
              canScrollPrev={canScrollPrev}
              canScrollNext={canScrollNext}
              onPrev={scrollPrev}
              onNext={scrollNext}
            />
          }
        />
      </Container>

      <div ref={trackRef} className={cn(CAROUSEL_TRACK, "gap-[clamp(14px,1.8vw,24px)] pb-[34px]")}>
        {REVIEWS.map(({ author, meta, text }) => (
          <article
            key={author}
            className="flex min-h-[250px] w-[84vw] flex-none snap-start flex-col border border-line bg-cream p-[clamp(26px,2.4vw,36px)] sm:w-[clamp(280px,31vw,420px)]"
          >
            <div className="mb-[18px] text-[13px] tracking-[.2em] text-accent" aria-label="5 из 5">
              ★★★★★
            </div>
            <p className="mb-7 flex-1 font-serif text-[clamp(17px,1.5vw,21px)] leading-[1.5] text-ink-soft">
              «{text}»
            </p>
            <div className="flex items-center gap-3.5">
              <span className="grid size-[42px] flex-none place-items-center rounded-full border border-line bg-sand font-serif text-[17px] text-accent-dark">
                {author[0]}
              </span>
              <span>
                <strong className="block text-sm font-medium">{author}</strong>
                <small className="mt-0.5 block text-xs text-muted">{meta}</small>
              </span>
            </div>
          </article>
        ))}
      </div>

      <Container>
        <p className="mt-4 max-w-[640px] text-xs leading-[1.6] text-muted">
          Отзывы публикуются с согласия пациентов. Здесь появятся реальные отзывы с профильных
          площадок — ПроДокторов, Яндекс.Карт и других.
        </p>
      </Container>
    </Section>
  );
};
