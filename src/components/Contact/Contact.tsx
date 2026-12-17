import { SECTION } from "../../config/sections";
import { EXTERNAL_LINK_PROPS, SITE } from "../../config/site";
import { PhoneIcon, TelegramIcon, WhatsAppIcon } from "../icons";
import { Container, Eyebrow, Heading, Section } from "../ui";
import { ContactForm } from "./ContactForm";

const MESSENGERS = [
  {
    href: SITE.whatsapp,
    title: "WhatsApp",
    subtitle: "Написать напрямую",
    Icon: WhatsAppIcon,
    isExternal: true,
  },
  {
    href: SITE.telegram,
    title: "Telegram",
    subtitle: "Написать напрямую",
    Icon: TelegramIcon,
    isExternal: true,
  },
  {
    href: SITE.phoneHref,
    title: SITE.phoneDisplay,
    subtitle: "Позвонить",
    Icon: PhoneIcon,
    isExternal: false,
  },
] as const;

const CLINIC_MAP_URL =
  "https://yandex.ru/maps/?ll=30.345821,59.922627&z=17&pt=30.345821,59.922627&text=Health%20and%20beauty";

const DETAILS = [
  {
    label: "Клиника",
    value:
      "«Health and beauty», г. Санкт-Петербург, ул. Достоевского, д. 40-44 (метро «Достоевская», «Владимирская» / «Звенигородская», «Лиговский проспект»)",
    mapUrl: CLINIC_MAP_URL,
  },
  { label: "Приём", value: "Пн–Пт, 9:00–19:00" },
] as const;

export const Contact = () => (
  <Section id={SECTION.contact} className="bg-cream">
    <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-16">
      <div className="max-w-[520px]">
        <Eyebrow>Связаться</Eyebrow>
        <Heading>
          Запишитесь
          <br />
          на консультацию
        </Heading>
        <p className="mb-[18px] text-[19px] text-muted">
          Оставьте заявку — я или ассистент свяжемся с вами в течение рабочего
          дня. Или напишите напрямую в удобный мессенджер.
        </p>

        <div className="mt-7 mb-8 grid gap-2">
          {MESSENGERS.map(({ href, title, subtitle, Icon, isExternal }) => (
            <a
              key={title}
              href={href}
              {...(isExternal && EXTERNAL_LINK_PROPS)}
              className="flex items-center gap-4 rounded-[14px] border border-line bg-cream px-[18px] py-3.5 transition duration-350 ease-soft hover:translate-x-1 hover:border-ink"
            >
              <span className="grid size-10 flex-none place-items-center rounded-full bg-ink text-cream">
                <Icon />
              </span>
              <span>
                <strong className="block text-[18px] font-medium">
                  {title}
                </strong>
                <small className="mt-px block text-base text-muted">
                  {subtitle}
                </small>
              </span>
            </a>
          ))}
        </div>

        <div className="grid gap-2.5 text-lg">
          {DETAILS.map((detail) => (
            <p
              key={detail.label}
              className="flex flex-col gap-0.5 text-ink-soft sm:flex-row sm:gap-3.5"
            >
              <span className="pt-0.5 text-base tracking-[.1em] text-muted uppercase sm:flex-[0_0_108px]">
                {detail.label}
              </span>
              <span>
                {detail.value}
                {"mapUrl" in detail && (
                  <a
                    href={detail.mapUrl}
                    {...EXTERNAL_LINK_PROPS}
                    className="mt-1 block w-fit text-base text-accent underline decoration-accent/30 underline-offset-[3px] transition-colors hover:text-accent-dark"
                  >
                    Посмотреть на карте
                  </a>
                )}
              </span>
            </p>
          ))}
        </div>
      </div>

      <ContactForm />
    </Container>
  </Section>
);
