import { useState } from "react";

import { SECTION } from "../../config/sections";
import { cn } from "../../utils/cn";
import { CAROUSEL_TRACK, CarouselNav, useCarousel } from "../Carousel";
import { Container, SectionHead } from "../ui";
import { DOCUMENTS } from "./documentList";
import { Lightbox } from "./Lightbox";

export const Documents = () => {
  const { trackRef, canScrollPrev, canScrollNext, scrollPrev, scrollNext } =
    useCarousel<HTMLDivElement>();
  const [openedIndex, setOpenedIndex] = useState<number | null>(null);

  return (
    <section
      id={SECTION.documents}
      className="bg-cream pt-16 pb-[clamp(40px,5vw,70px)] sm:pt-section"
    >
      <Container>
        <SectionHead
          eyebrow="Образование"
          title="Дипломы и аттестаты"
          description="Нажмите на документ, чтобы рассмотреть — здесь будут сканы диплома, сертификата специалиста, аттестата и свидетельств о повышении квалификации."
          actions={
            <CarouselNav
              prevLabel="Предыдущие документы"
              nextLabel="Следующие документы"
              canScrollPrev={canScrollPrev}
              canScrollNext={canScrollNext}
              onPrev={scrollPrev}
              onNext={scrollNext}
            />
          }
        />
      </Container>

      <div
        ref={trackRef}
        className={cn(CAROUSEL_TRACK, "mt-2 gap-[clamp(14px,1.8vw,26px)] pb-[30px]")}
      >
        {DOCUMENTS.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setOpenedIndex(index)}
            className="group w-[62vw] flex-none cursor-pointer snap-start text-left sm:w-[clamp(190px,20vw,260px)]"
          >
            <span
              className={cn(
                "relative block aspect-5/7 overflow-hidden border border-line bg-sand shadow-[0_1px_2px_rgb(23_20_15/.05)] transition duration-500 ease-soft",
                "group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_-18px_rgb(23_20_15/.35)]",
                "after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(160deg,rgb(255_255_255/.5),transparent_45%)] after:opacity-70 after:transition-opacity after:duration-500 group-hover:after:opacity-25",
              )}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 ease-soft group-hover:scale-103"
              />
            </span>
            <span className="mt-3.5 block text-xs tracking-[.1em] text-muted uppercase transition-colors group-hover:text-ink">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {openedIndex !== null && (
        <Lightbox
          items={DOCUMENTS}
          index={openedIndex}
          onIndexChange={setOpenedIndex}
          onClose={() => setOpenedIndex(null)}
        />
      )}
    </section>
  );
};
