import { cn } from "../../utils/cn";

export const LogoMark = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "grid size-11 flex-none place-items-center rounded-full border border-current font-serif text-[22px] leading-none opacity-92",
      className,
    )}
  >
    A
  </span>
);
