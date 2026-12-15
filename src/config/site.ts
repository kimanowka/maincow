const firstName = "Александр";
const lastName = "Манько";
const phone = "+79950901996";

/** Единственное место, где меняются имя и контакты — они обновятся по всему сайту. */
export const SITE = {
  firstName,
  lastName,
  fullName: `${firstName} ${lastName}`,
  phoneDisplay: "+7 (995) 090-19-96",
  phoneHref: `tel:${phone}`,
  whatsapp: `https://wa.me/${phone.slice(1)}`,
  telegram: "https://t.me/maincow",
  email: "drmanko@yandex.ru",
  privacyPolicyUrl: "#",
} as const;

export const EXTERNAL_LINK_PROPS = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
