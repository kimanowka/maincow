import { useEffect, useState, type FormEvent } from "react";

import { SITE } from "../../../config/site";
import { cn } from "../../../utils/cn";
import { buttonClassName } from "../../ui";
import { Field, FIELD_CONTROL, FieldError } from "./Field";
import {
  formatPhone,
  INITIAL_LEAD_VALUES,
  LEAD_TOPICS,
  validateLead,
  type LeadFormErrors,
  type LeadFormValues,
} from "./leadForm";

const SUCCESS_VISIBLE_MS = 6000;

const SELECT_CHEVRON = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%238A8174' stroke-width='1.4' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`;

export const ContactForm = () => {
  const [values, setValues] = useState<LeadFormValues>(INITIAL_LEAD_VALUES);
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!isSuccess) return;

    const timer = window.setTimeout(() => setIsSuccess(false), SUCCESS_VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [isSuccess]);

  const setField = <K extends keyof LeadFormValues>(key: K, value: LeadFormValues[K]) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateLead(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setValues(INITIAL_LEAD_VALUES);
    setIsSuccess(true);
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="relative rounded-[20px] border border-line bg-white p-[clamp(26px,3vw,40px)]"
    >
      <Field id="name" label="Имя" error={errors.name}>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Как к вам обращаться"
          autoComplete="name"
          required
          aria-invalid={Boolean(errors.name)}
          value={values.name}
          onChange={(event) => setField("name", event.target.value)}
          className={FIELD_CONTROL}
        />
      </Field>

      <Field id="phone" label="Телефон или мессенджер" error={errors.phone}>
        <input
          type="tel"
          id="phone"
          name="phone"
          placeholder="+7 (___) ___-__-__"
          autoComplete="tel"
          required
          aria-invalid={Boolean(errors.phone)}
          value={values.phone}
          onChange={(event) => setField("phone", formatPhone(event.target.value))}
          className={FIELD_CONTROL}
        />
      </Field>

      <Field id="topic" label="Интересует">
        <select
          id="topic"
          name="topic"
          value={values.topic}
          onChange={(event) => setField("topic", event.target.value as LeadFormValues["topic"])}
          className={cn(FIELD_CONTROL, "cursor-pointer bg-position-[right_16px_center] bg-no-repeat pr-10")}
          style={{ backgroundImage: SELECT_CHEVRON }}
        >
          {LEAD_TOPICS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label="Комментарий" hint="необязательно">
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Коротко о вашем вопросе"
          value={values.message}
          onChange={(event) => setField("message", event.target.value)}
          className={cn(FIELD_CONTROL, "min-h-[88px] resize-y")}
        />
      </Field>

      <label className="mt-1.5 mb-6 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          name="consent"
          required
          aria-invalid={Boolean(errors.consent)}
          checked={values.consent}
          onChange={(event) => setField("consent", event.target.checked)}
          className="peer sr-only"
        />
        <span
          className={cn(
            "relative mt-0.5 size-[19px] flex-none rounded-[5px] border border-line bg-cream transition-colors duration-250",
            "peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
            "after:absolute after:top-0.5 after:left-[5px] after:h-3 after:w-2 after:scale-0 after:rotate-40 after:border-r-[1.6px] after:border-b-[1.6px] after:border-white after:transition-transform after:duration-250 peer-checked:after:scale-100",
          )}
        />
        <span className="text-[12.5px] leading-[1.5] text-muted">
          Согласен(на) на обработку персональных данных и с{" "}
          <a
            href={SITE.privacyPolicyUrl}
            target="_blank"
            rel="noopener"
            className="border-b border-line text-ink"
          >
            политикой конфиденциальности
          </a>
        </span>
      </label>
      {errors.consent && (
        <div className="-mt-4 mb-5">
          <FieldError>{errors.consent}</FieldError>
        </div>
      )}

      <button type="submit" className={buttonClassName({ variant: "solid", size: "lg", fullWidth: true })}>
        Отправить заявку
      </button>
      <p className="mt-4 text-[11.5px] leading-[1.55] text-muted">
        Данные передаются напрямую врачу и не публикуются. Никакой рассылки и рекламы.
      </p>

      {isSuccess && (
        <div
          role="status"
          className="absolute inset-0 grid animate-rise-in-fast place-content-center gap-2 rounded-[20px] bg-white p-10 text-center"
        >
          <strong className="mb-1.5 block font-serif text-[26px] font-normal">
            Заявка отправлена
          </strong>
          <p className="text-sm text-muted">Спасибо! Свяжемся с вами в ближайшее время.</p>
        </div>
      )}
    </form>
  );
};
