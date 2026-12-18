"use client";

import { useFormatter, useTranslations } from "next-intl";
import {
  daysUntil,
  expiryTone,
  parseLocalDate,
  type ExpiryTone,
} from "./expiry";

const TONE_CLASSES: Record<ExpiryTone, string> = {
  danger: "border-danger/40 bg-danger-soft text-danger",
  warning: "border-warning/40 bg-warning-soft text-warning",
  ok: "border-success/30 bg-success-soft text-success",
  none: "border-border text-muted",
};

export const STRIPE_CLASSES: Record<ExpiryTone, string> = {
  danger: "border-l-danger",
  warning: "border-l-warning",
  ok: "border-l-success/50",
  none: "border-l-border",
};

export function ExpiryBadge({
  expirationDate,
}: {
  expirationDate: string | null;
}) {
  const t = useTranslations("Expiry");
  const format = useFormatter();

  const date = expirationDate ? parseLocalDate(expirationDate) : null;
  const days = date ? daysUntil(date) : null;

  let label: string;
  if (date === null || days === null) label = t("none");
  else if (days < 0) label = t("expired", { days: -days });
  else if (days === 0) label = t("today");
  else if (days <= 30) label = t("inDays", { days });
  else
    label = t("until", {
      date: format.dateTime(date, { dateStyle: "medium" }),
    });

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider ${TONE_CLASSES[expiryTone(days)]}`}
    >
      {label}
    </span>
  );
}
