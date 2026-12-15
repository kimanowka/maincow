import { useEffect, useRef, useState } from "react";

import { cn } from "../utils/cn";

/** Плавное появление элемента при первом попадании во вьюпорт. */
export const useReveal = <T extends Element>() => {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return {
    ref,
    revealClassName: cn(
      "transition-all duration-850 ease-soft motion-reduce:translate-y-0 motion-reduce:opacity-100",
      isVisible ? "translate-y-0 opacity-100" : "translate-y-6.5 opacity-0",
    ),
  };
};
