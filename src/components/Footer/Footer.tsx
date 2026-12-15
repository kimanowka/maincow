import { EXTERNAL_LINK_PROPS, SITE } from "../../config/site";
import { Container, LogoMark } from "../ui";

const CURRENT_YEAR = new Date().getFullYear();

const LINKS = [
  { href: SITE.whatsapp, label: "WhatsApp", isExternal: true },
  { href: SITE.telegram, label: "Telegram", isExternal: true },
  { href: SITE.phoneHref, label: SITE.phoneDisplay, isExternal: false },
  { href: `mailto:${SITE.email}`, label: SITE.email, isExternal: false },
] as const;

export const Footer = () => (
  <footer className="bg-ink py-12 text-cream/80">
    <Container className="grid gap-8">
      <div className="flex items-center gap-4">
        <LogoMark className="text-cream/70" />
        <div>
          <p className="font-serif text-[24px] text-cream">{SITE.fullName}</p>
          <p className="mt-1 text-[12px] tracking-[.18em] text-cream/50 uppercase">
            пластический хирург, Санкт-Петербург
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-cream/12 pt-6">
        {LINKS.map(({ href, label, isExternal }) => (
          <a
            key={label}
            href={href}
            {...(isExternal && EXTERNAL_LINK_PROPS)}
            className="border-b border-transparent pb-[3px] text-[15px] tracking-[.03em] transition-colors duration-300 hover:border-cream/40 hover:text-cream"
          >
            {label}
          </a>
        ))}
      </div>

      <p className="max-w-[900px] text-[13px] leading-[1.75] text-cream/42">
        Информация на сайте не является публичной офертой и не заменяет консультацию врача.
        Имеются противопоказания, необходима консультация специалиста.
        <br />© {CURRENT_YEAR} {SITE.fullName}. Все права защищены.
      </p>
    </Container>
  </footer>
);
