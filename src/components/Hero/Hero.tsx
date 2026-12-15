import heroImage from "../../assets/hero-doctor.jpg";
import { SECTION, toAnchor } from "../../config/sections";
import { EXTERNAL_LINK_PROPS, SITE } from "../../config/site";
import { cn } from "../../utils/cn";
import { PhoneIcon, TelegramIcon, WhatsAppIcon } from "../icons";
import { buttonClassName, Eyebrow } from "../ui";

const VEIL_BACKGROUND = [
  "linear-gradient(to top, rgb(12 10 8 / .9) 0%, rgb(12 10 8 / .52) 38%, rgb(12 10 8 / .14) 72%, rgb(12 10 8 / .34) 100%)",
  "linear-gradient(to right, rgb(12 10 8 / .55) 0%, rgb(12 10 8 / .06) 60%)",
].join(", ");

const RAIL_LINKS = [
  { href: SITE.whatsapp, label: "WhatsApp", Icon: WhatsAppIcon, isExternal: true },
  { href: SITE.telegram, label: "Telegram", Icon: TelegramIcon, isExternal: true },
  { href: SITE.phoneHref, label: "Позвонить", Icon: PhoneIcon, isExternal: false },
] as const;

export const Hero = () => (
  <section
    id={SECTION.top}
    className="relative isolate flex min-h-svh items-end overflow-hidden bg-ink"
  >
    <img
      src={heroImage}
      alt="Портрет пластического хирурга"
      fetchPriority="high"
      className="absolute inset-0 size-full animate-hero-zoom object-cover object-[50%_28%]"
    />
    <div className="absolute inset-0 z-1" style={{ background: VEIL_BACKGROUND }} />

    <div className="relative z-2 mx-auto w-full max-w-site px-pad pb-24 text-cream md:pr-[calc(var(--spacing-pad)+70px)] md:pb-[clamp(56px,8vw,110px)]">
      <div className="animate-rise-in [animation-delay:120ms]">
        <Eyebrow light>Эстетическая хирургия · Санкт‑Петербург</Eyebrow>
      </div>
      <h1 className="mb-[26px] flex animate-rise-in flex-col font-serif text-[clamp(48px,15vw,80px)] leading-[.88] font-light tracking-[-.025em] [animation-delay:240ms] sm:text-[clamp(56px,11.5vw,158px)]">
        <span>{SITE.firstName}</span>
        <span className="pl-[clamp(0px,6vw,86px)] opacity-94">{SITE.lastName}</span>
      </h1>
      <p className="mb-10 max-w-[520px] animate-rise-in text-[clamp(14.5px,1.25vw,17.5px)] leading-[1.7] font-light text-cream/78 [animation-delay:360ms]">
        Пластический хирург.
        <br className="max-sm:hidden" /> Не броско, но заметно.
      </p>

      <div className="flex animate-rise-in flex-col gap-3.5 [animation-delay:480ms] sm:flex-row sm:flex-wrap">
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

    <div className="absolute bottom-[38px] left-pad z-3 flex animate-rise-in gap-3 [animation-delay:600ms] md:right-[clamp(14px,2.4vw,40px)] md:bottom-[clamp(56px,8vw,110px)] md:left-auto md:flex-col">
      {RAIL_LINKS.map(({ href, label, Icon, isExternal }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(isExternal && EXTERNAL_LINK_PROPS)}
          className={cn(
            "grid size-[46px] place-items-center rounded-full border border-cream/30 text-cream/92 transition duration-350 ease-soft",
            "hover:-translate-y-0.5 hover:border-cream hover:bg-cream hover:text-ink",
          )}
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
