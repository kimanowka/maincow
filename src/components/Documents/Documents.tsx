import { startTransition, useCallback, useState, ViewTransition } from "react";
import { flushSync } from "react-dom";

import { SECTION } from "../../config/sections";
import { cn } from "../../utils/cn";
import { Container, Section, SectionHead } from "../ui";
import { DOCUMENTS } from "./documentList";
import { Lightbox } from "./Lightbox";

const transitionName = (index: number) => `diploma-${index}`;

export const Documents = () => {
  const [openedIndex, setOpenedIndex] = useState<number | null>(null);
  const [sharedName, setSharedName] = useState<string | null>(null);

  const show = useCallback((index: number) => {
    startTransition(() => {
      setOpenedIndex(index);
      setSharedName((current) => current ?? transitionName(index));
    });
  }, []);

  const close = useCallback(() => {
    if (openedIndex === null) return;

    flushSync(() => setSharedName(transitionName(openedIndex)));
    startTransition(() => {
      setOpenedIndex(null);
      setSharedName(null);
    });
  }, [openedIndex]);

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
            const name = transitionName(index);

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
                  {sharedName !== name && (
                    <ViewTransition name={name} share="diploma" enter="none" exit="none" default="none">
                      <img src={item.src} alt={item.alt} className="size-full object-contain object-center" />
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

      {openedIndex !== null && sharedName !== null && (
        <Lightbox
          items={DOCUMENTS}
          index={openedIndex}
          sharedName={sharedName}
          onIndexChange={show}
          onClose={close}
        />
      )}
    </Section>
  );
};
