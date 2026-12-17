import { useEffect } from "react";

export const useBodyScrollLock = (isLocked: boolean) => {
  // После кадра: смена overflow до снимка обрывает View Transition.
  useEffect(() => {
    if (!isLocked) return;

    const root = document.documentElement;
    const previousOverflow = document.body.style.overflow;
    const previousScrollBehavior = root.style.scrollBehavior;

    root.style.scrollBehavior = "auto";
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      root.style.scrollBehavior = previousScrollBehavior;
    };
  }, [isLocked]);
};
