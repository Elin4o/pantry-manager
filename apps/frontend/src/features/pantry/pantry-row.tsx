"use client";

import { useTranslations } from "next-intl";
import type { components } from "@/api/schema";
import { ExpiryBadge } from "./expiry-badge";

type Item = components["schemas"]["PantryItemResponseDto"];

export function PantryRow({ item }: { item: Item }) {
  const t = useTranslations("Pantry");
  const units = useTranslations("Units");
  const locations = useTranslations("Locations");

  const amount =
    item.unit === "piece" &&
    item.packageSize !== null &&
    item.packageUnit !== null
      ? t("packaged", {
          quantity: item.quantity,
          size: item.packageSize,
          unit: units(item.packageUnit),
        })
      : t("quantity", { quantity: item.quantity, unit: units(item.unit) });

  return (
    <li className="flex items-center justify-between gap-3 px-4 py-3">
      <div className="min-w-0">
        <p className="truncate font-medium">{item.name}</p>
        <p className="text-sm text-muted">
          {amount} · {locations(item.location)}
        </p>
      </div>
      <ExpiryBadge expirationDate={item.expirationDate} />
    </li>
  );
}
