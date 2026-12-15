export const LEAD_TOPICS = [
  "Консультация",
  "Пластика лица",
  "Пластика груди",
  "Пластика тела",
  "Другое",
] as const;

export interface LeadFormValues {
  name: string;
  phone: string;
  topic: (typeof LEAD_TOPICS)[number];
  message: string;
  consent: boolean;
}

export type LeadFormErrors = Partial<Record<"name" | "phone" | "consent", string>>;

export const INITIAL_LEAD_VALUES: LeadFormValues = {
  name: "",
  phone: "",
  topic: LEAD_TOPICS[0],
  message: "",
  consent: false,
};

const MIN_NAME_LENGTH = 2;
const MIN_PHONE_DIGITS = 6;
const USERNAME_PATTERN = /^@[\w.]{3,}$/;

const countDigits = (value: string) => value.replace(/\D/g, "").length;

export const validateLead = ({ name, phone, consent }: LeadFormValues): LeadFormErrors => {
  const errors: LeadFormErrors = {};
  const trimmedPhone = phone.trim();

  if (name.trim().length < MIN_NAME_LENGTH) {
    errors.name = "Укажите, пожалуйста, имя";
  }
  if (!USERNAME_PATTERN.test(trimmedPhone) && countDigits(trimmedPhone) < MIN_PHONE_DIGITS) {
    errors.phone = "Введите телефон или @username";
  }
  if (!consent) {
    errors.consent = "Без согласия мы не можем принять заявку";
  }

  return errors;
};

/** Маска +7 (XXX) XXX-XX-XX; ввод @username не трогает. */
export const formatPhone = (value: string) => {
  const digits = value.replace(/\D/g, "");
  if (!digits || value.trim().startsWith("@")) return value;

  const national = (/^[78]/.test(digits) ? digits.slice(1) : digits).slice(0, 10);

  let formatted = "+7";
  if (national.length > 0) formatted += ` (${national.slice(0, 3)}`;
  if (national.length > 3) formatted += `) ${national.slice(3, 6)}`;
  if (national.length > 6) formatted += `-${national.slice(6, 8)}`;
  if (national.length > 8) formatted += `-${national.slice(8, 10)}`;
  return formatted;
};
