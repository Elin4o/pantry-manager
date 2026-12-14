"use client";

import { useFormatter, useTranslations } from "next-intl";
import {
  daysUntil,
  expiryTone,
  parseLocalDate,
  type ExpiryTone,
} from "./expiry";

const TONE_CLASSES: Record<ExpiryTone, string> = {
  danger: "bg-danger-soft text-danger",
  warning: "bg-warning-soft text-warning",
  ok: "bg-success-soft text-success",
  none: "bg-border text-muted",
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
      className={`shrink-0 rounded-md px-2 py-1 text-xs font-medium ${TONE_CLASSES[expiryTone(days)]}`}
    >
      {label}
    </span>
  );
}
