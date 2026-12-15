import backdropImage from "../../assets/hero-backdrop.jpg";
import portraitImage from "../../assets/hero-doctor.webp";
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
      src={backdropImage}
      alt=""
      className="absolute inset-0 size-full object-cover"
    />
    <div className="pointer-events-none absolute inset-x-0 top-12 bottom-0 z-1 flex justify-center md:top-16 md:bottom-6 md:items-end">
      <img
        src={portraitImage}
        alt="Портрет пластического хирурга Александра Манько"
        fetchPriority="high"
        className="h-[108%] w-auto max-w-[min(148vw,860px)] object-cover object-[center_12%] md:h-auto md:max-h-full md:max-w-[min(48vw,620px)] md:object-contain md:object-bottom"
      />
    </div>
    <div
      className="absolute inset-0 z-2"
      style={{ background: VEIL_BACKGROUND }}
    />

    <div className="relative z-3 mx-auto w-full max-w-site px-pad pb-24 text-cream md:pr-[calc(var(--spacing-pad)+70px)] md:pb-[clamp(56px,8vw,110px)]">
      <div className="[text-shadow:0_2px_18px_rgb(12_10_8/.72),0_1px_2px_rgb(12_10_8/.55)]">
        <Eyebrow light>Эстетическая хирургия · Санкт‑Петербург</Eyebrow>
        <h1 className="mb-[26px] flex flex-col font-serif text-[clamp(64px,17vw,108px)] leading-[.88] font-light tracking-[-.025em] sm:text-[clamp(72px,13vw,184px)]">
          <span>{SITE.firstName}</span>
          <span className="pl-[clamp(0px,6vw,86px)] opacity-94">{SITE.lastName}</span>
        </h1>
        <p className="mb-10 max-w-[560px] text-[clamp(18px,1.5vw,22px)] leading-[1.7] font-light text-cream/78">
          Пластический хирург.
          <br className="max-sm:hidden" /> Не броско, но заметно.
        </p>
      </div>
      <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
        <a
          href={toAnchor(SECTION.contact)}
          className={cn(
            buttonClassName({ variant: "solid", size: "lg" }),
            "max-md:bg-cream max-md:text-ink",
          )}
        >
          Оставить заявку
        </a>
        <a
          href={toAnchor(SECTION.documents)}
          className={buttonClassName({ variant: "ghost", size: "lg" })}
        >
          Образование и аттестаты
        </a>
      </div>
    </div>

    <div className="absolute bottom-[38px] left-pad z-3 flex gap-3 md:right-[clamp(14px,2.4vw,40px)] md:bottom-[clamp(56px,8vw,110px)] md:left-auto md:flex-col">
      {RAIL_LINKS.map(({ href, label, Icon, isExternal }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(isExternal && EXTERNAL_LINK_PROPS)}
          className="grid size-[46px] place-items-center rounded-full border border-cream/30 text-cream/92 transition duration-350 ease-soft hover:-translate-y-0.5 hover:border-cream hover:bg-cream hover:text-ink"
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
