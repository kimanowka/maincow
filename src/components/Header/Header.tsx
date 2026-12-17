import { useEffect, useState } from "react";

import { SECTION, toAnchor } from "../../config/sections";
import { SITE } from "../../config/site";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { useScrolled } from "../../hooks/useScrolled";
import { cn } from "../../utils/cn";
import { buttonClassName, Container, LogoMark } from "../ui";
import { NAV_LINKS } from "./navLinks";

const STUCK_OFFSET_PX = 60;

const BURGER_LINE =
  "absolute top-1/2 left-1/2 h-[1.4px] w-4 -translate-x-1/2 bg-current transition-transform duration-200 ease-out";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isStuck = useScrolled(STUCK_OFFSET_PX);
  const activeSectionId = useActiveSection();

  useBodyScrollLock(isMenuOpen);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-100 border-b transition-[background-color,border-color,color,padding] duration-300 ease-soft",
        isStuck
          ? "border-line bg-cream/92 py-3.5 text-ink"
          : "border-transparent py-[22px] text-cream",
      )}
    >
      {/* Размытие на самой шапке делает её контейнером для fixed-меню и задерживает открытие. */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10",
          isStuck &&
            !isMenuOpen &&
            "backdrop-blur-[14px] backdrop-saturate-120",
        )}
      />
      <Container className="flex items-center justify-between gap-7">
        <a
          href={toAnchor(SECTION.top)}
          className="flex items-center gap-[13px]"
        >
          <LogoMark />
          <span className="flex flex-col leading-[1.15]">
            <span className="font-serif text-[24px] tracking-[.01em]">
              {SITE.fullName}
            </span>
            <span className="mt-[3px] text-[13px] tracking-[.19em] uppercase opacity-62">
              пластический хирург
            </span>
          </span>
        </a>

        <nav
          id="nav"
          className={cn(
            "fixed inset-0 z-110 flex flex-col items-stretch justify-center gap-1 bg-cream px-pad text-ink transition-transform duration-300 ease-out",
            "md:pointer-events-auto md:static md:z-auto md:translate-y-0 md:flex-row md:items-center md:gap-[clamp(16px,2.1vw,34px)] md:bg-transparent md:px-0 md:text-inherit md:transition-none",
            isMenuOpen
              ? "translate-y-0"
              : "pointer-events-none -translate-y-full",
          )}
        >
          {NAV_LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={toAnchor(id)}
              onClick={closeMenu}
              className={cn(
                "relative py-1.5 font-serif text-[28px] font-light opacity-90 transition-opacity",
                "md:py-1 md:font-sans md:text-[16px] md:font-normal md:tracking-[.09em] md:uppercase md:hover:opacity-100",
                "md:after:absolute md:after:bottom-0 md:after:left-0 md:after:h-px md:after:w-full md:after:origin-left md:after:bg-current md:after:transition-transform md:after:duration-400 md:hover:after:scale-x-100",
                id === activeSectionId
                  ? "md:opacity-100 md:after:scale-x-100"
                  : "md:opacity-85 md:after:scale-x-0",
              )}
            >
              {label}
            </a>
          ))}
          <a
            href={toAnchor(SECTION.contact)}
            onClick={closeMenu}
            className={cn(
              buttonClassName({ variant: "solid", size: "sm" }),
              "mt-7 max-md:w-full max-md:px-4 max-md:text-[13px] max-md:tracking-[.04em] md:hidden",
            )}
          >
            Записаться на консультацию
          </a>
          <a
            href={SITE.phoneHref}
            className="mt-4 text-[19px] tracking-[.02em] md:hidden"
          >
            {SITE.phoneDisplay}
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={SITE.phoneHref}
            className="text-[17px] tracking-[.02em] whitespace-nowrap opacity-90 transition-opacity hover:opacity-100 max-md:hidden"
          >
            {SITE.phoneDisplay}
          </a>
          <a
            href={toAnchor(SECTION.contact)}
            className={cn(
              buttonClassName({ variant: "outline", size: "sm" }),
              "max-md:hidden",
            )}
          >
            Записаться
          </a>
          <button
            type="button"
            aria-label="Меню"
            aria-expanded={isMenuOpen}
            aria-controls="nav"
            onClick={() => setIsMenuOpen((open) => !open)}
            className={cn(
              "relative z-120 size-11 cursor-pointer touch-manipulation rounded-full border border-current opacity-90 md:hidden",
              isMenuOpen && "text-ink",
            )}
          >
            <span
              className={cn(
                BURGER_LINE,
                isMenuOpen ? "rotate-45" : "-translate-y-1",
              )}
            />
            <span
              className={cn(
                BURGER_LINE,
                isMenuOpen ? "-rotate-45" : "translate-y-1",
              )}
            />
          </button>
        </div>
      </Container>
    </header>
  );
};
