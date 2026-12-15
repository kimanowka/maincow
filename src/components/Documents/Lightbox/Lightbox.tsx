import { useEffect, useRef, type MouseEvent, type TouchEvent } from "react";

import { useBodyScrollLock } from "../../../hooks/useBodyScrollLock";
import { cn } from "../../../utils/cn";
import type { DocumentItem } from "../documentList";

const SWIPE_THRESHOLD_PX = 50;

const CONTROL =
  "size-12 flex-none cursor-pointer place-items-center rounded-full border border-cream/30 text-cream/90 transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink";

interface LightboxProps {
  items: readonly DocumentItem[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

export const Lightbox = ({ items, index, onIndexChange, onClose }: LightboxProps) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const item = items[index];

  useBodyScrollLock(true);

  useEffect(() => {
    const lastFocused = document.activeElement;
    closeButtonRef.current?.focus();

    return () => {
      if (lastFocused instanceof HTMLElement) lastFocused.focus();
    };
  }, []);

  const showByOffset = (offset: number) =>
    onIndexChange((index + offset + items.length) % items.length);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onIndexChange((index - 1 + items.length) % items.length);
      if (event.key === "ArrowRight") onIndexChange((index + 1) % items.length);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [index, items.length, onClose, onIndexChange]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  const handleTouchStart = (event: TouchEvent) => {
    touchStartXRef.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event: TouchEvent) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null) return;

    const deltaX = event.changedTouches[0].clientX - startX;
    if (Math.abs(deltaX) > SWIPE_THRESHOLD_PX) showByOffset(deltaX < 0 ? 1 : -1);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Просмотр документа"
      onClick={handleBackdropClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-200 flex animate-fade-in items-center justify-center gap-[clamp(10px,2vw,32px)] bg-night/92 p-[clamp(20px,4vw,48px)] backdrop-blur-sm"
    >
      <button
        ref={closeButtonRef}
        type="button"
        aria-label="Закрыть"
        onClick={onClose}
        className={cn(
          CONTROL,
          "absolute top-[clamp(16px,2.4vw,32px)] right-[clamp(16px,2.4vw,32px)] grid",
        )}
      >
        ✕
      </button>
      <button
        type="button"
        aria-label="Предыдущий"
        onClick={() => showByOffset(-1)}
        className={cn(CONTROL, "hidden sm:grid")}
      >
        ←
      </button>
      <figure
        key={item.src}
        className="flex max-h-[88vh] max-w-full animate-rise-in-fast flex-col gap-4 sm:max-w-[min(560px,72vw)]"
      >
        <img
          src={item.src}
          alt={item.caption}
          className="max-h-[78vh] max-w-full rounded bg-white object-contain shadow-[0_30px_80px_-30px_rgb(0_0_0/.8)]"
        />
        <figcaption className="text-center text-[13px] tracking-[.04em] text-cream/75">
          {item.caption}
        </figcaption>
      </figure>
      <button
        type="button"
        aria-label="Следующий"
        onClick={() => showByOffset(1)}
        className={cn(CONTROL, "hidden sm:grid")}
      >
        →
      </button>
    </div>
  );
};
