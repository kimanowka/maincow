import { startTransition, useCallback, useState, ViewTransition } from "react";

import { SECTION } from "../../config/sections";
import { cn } from "../../utils/cn";
import { Container, Section, SectionHead } from "../ui";
import { DOCUMENTS } from "./documentList";
import { Lightbox } from "./Lightbox";

const transitionName = (index: number) => `diploma-${index}`;

export const Documents = () => {
  const [openedIndex, setOpenedIndex] = useState<number | null>(null);

  const show = useCallback((index: number) => {
    startTransition(() => setOpenedIndex(index));
  }, []);

  const close = useCallback(() => {
    startTransition(() => setOpenedIndex(null));
  }, []);

  return (
    <Section id={SECTION.documents} className="bg-cream">
      <Container>
        <SectionHead
          eyebrow="Образование"
          title="Дипломы и аттестаты"
          description="Нажмите на документ, чтобы рассмотреть."
        />

        <div className="grid items-start gap-[clamp(16px,2vw,28px)] sm:grid-cols-2">
          {DOCUMENTS.map((item, index) => {
            const image = (
              <img
                src={item.src}
                alt={item.alt}
                className="size-full object-contain object-center"
              />
            );

            return (
              <button
                key={item.src}
                type="button"
                onClick={() => show(index)}
                className="group w-full cursor-pointer text-left"
              >
                <span
                  className={cn(
                    "relative block aspect-3/2 overflow-hidden border border-line bg-white",
                    "transition duration-500 ease-soft group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_-18px_rgb(23_20_15/.35)]",
                  )}
                >
                  {openedIndex === index ? (
                    image
                  ) : (
                    <ViewTransition name={transitionName(index)} update="none">
                      {image}
                    </ViewTransition>
                  )}
                </span>
                <span className="mt-3.5 block text-base tracking-[.1em] text-muted uppercase transition-colors group-hover:text-ink">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </Container>

      {openedIndex !== null && (
        <Lightbox
          items={DOCUMENTS}
          index={openedIndex}
          onIndexChange={show}
          onClose={close}
        />
      )}
    </Section>
  );
};
