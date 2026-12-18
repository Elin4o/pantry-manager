"use client";

import { useTranslations } from "next-intl";
import { daysUntil, parseLocalDate } from "./expiry";
import { usePantryItems } from "./queries";

export function PantrySummary({
  householdId,
  onShow,
}: {
  householdId: string;
  onShow: () => void;
}) {
  const t = useTranslations("Pantry.summary");
  const { data, isPending } = usePantryItems(householdId, {
    expiringInDays: 3,
  });

  if (isPending)
    return (
      <div
        className="mt-2 h-5 w-56 animate-pulse rounded bg-border"
        aria-hidden="true"
      />
    );
  if (!data) return null;

  const expired = data.data.filter(
    (item) =>
      item.expirationDate && daysUntil(parseLocalDate(item.expirationDate)) < 0,
  ).length;
  const soon = Math.max(data.total - expired, 0);

  let message: string;
  if (expired > 0 && soon > 0) message = t("both", { expired, soon });
  else if (expired > 0) message = t("expired", { count: expired });
  else if (soon > 0) message = t("soon", { count: soon });
  else message = t("fresh");

  return (
    <p className="mt-1.5 flex flex-wrap items-center gap-x-3 text-muted">
      <span>{message}</span>
      {(expired > 0 || soon > 0) && (
        <button
          type="button"
          onClick={onShow}
          className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
        >
          {t("show")}
        </button>
      )}
    </p>
  );
}
