"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { whatsappUrl } from "@/config/site";
import { todayInCostaRica } from "@/lib/dates";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

type ModelOption = { slug: string; name: string };
type Field = "model" | "quantity" | "pickup" | "return" | "location" | "name";
type Props = { models: ModelOption[] };

export function BookingRequestForm({ models }: Props) {
  const t = useTranslations("booking");
  const locale = useLocale();
  const prefix = useId();
  const [today, setToday] = useState("");
  const [model, setModel] = useState(models[0]?.slug ?? "");
  const [quantity, setQuantity] = useState("1");
  const [pickup, setPickup] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [location, setLocation] = useState("");
  const [name, setName] = useState("");
  const [comments, setComments] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  useEffect(() => {
    setToday(todayInCostaRica());
    const requestedModel = new URLSearchParams(window.location.search).get("model");
    if (requestedModel && models.some((item) => item.slug === requestedModel)) setModel(requestedModel);
  }, [models]);

  const input =
    "w-full rounded-[0.8rem] border border-line bg-white px-4 py-3.5 text-[0.95rem] text-charcoal outline-none transition focus:border-olive focus:ring-2 focus:ring-olive/15 [color-scheme:light]";
  const label = "eyebrow mb-2 block text-[0.62rem] text-olive";

  function update<K extends Field>(field: K, setter: (value: string) => void, value: string) {
    setter(value);
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Partial<Record<Field, string>> = {};
    if (!model) next.model = t("errors.model");
    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) next.quantity = t("errors.quantity");
    if (!pickup) next.pickup = t("errors.pickup");
    else if (today && pickup < today) next.pickup = t("errors.pickupPast");
    if (!returnDate) next.return = t("errors.return");
    else if (pickup && returnDate <= pickup) next.return = t("errors.returnAfterPickup");
    if (!location.trim()) next.location = t("errors.location");
    if (!name.trim()) next.name = t("errors.name");
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const selectedModel = models.find((item) => item.slug === model);
    if (!selectedModel) return;
    const dateFormat = new Intl.DateTimeFormat(locale === "es" ? "es-CR" : "en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
    const formatDate = (value: string) => dateFormat.format(new Date(`${value}T12:00:00Z`));
    const message = [
      t("whatsappGreeting"),
      "",
      t("whatsappIntro"),
      "",
      `${t("modelLabel")}: ${selectedModel.name}`,
      `${t("quantityLabel")}: ${quantity} ${Number(quantity) === 1 ? t("atvSingular") : t("atvPlural")}`,
      `${t("pickupLabel")}: ${formatDate(pickup)}`,
      `${t("returnLabel")}: ${formatDate(returnDate)}`,
      `${t("locationLabel")}: ${location.trim()}`,
      `${t("nameLabel")}: ${name.trim()}`,
      ...(comments.trim() ? ["", `${t("commentsLabel")}:`, comments.trim()] : []),
      "",
      t("whatsappAvailability"),
      "",
      t("whatsappThanks"),
    ].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  const errorId = (field: Field) => `${prefix}-${field}-error`;

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-[1.25rem] border border-line bg-white p-5 shadow-[0_30px_80px_-40px_rgba(28,36,35,0.28)] sm:p-8 lg:p-10">
      <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <Field id={`${prefix}-model`} label={t("modelLabel")} error={errors.model} errorId={errorId("model")}>
          <select
            id={`${prefix}-model`}
            value={model}
            onChange={(event) => update("model", setModel, event.target.value)}
            aria-invalid={Boolean(errors.model)}
            aria-describedby={errors.model ? errorId("model") : undefined}
            className={input}
            required
          >
            {models.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
          </select>
        </Field>
        <Field id={`${prefix}-quantity`} label={t("quantityLabel")} error={errors.quantity} errorId={errorId("quantity")}>
          <input
            id={`${prefix}-quantity`}
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            value={quantity}
            onChange={(event) => update("quantity", setQuantity, event.target.value)}
            aria-invalid={Boolean(errors.quantity)}
            aria-describedby={errors.quantity ? errorId("quantity") : undefined}
            className={input}
            required
          />
        </Field>
        <Field id={`${prefix}-pickup`} label={t("pickupLabel")} error={errors.pickup} errorId={errorId("pickup")}>
          <input
            id={`${prefix}-pickup`}
            type="date"
            min={today || undefined}
            value={pickup}
            onChange={(event) => update("pickup", setPickup, event.target.value)}
            aria-invalid={Boolean(errors.pickup)}
            aria-describedby={errors.pickup ? errorId("pickup") : undefined}
            className={input}
            required
          />
        </Field>
        <Field id={`${prefix}-return`} label={t("returnLabel")} error={errors.return} errorId={errorId("return")}>
          <input
            id={`${prefix}-return`}
            type="date"
            min={pickup || today || undefined}
            value={returnDate}
            onChange={(event) => update("return", setReturnDate, event.target.value)}
            aria-invalid={Boolean(errors.return)}
            aria-describedby={errors.return ? errorId("return") : undefined}
            className={input}
            required
          />
        </Field>
        <Field id={`${prefix}-location`} label={t("locationLabel")} error={errors.location} errorId={errorId("location")}>
          <input
            id={`${prefix}-location`}
            type="text"
            autoComplete="street-address"
            maxLength={200}
            value={location}
            placeholder={t("locationPlaceholder")}
            onChange={(event) => update("location", setLocation, event.target.value)}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? errorId("location") : undefined}
            className={input}
            required
          />
        </Field>
        <Field id={`${prefix}-name`} label={t("nameLabel")} error={errors.name} errorId={errorId("name")}>
          <input
            id={`${prefix}-name`}
            type="text"
            autoComplete="name"
            maxLength={160}
            value={name}
            placeholder={t("namePlaceholder")}
            onChange={(event) => update("name", setName, event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? errorId("name") : undefined}
            className={input}
            required
          />
        </Field>
        <div className="sm:col-span-2">
          <label htmlFor={`${prefix}-comments`} className={label}>
            {t("commentsLabel")} <span className="normal-case tracking-normal text-ink-muted/70">· {t("optional")}</span>
          </label>
          <textarea
            id={`${prefix}-comments`}
            rows={4}
            maxLength={1000}
            value={comments}
            placeholder={t("commentsPlaceholder")}
            onChange={(event) => setComments(event.target.value)}
            className={cn(input, "resize-y")}
          />
        </div>
      </div>
      <p className="mt-7 max-w-2xl text-sm leading-relaxed text-ink-muted">{t("requestNote")}</p>
      <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
        {t("submit")}
      </Button>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  errorId,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  errorId: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow mb-2 block text-[0.62rem] text-olive">{label}</label>
      {children}
      {error ? <p id={errorId} role="alert" className="mt-2 text-sm text-danger">{error}</p> : null}
    </div>
  );
}
