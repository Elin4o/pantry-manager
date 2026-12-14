"use client";

import { Check, Trash2, Undo2 } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import type { components } from "@/api/schema";
import { IconButton } from "@/components/icon-button";
import { ExpiryBadge } from "./expiry-badge";
import Link from "next/link";

type Item = components["schemas"]["PantryItemResponseDto"];
type Status = Item["status"];

interface PantryRowProps {
  item: Item;
  pending: boolean;
  onChangeStatus: (status: Status) => void;
}

export function PantryRow({ item, pending, onChangeStatus }: PantryRowProps) {
  const t = useTranslations("Pantry");
  const units = useTranslations("Units");
  const locations = useTranslations("Locations");
  const format = useFormatter();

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

  const changedOn = item.statusChangedAt
    ? format.dateTime(new Date(item.statusChangedAt), { dateStyle: "medium" })
    : null;

  return (
    <li className="flex items-center justify-between gap-2 px-4 py-3">
      <Link
        href={`/items/${item.id}`}
        className="min-w-0 flex-1 rounded-lg focus-visible:outline-2 focus-visible:outline-primary"
      >
        <p className="truncate font-medium">{item.name}</p>
        <p className="text-sm text-muted">
          {amount} · {locations(item.location)}
        </p>
      </Link>
      <div className="flex shrink-0 items-center gap-1">
        {item.status === "active" ? (
          <ExpiryBadge expirationDate={item.expirationDate} />
        ) : (
          changedOn && (
            <span className="text-xs text-muted">
              {t(item.status === "consumed" ? "consumedOn" : "discardedOn", {
                date: changedOn,
              })}
            </span>
          )
        )}
        {item.status === "active" ? (
          <>
            <IconButton
              label={t("markUsed")}
              disabled={pending}
              onClick={() => onChangeStatus("consumed")}
            >
              <Check className="size-4" aria-hidden />
            </IconButton>
            <IconButton
              label={t("discard")}
              disabled={pending}
              onClick={() => onChangeStatus("discarded")}
            >
              <Trash2 className="size-4" aria-hidden />
            </IconButton>
          </>
        ) : (
          <IconButton
            label={t("restore")}
            disabled={pending}
            onClick={() => onChangeStatus("active")}
          >
            <Undo2 className="size-4" aria-hidden />
          </IconButton>
        )}
      </div>
    </li>
  );
}
