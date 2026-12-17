import { SECTION, toAnchor } from "../../config/sections";
import { EXTERNAL_LINK_PROPS, SITE } from "../../config/site";
import { cn } from "../../utils/cn";
import { PhoneIcon, TelegramIcon, WhatsAppIcon } from "../icons";
import { buttonClassName, Eyebrow } from "../ui";

const VEIL_BACKGROUND = [
  "linear-gradient(to top, rgb(12 10 8 / .98) 0%, rgb(12 10 8 / .9) 14%, rgb(12 10 8 / .55) 32%, rgb(12 10 8 / .14) 54%, rgb(12 10 8 / .22) 100%)",
  "linear-gradient(to bottom, rgb(12 10 8 / .82) 0%, rgb(12 10 8 / .48) 14%, rgb(12 10 8 / .16) 28%, transparent 40%)",
  "linear-gradient(to right, rgb(12 10 8 / .55) 0%, rgb(12 10 8 / .04) 58%)",
].join(", ");

const RAIL_LINKS = [
  {
    href: SITE.whatsapp,
    label: "WhatsApp",
    Icon: WhatsAppIcon,
    isExternal: true,
  },
  {
    href: SITE.telegram,
    label: "Telegram",
    Icon: TelegramIcon,
    isExternal: true,
  },
  {
    href: SITE.phoneHref,
    label: "Позвонить",
    Icon: PhoneIcon,
    isExternal: false,
  },
] as const;

export const Hero = () => (
  <section
    id={SECTION.top}
    className="relative isolate flex min-h-svh items-end overflow-hidden bg-ink"
  >
    <img
      src="/og.jpg?v=3"
      alt="Портрет пластического хирурга Александра Манько"
      fetchPriority="high"
      className="absolute inset-0 size-full object-cover object-[right_center] md:object-[62%_center]"
    />
    <div
      className="absolute inset-0 z-2"
      style={{ background: VEIL_BACKGROUND }}
    />

    <div className="relative z-3 mx-auto w-full max-w-site px-pad pb-16 text-cream md:pr-[calc(var(--spacing-pad)+70px)] md:pb-[clamp(56px,8vw,110px)]">
      <div className="[text-shadow:0_2px_18px_rgb(12_10_8/.72),0_1px_2px_rgb(12_10_8/.55)]">
        <Eyebrow light className="mb-2 text-[11px] sm:mb-3.5 sm:text-[15px]">
          Эстетическая хирургия · Санкт‑Петербург
        </Eyebrow>
        <h1 className="mb-2 flex flex-col font-serif text-[clamp(40px,11vw,52px)] leading-[.92] font-light tracking-[-.025em] sm:mb-[26px] sm:text-[clamp(72px,13vw,184px)] sm:leading-[.88]">
          <span>{SITE.firstName}</span>
          <span className="opacity-94">{SITE.lastName}</span>
        </h1>
        <p className="mb-4 max-w-[560px] text-[16px] leading-snug font-light text-cream/78 sm:mb-10 sm:text-[clamp(18px,1.5vw,22px)] sm:leading-[1.7]">
          Пластический хирург
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3.5">
        <a
          href={toAnchor(SECTION.contact)}
          className={cn(
            buttonClassName({ variant: "solid", size: "lg" }),
            "max-md:h-12 max-md:bg-cream max-md:px-5 max-md:text-[15px] max-md:text-ink",
          )}
        >
          Оставить заявку
        </a>
        <a
          href={toAnchor(SECTION.documents)}
          className={cn(
            buttonClassName({ variant: "ghost", size: "lg" }),
            "max-md:h-12 max-md:px-5 max-md:text-[15px]",
          )}
        >
          Образование и аттестаты
        </a>
      </div>
    </div>

    <div className="absolute bottom-4 left-pad z-3 flex gap-2.5 md:right-[clamp(14px,2.4vw,40px)] md:bottom-[clamp(56px,8vw,110px)] md:left-auto md:flex-col md:gap-3">
      {RAIL_LINKS.map(({ href, label, Icon, isExternal }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(isExternal && EXTERNAL_LINK_PROPS)}
          className="grid size-10 place-items-center rounded-full border border-cream/30 text-cream/92 transition duration-350 ease-soft hover:-translate-y-0.5 hover:border-cream hover:bg-cream hover:text-ink md:size-[46px]"
        >
          <Icon />
        </a>
      ))}
    </div>

    <a
      href={toAnchor(SECTION.about)}
      aria-label="Листать вниз"
      className="absolute bottom-[22px] left-pad z-3 h-[54px] w-px overflow-hidden bg-cream/24 max-md:hidden"
    >
      <span className="absolute top-0 left-0 h-5 w-px animate-scroll-dot bg-cream/90" />
    </a>
  </section>
);
