export const SECTION = {
  top: "top",
  about: "about",
  services: "services",
  documents: "documents",
  reviews: "reviews",
  contact: "contact",
} as const;

type SectionId = (typeof SECTION)[keyof typeof SECTION];

export const toAnchor = (id: SectionId) => `#${id}`;
