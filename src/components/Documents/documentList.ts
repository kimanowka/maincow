import residencyDiploma from "../../assets/documents/diploma-residency.jpg";
import specialistDiploma from "../../assets/documents/diploma-specialist.jpg";

export interface DocumentItem {
  src: string;
  /** Короткая подпись под превью. */
  label: string;
  /** Полное название — подпись в лайтбоксе. */
  caption: string;
  alt: string;
}

export const DOCUMENTS: readonly DocumentItem[] = [
  {
    src: specialistDiploma,
    label: "Диплом специалиста",
    caption:
      "Диплом специалиста по специальности «Лечебное дело», Военно-медицинская академия имени С. М. Кирова, 2019",
    alt: "Диплом специалиста Манько Александра Сергеевича по специальности «Лечебное дело»",
  },
  {
    src: residencyDiploma,
    label: "Диплом ординатуры",
    caption:
      "Диплом об окончании ординатуры по специальности «Пластическая хирургия», СЗГМУ имени И. И. Мечникова, 2023",
    alt: "Диплом об окончании ординатуры Манько Александра Сергеевича по специальности «Пластическая хирургия»",
  },
];
