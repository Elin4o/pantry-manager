"use client";

import { useTranslations } from "next-intl";
import { useHousehold } from "./household-provider";

export function HouseholdSwitcher() {
  const t = useTranslations("Households");
  const { households, current, select } = useHousehold();

  if (households.length < 2) {
    return <span className="truncate text-sm text-muted">{current.name}</span>;
  }

  return (
    <select
      aria-label={t("switch")}
      value={current.id}
      onChange={(event) => select(event.target.value)}
      className="max-w-40 rounded-lg border border-border bg-surface px-2 py-1.5 text-sm"
    >
      {households.map((household) => (
        <option key={household.id} value={household.id}>
          {household.name}
        </option>
      ))}
    </select>
  );
}
