"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Send } from "lucide-react";
import { ADDONS, ADDON_BY_ID, type AddonId } from "@/lib/addons";
import { pushDataLayer } from "@/lib/analytics";

const REQUEST_TYPES = [
  { value: "new_policy", label: "Новый полис" },
  { value: "renewal", label: "Продлить полис" },
  { value: "compare", label: "Пока сравниваю варианты" },
] as const;

type RequestType = (typeof REQUEST_TYPES)[number]["value"];

type FormState = {
  name: string;
  phone: string;
  contact: string;
  city: string;
  bank: string;
  requestType: RequestType | "";
  comment: string;
};

type LeadResponse = {
  success?: boolean;
  error?: string;
  message?: string;
};

const initialFormState: FormState = {
  name: "",
  phone: "",
  contact: "",
  city: "",
  bank: "",
  requestType: "",
  comment: "",
};

export function LeadForm({
  selectedAddonIds,
  onAddonToggle,
}: {
  selectedAddonIds: AddonId[];
  onAddonToggle: (addonId: AddonId) => void;
}) {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedAddonTitles = useMemo(
    () => selectedAddonIds.map((id) => ADDON_BY_ID[id].title),
    [selectedAddonIds],
  );

  function updateField<Field extends keyof FormState>(
    field: Field,
    value: FormState[Field],
  ) {
    setForm((current) => ({ ...current, [field]: value }));
    setError(null);
    setSuccessMessage(null);
  }

  function validateForm() {
    if (!form.name.trim()) {
      return "Укажите имя.";
    }

    const phoneSymbolsCount = form.phone.trim().length;
    const phoneDigitsCount = form.phone.replace(/\D/g, "").length;

    if (phoneSymbolsCount < 10 || phoneDigitsCount < 10) {
      return "Укажите телефон: минимум 10 символов.";
    }

    if (!form.requestType) {
      return "Выберите, что нужно сделать.";
    }

    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setSuccessMessage(null);
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          selectedAddonIds,
          source: "landing",
        }),
      });

      const result = (await response.json().catch(() => null)) as LeadResponse | null;

      if (!response.ok || result?.success === false) {
        throw new Error(result?.error ?? result?.message ?? "Lead request failed");
      }

      pushDataLayer({
        event: "lead_submitted",
        hasAddons: selectedAddonIds.length > 0,
        selectedAddonsCount: selectedAddonIds.length,
        selectedAddons: selectedAddonTitles,
        requestType: form.requestType,
      });

      setSuccessMessage("Заявка отправлена. Страховой агент свяжется с вами");
    } catch {
      setError("Не удалось отправить заявку. Проверьте данные или попробуйте позже");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="lead-form" className="bg-[#F3F7FA] py-14 sm:py-16 lg:py-20">
      <div className="section-shell">
        <div className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-soft lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="bg-paper p-5 sm:p-7 lg:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-accent">
              Заявка страховому агенту
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-navy sm:text-4xl">
              Оставьте заявку страховому агенту
            </h2>
            <p className="mt-4 text-base leading-7 text-graphite">
              Страховой агент свяжется с вами, уточнит банк, параметры квартиры
              и поможет подобрать базовый полис или расширенную защиту.
            </p>

            <div className="relative mt-7 overflow-hidden rounded-xl border border-line bg-white">
              <Image
                src="/images/documents-cta.png"
                alt="Документы, ключи и ноутбук на столе"
                width={820}
                height={620}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="mt-6 rounded-xl border border-line bg-white p-5">
              <h3 className="text-base font-bold text-navy">
                Выбранные дополнительные модули
              </h3>
              {selectedAddonTitles.length > 0 ? (
                <>
                  <p className="mt-3 text-sm leading-6 text-graphite">
                    Эти модули попадут в заявку страховому агенту.
                  </p>
                  <ul className="mt-4 space-y-2">
                    {selectedAddonTitles.map((title) => (
                      <li key={title} className="flex gap-2 text-sm text-graphite">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                        <span>{title}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-3 text-sm leading-6 text-graphite">
                  Можно оставить только базовую заявку. Дополнительные модули
                  выбираются по желанию.
                </p>
              )}
            </div>
          </aside>

          <form onSubmit={handleSubmit} className="p-5 sm:p-7 lg:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Имя" htmlFor="name" required>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  autoComplete="name"
                  className="focus-ring w-full rounded-md border border-line px-4 py-3 text-base text-ink placeholder:text-slate-400"
                  placeholder="Как к вам обращаться"
                />
              </Field>

              <Field label="Телефон" htmlFor="phone" required>
                <input
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  autoComplete="tel"
                  inputMode="tel"
                  className="focus-ring w-full rounded-md border border-line px-4 py-3 text-base text-ink placeholder:text-slate-400"
                  placeholder="+7 900 000-00-00"
                />
              </Field>

              <Field label="Telegram или email" htmlFor="contact">
                <input
                  id="contact"
                  name="contact"
                  value={form.contact}
                  onChange={(event) => updateField("contact", event.target.value)}
                  autoComplete="email"
                  className="focus-ring w-full rounded-md border border-line px-4 py-3 text-base text-ink placeholder:text-slate-400"
                  placeholder="@username или email"
                />
              </Field>

              <Field label="Город" htmlFor="city">
                <input
                  id="city"
                  name="city"
                  value={form.city}
                  onChange={(event) => updateField("city", event.target.value)}
                  autoComplete="address-level2"
                  className="focus-ring w-full rounded-md border border-line px-4 py-3 text-base text-ink placeholder:text-slate-400"
                  placeholder="Например, Москва"
                />
              </Field>

              <Field label="Банк" htmlFor="bank" className="sm:col-span-2">
                <input
                  id="bank"
                  name="bank"
                  value={form.bank}
                  onChange={(event) => updateField("bank", event.target.value)}
                  className="focus-ring w-full rounded-md border border-line px-4 py-3 text-base text-ink placeholder:text-slate-400"
                  placeholder="Если уже знаете банк"
                />
              </Field>
            </div>

            <fieldset className="mt-7">
              <legend className="text-base font-bold text-navy">
                Что нужно сделать <span className="text-accent">*</span>
              </legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {REQUEST_TYPES.map((type) => (
                  <label
                    key={type.value}
                    className={`cursor-pointer rounded-lg border px-4 py-3 text-sm font-bold transition-colors ${
                      form.requestType === type.value
                        ? "border-accent bg-accentSoft text-accent"
                        : "border-line bg-white text-graphite hover:border-accent"
                    }`}
                  >
                    <input
                      type="radio"
                      name="requestType"
                      value={type.value}
                      checked={form.requestType === type.value}
                      onChange={() => updateField("requestType", type.value)}
                      className="sr-only"
                    />
                    {type.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-7">
              <legend className="text-base font-bold text-navy">
                Дополнительные модули
              </legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {ADDONS.map((addon) => {
                  const isSelected = selectedAddonIds.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors ${
                        isSelected
                          ? "border-accent bg-accentSoft"
                          : "border-line bg-white hover:border-accent"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onAddonToggle(addon.id)}
                        className="mt-1 h-5 w-5 rounded border-line text-accent focus:ring-accent"
                      />
                      <span>
                        <span className="block text-sm font-bold text-navy">
                          {addon.title}
                        </span>
                        <span className="mt-1 block text-sm leading-6 text-graphite">
                          {addon.description}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <Field label="Комментарий" htmlFor="comment" className="mt-7">
              <textarea
                id="comment"
                name="comment"
                value={form.comment}
                onChange={(event) => updateField("comment", event.target.value)}
                rows={4}
                className="focus-ring w-full resize-y rounded-md border border-line px-4 py-3 text-base text-ink placeholder:text-slate-400"
                placeholder="Можно указать банк, срок продления или вопрос. Паспортные данные и номер договора не нужны."
              />
            </Field>

            {error ? (
              <div
                className="mt-5 flex gap-3 rounded-lg border border-[#F0C9C9] bg-[#FFF5F5] p-4 text-sm leading-6 text-[#8A1F1F]"
                role="alert"
              >
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            ) : null}

            {successMessage ? (
              <div
                className="mt-5 flex gap-3 rounded-lg border border-[#BFE3D8] bg-accentSoft p-4 text-sm leading-6 text-accent"
                role="status"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{successMessage}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-base font-bold text-white transition-colors hover:bg-[#0D625C] disabled:cursor-not-allowed disabled:bg-[#87B8B2]"
            >
              <Send className="h-5 w-5" aria-hidden="true" />
              {isSubmitting ? "Отправляем..." : "Отправить заявку"}
            </button>

            <p className="mt-4 text-xs leading-5 text-graphite">
              После отправки заявки страховой агент получит ваши данные и
              выбранные модули. Не указывайте паспортные данные, номер договора
              и другую чувствительную информацию в этой форме.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  required = false,
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className={`block ${className}`}>
      <span className="mb-2 block text-sm font-bold text-navy">
        {label} {required ? <span className="text-accent">*</span> : null}
      </span>
      {children}
    </label>
  );
}
