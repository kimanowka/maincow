import type { ReactNode } from "react";

export const FIELD_CONTROL =
  "w-full appearance-none rounded-[11px] border border-line bg-cream px-[15px] py-[13px] text-base text-ink sm:text-[15px] transition-colors duration-300 placeholder:text-[#b4ab9d] focus:border-accent focus:bg-white focus:outline-none aria-invalid:border-error";

export const FieldError = ({ children }: { children: ReactNode }) => (
  <span className="mt-[7px] block text-xs text-error">{children}</span>
);

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}

export const Field = ({ id, label, hint, error, children }: FieldProps) => (
  <div className="mb-5">
    <label
      htmlFor={id}
      className="mb-[9px] block text-[11px] tracking-[.14em] text-muted uppercase"
    >
      {label}{" "}
      {hint && <span className="text-[11px] tracking-normal normal-case opacity-70">{hint}</span>}
    </label>
    {children}
    {error && <FieldError>{error}</FieldError>}
  </div>
);
