"use client";

import { Check, Trash2, Undo2 } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import Link from "next/link";
import type { components } from "@/api/schema";
import { IconButton } from "@/components/icon-button";
import { ExpiryBadge, STRIPE_CLASSES } from "./expiry-badge";
import { daysUntil, expiryTone, parseLocalDate } from "./expiry";
import { AnimatedListItem } from "@/components/animated-list-item";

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

  const expiry = item.expirationDate
    ? parseLocalDate(item.expirationDate)
    : null;
  const tone =
    item.status === "active"
      ? expiryTone(expiry ? daysUntil(expiry) : null)
      : "none";

  return (
    <AnimatedListItem>
      <div
        className={`flex flex-col gap-1.5 border-l-4 px-4 py-3 transition-colors duration-150 hover:bg-background/60 sm:flex-row sm:items-center sm:gap-3 ${STRIPE_CLASSES[tone]}`}
      >
        <Link
          href={`/items/${item.id}`}
          className="min-w-0 flex-1 rounded-control"
        >
          <p className="truncate font-serif text-[1.05rem] font-semibold leading-snug">
            {item.name}
          </p>
          <p className="text-sm tabular-nums text-muted">
            {amount} · {locations(item.location)}
          </p>
        </Link>

        <div className="flex items-center justify-between gap-1 sm:justify-end">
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
          <div className="flex items-center">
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
        </div>
      </div>
    </AnimatedListItem>
  );
}
