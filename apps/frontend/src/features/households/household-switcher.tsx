"use client";

import { Check, ChevronDown, Plus, Settings } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useId } from "react";
import { usePopover } from "@/lib/use-popover";
import { useHousehold } from "./household-provider";

const ITEM =
  "flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm transition-colors hover:bg-background";

export function HouseholdSwitcher() {
  const t = useTranslations("Households");
  const { households, current, select } = useHousehold();
  const { open, setOpen, close, containerRef, buttonRef } = usePopover();
  const panelId = useId();

  return (
    <div ref={containerRef} className="relative min-w-0">
      <button
        ref={buttonRef}
        type="button"
        aria-label={t("switch")}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex max-w-44 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span className="truncate">{current.name}</span>
        <ChevronDown className="size-4 shrink-0 text-muted" aria-hidden />
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute left-0 z-20 mt-4 w-64 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-surface-raised p-2 shadow-xl shadow-black/10 origin-top-left animate-pop-in"
        >
          <p className="px-2 pb-1 pt-1 text-xs font-medium text-muted">
            {t("yourHouseholds")}
          </p>
          <ul>
            {households.map((household) => (
              <li key={household.id}>
                <button
                  type="button"
                  aria-current={household.id === current.id}
                  onClick={() => {
                    select(household.id);
                    close();
                  }}
                  className={`${ITEM} justify-between`}
                >
                  <span className="truncate">{household.name}</span>
                  {household.id === current.id && (
                    <Check
                      className="size-4 shrink-0 text-primary"
                      aria-hidden
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-2 border-t border-border pt-2">
            <Link href="/household" onClick={close} className={ITEM}>
              <Settings className="size-4" aria-hidden />
              {t("settings")}
            </Link>
            <Link href="/household/new" onClick={close} className={ITEM}>
              <Plus className="size-4" aria-hidden />
              {t("new")}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
