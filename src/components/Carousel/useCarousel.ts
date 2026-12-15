import { useEffect, useRef, useState } from "react";

const EDGE_TOLERANCE_PX = 2;
const FALLBACK_STEP_PX = 320;
const ITEMS_PER_STEP = 2;

/** Горизонтальная лента со scroll-snap: состояние стрелок и прокрутка на два элемента. */
export const useCarousel = <T extends HTMLElement>() => {
  const trackRef = useRef<T>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const sync = () => {
      const maxScroll = track.scrollWidth - track.clientWidth - EDGE_TOLERANCE_PX;
      setCanScrollPrev(track.scrollLeft > EDGE_TOLERANCE_PX);
      setCanScrollNext(track.scrollLeft < maxScroll);
    };

    const resizeObserver = new ResizeObserver(sync);
    resizeObserver.observe(track);
    track.addEventListener("scroll", sync, { passive: true });

    return () => {
      resizeObserver.disconnect();
      track.removeEventListener("scroll", sync);
    };
  }, []);

  const scrollByItems = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;

    const firstItem = track.firstElementChild;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = firstItem ? firstItem.getBoundingClientRect().width + gap : FALLBACK_STEP_PX;

    track.scrollBy({ left: direction * step * ITEMS_PER_STEP, behavior: "smooth" });
  };

  return {
    trackRef,
    canScrollPrev,
    canScrollNext,
    scrollPrev: () => scrollByItems(-1),
    scrollNext: () => scrollByItems(1),
  };
};
