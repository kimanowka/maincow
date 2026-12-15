import { cn } from "../../utils/cn";

const VARIANTS = {
  solid: "border-transparent bg-ink text-cream hover:bg-accent-dark",
  outline: "border-line hover:border-ink hover:bg-ink hover:text-cream",
  ghost:
    "border-cream/34 text-cream/94 backdrop-blur-xs hover:border-cream/70 hover:bg-cream/12",
} as const;

const SIZES = {
  sm: "h-[42px] px-5 text-xs",
  md: "h-[52px] px-[26px] text-[13.5px]",
  lg: "h-[54px] px-[34px] text-[13.5px] sm:h-[58px]",
} as const;

interface ButtonClassNameOptions {
  variant: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  fullWidth?: boolean;
}

export const buttonClassName = ({ variant, size = "md", fullWidth }: ButtonClassNameOptions) =>
  cn(
    "inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border font-medium tracking-[.06em] whitespace-nowrap uppercase transition duration-350 ease-soft",
    VARIANTS[variant],
    SIZES[size],
    fullWidth && "w-full",
  );
