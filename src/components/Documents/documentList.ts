import diploma from "../../assets/documents/doc-1.jpg";
import specialistCertificate from "../../assets/documents/doc-2.jpg";
import doctorAttestation from "../../assets/documents/doc-3.jpg";
import membership from "../../assets/documents/doc-4.jpg";
import qualification from "../../assets/documents/doc-5.jpg";
import gratitude from "../../assets/documents/doc-6.jpg";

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
    src: diploma,
    label: "Диплом",
    caption: "Диплом о высшем медицинском образовании",
    alt: "Диплом о высшем медицинском образовании",
  },
  {
    src: specialistCertificate,
    label: "Сертификат специалиста",
    caption: "Сертификат специалиста «Пластическая хирургия»",
    alt: "Сертификат специалиста по пластической хирургии",
  },
  {
    src: doctorAttestation,
    label: "Аттестат врача",
    caption: "Аттестат врача-специалиста, высшая категория",
    alt: "Аттестат врача-специалиста",
  },
  {
    src: membership,
    label: "Членство в обществе",
    caption: "Свидетельство о членстве в профессиональном обществе",
    alt: "Свидетельство о членстве в обществе",
  },
  {
    src: qualification,
    label: "Повышение квалификации",
    caption: "Сертификат о повышении квалификации",
    alt: "Сертификат о повышении квалификации",
  },
  {
    src: gratitude,
    label: "Благодарность",
    caption: "Благодарность за вклад в развитие эстетической медицины",
    alt: "Благодарность",
  },
];
