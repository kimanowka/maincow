const ROUND_BUTTON =
  "inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-line transition-colors duration-300 enabled:hover:border-ink enabled:hover:bg-ink enabled:hover:text-cream disabled:cursor-default disabled:opacity-30";

interface CarouselNavProps {
  prevLabel: string;
  nextLabel: string;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export const CarouselNav = ({
  prevLabel,
  nextLabel,
  canScrollPrev,
  canScrollNext,
  onPrev,
  onNext,
}: CarouselNavProps) => (
  <div className="flex flex-none gap-2.5 max-sm:hidden">
    <button
      type="button"
      className={ROUND_BUTTON}
      aria-label={prevLabel}
      disabled={!canScrollPrev}
      onClick={onPrev}
    >
      ←
    </button>
    <button
      type="button"
      className={ROUND_BUTTON}
      aria-label={nextLabel}
      disabled={!canScrollNext}
      onClick={onNext}
    >
      →
    </button>
  </div>
);
