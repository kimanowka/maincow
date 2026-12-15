import { SECTION } from "../../config/sections";
import { EXTERNAL_LINK_PROPS, SITE } from "../../config/site";
import { cn } from "../../utils/cn";
import { PhoneIcon, TelegramIcon, WhatsAppIcon } from "../icons";
import { Container, Eyebrow, Heading, Section } from "../ui";
import { ContactForm } from "./ContactForm";

const MESSENGERS = [
  {
    href: SITE.whatsapp,
    title: "WhatsApp",
    subtitle: "Написать напрямую",
    Icon: WhatsAppIcon,
    iconClassName: "bg-[#25d366]",
    isExternal: true,
  },
  {
    href: SITE.telegram,
    title: "Telegram",
    subtitle: "Написать напрямую",
    Icon: TelegramIcon,
    iconClassName: "bg-[#2aabee]",
    isExternal: true,
  },
  {
    href: SITE.phoneHref,
    title: SITE.phoneDisplay,
    subtitle: "Позвонить",
    Icon: PhoneIcon,
    iconClassName: "bg-ink",
    isExternal: false,
  },
] as const;

const DETAILS = [
  {
    label: "Клиника",
    value:
      "«Health and beauty», г. Санкт-Петербург, ул. Достоевского, д. 40-44 (метро «Достоевская», «Владимирская» / «Звенигородская», «Лиговский проспект»)",
  },
  { label: "Приём", value: "Пн–Пт, 9:00–19:00" },
] as const;

export const Contact = () => (
  <Section id={SECTION.contact} className="bg-cream">
    <Container className="grid items-start gap-[clamp(40px,6vw,100px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
      <div className="max-w-[520px]">
        <Eyebrow>Связаться</Eyebrow>
        <Heading>
          Запишитесь
          <br />
          на консультацию
        </Heading>
        <p className="mb-[18px] text-muted">
          Оставьте заявку — я или ассистент свяжемся с вами в течение рабочего дня. Или напишите
          напрямую в удобный мессенджер.
        </p>

        <div className="mt-[34px] mb-10 grid gap-2.5">
          {MESSENGERS.map(({ href, title, subtitle, Icon, iconClassName, isExternal }) => (
            <a
              key={title}
              href={href}
              {...(isExternal && EXTERNAL_LINK_PROPS)}
              className="flex items-center gap-4 rounded-[14px] border border-line bg-cream px-[18px] py-3.5 transition duration-350 ease-soft hover:translate-x-1 hover:border-ink"
            >
              <span
                className={cn(
                  "grid size-10 flex-none place-items-center rounded-full text-white",
                  iconClassName,
                )}
              >
                <Icon />
              </span>
              <span>
                <strong className="block text-[14.5px] font-medium">{title}</strong>
                <small className="mt-px block text-xs text-muted">{subtitle}</small>
              </span>
            </a>
          ))}
        </div>

        <div className="grid gap-2.5 text-sm">
          {DETAILS.map(({ label, value }) => (
            <p key={label} className="flex flex-col gap-0.5 text-ink-soft sm:flex-row sm:gap-3.5">
              <span className="pt-0.5 text-xs tracking-[.1em] text-muted uppercase sm:flex-[0_0_82px]">
                {label}
              </span>
              {value}
            </p>
          ))}
        </div>
      </div>

      <div className="max-w-[520px] lg:max-w-none">
        <ContactForm />
      </div>
    </Container>
  </Section>
);
