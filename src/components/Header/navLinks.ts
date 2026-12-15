import { SECTION } from "../../config/sections";

export const NAV_LINKS = [
  { id: SECTION.about, label: "О хирурге" },
  { id: SECTION.services, label: "Операции" },
  { id: SECTION.documents, label: "Образование" },
  { id: SECTION.reviews, label: "Отзывы" },
  { id: SECTION.contact, label: "Контакты" },
] as const;
