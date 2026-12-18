"use client";

import { Plus, Refrigerator } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonClasses } from "@/components/button";
import { useHousehold } from "@/features/households/household-provider";
import { PantryRow } from "@/features/pantry/pantry-row";
import {
  useChangeItemStatus,
  usePantryItems,
  type PantryFilters,
} from "@/features/pantry/queries";
import { useDebouncedValue } from "@/lib/use-debounced-value";
import { ListSkeleton } from "@/components/list-skeleton";
import { useToast } from "@/components/toast";

type View = "stock" | "expiring" | "consumed" | "discarded";

const VIEWS: View[] = ["stock", "expiring", "consumed", "discarded"];
const VIEW_FILTERS: Record<View, PantryFilters> = {
  stock: {},
  expiring: { expiringInDays: 7 },
  consumed: { status: "consumed" },
  discarded: { status: "discarded" },
};

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-surface hover:bg-background"
      }`}
    >
      {children}
    </button>
  );
}

export default function PantryPage() {
  const t = useTranslations("Pantry");
  const common = useTranslations("Common");
  const { current } = useHousehold();
  const [search, setSearch] = useState("");
  const [view, setView] = useState<View>("stock");
  const debouncedSearch = useDebouncedValue(search.trim(), 300);

  const { data, isPending, isError, refetch } = usePantryItems(current.id, {
    ...VIEW_FILTERS[view],
    search: debouncedSearch || undefined,
  });
  const changeStatus = useChangeItemStatus(current.id);
  const isHistory = view === "consumed" || view === "discarded";
  const toast = useToast();

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>
        <Link href="/items/new" className={buttonClasses("primary")}>
          <Plus className="size-4" aria-hidden />
          {t("add")}
        </Link>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchPlaceholder")}
          className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          {VIEWS.map((option) => (
            <Chip
              key={option}
              active={view === option}
              onClick={() => setView(option)}
            >
              {t(`view.${option}`)}
            </Chip>
          ))}
        </div>
      </div>

      {changeStatus.isError && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger"
        >
          {t("actionError")}
        </p>
      )}

      <div className="mt-4">
        {isPending ? (
          <ListSkeleton />
        ) : isError ? (
          <div className="flex flex-col items-center gap-3 py-12 text-center">
            <p className="text-muted">{common("loadError")}</p>
            <Button variant="secondary" onClick={() => void refetch()}>
              {common("retry")}
            </Button>
          </div>
        ) : data.data.length === 0 ? (
          debouncedSearch || view === "expiring" ? (
            <p className="py-12 text-center text-muted">{t("noResults")}</p>
          ) : isHistory ? (
            <p className="py-12 text-center text-muted">{t("emptyHistory")}</p>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-surface px-6 py-14 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Refrigerator className="size-6" aria-hidden />
              </span>
              <h2 className="font-medium">{t("emptyTitle")}</h2>
              <p className="max-w-xs text-sm text-muted">
                {t("emptyDescription")}
              </p>
            </div>
          )
        ) : (
          <ul className="divide-y divide-border rounded-2xl border border-border bg-surface">
            {data.data.map((item) => (
              <PantryRow
                key={item.id}
                item={item}
                pending={
                  changeStatus.isPending &&
                  changeStatus.variables?.id === item.id
                }
                onChangeStatus={(status) =>
                  changeStatus.mutate(
                    { id: item.id, status },
                    {
                      onSuccess: () => {
                        if (status === "active") return;
                        toast({
                          message: t(
                            status === "consumed"
                              ? "toastUsed"
                              : "toastDiscarded",
                            { name: item.name },
                          ),
                          actionLabel: t("undo"),
                          onAction: () =>
                            changeStatus.mutate({
                              id: item.id,
                              status: "active",
                            }),
                        });
                      },
                    },
                  )
                }
              />
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
