"use client";

import { Plus, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonClasses } from "@/components/button";
import { fieldClasses } from "@/components/field-styles";
import { JarIllustration } from "@/components/illustrations";
import { ListSkeleton } from "@/components/list-skeleton";
import { useToast } from "@/components/toast";
import { useHousehold } from "@/features/households/household-provider";
import { PantryRow } from "@/features/pantry/pantry-row";
import { PantrySummary } from "@/features/pantry/pantry-summary";
import {
  useChangeItemStatus,
  usePantryItems,
  type PantryFilters,
} from "@/features/pantry/queries";
import { useDebouncedValue } from "@/lib/use-debounced-value";
import { AnimatePresence } from "motion/react";

type View = "stock" | "expiring" | "consumed" | "discarded";

const VIEWS: View[] = ["stock", "expiring", "consumed", "discarded"];
const VIEW_FILTERS: Record<View, PantryFilters> = {
  stock: {},
  expiring: { expiringInDays: 7 },
  consumed: { status: "consumed" },
  discarded: { status: "discarded" },
};

function Tab({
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
      className={`shrink-0 rounded-control px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 pointer-coarse:py-2.5 ${
        active
          ? "bg-primary text-primary-foreground shadow-card"
          : "text-muted hover:bg-surface hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

export default function PantryPage() {
  const t = useTranslations("Pantry");
  const common = useTranslations("Common");
  const toast = useToast();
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
  const isEmptyShelf =
    Boolean(data) &&
    data?.data.length === 0 &&
    !debouncedSearch &&
    view === "stock";

  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-3xl font-semibold tracking-tight">
            {t("title")}
          </h1>
          <PantrySummary
            householdId={current.id}
            onShow={() => setView("expiring")}
          />
        </div>
        <Link
          href="/items/new"
          className={`${buttonClasses("primary")} hidden shrink-0 sm:inline-flex`}
        >
          <Plus className="size-4" aria-hidden />
          {t("add")}
        </Link>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <div className="relative sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className={fieldClasses(false, "pl-9")}
          />
        </div>
        <div className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 scrollbar-none">
          {VIEWS.map((option) => (
            <Tab
              key={option}
              active={view === option}
              onClick={() => setView(option)}
            >
              {t(`view.${option}`)}
            </Tab>
          ))}
        </div>
      </div>

      {changeStatus.isError && (
        <p
          role="alert"
          className="mt-4 rounded-control bg-danger-soft px-3 py-2 text-sm text-danger"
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
            <div className="flex flex-col items-center gap-3 rounded-card bg-surface px-6 py-12 text-center shadow-card">
              <JarIllustration className="size-28 text-primary" />
              <h2 className="text-xl font-semibold">{t("emptyTitle")}</h2>
              <p className="max-w-xs text-sm text-muted">
                {t("emptyDescription")}
              </p>
              <Link
                href="/items/new"
                className={`${buttonClasses("primary")} mt-1`}
              >
                <Plus className="size-4" aria-hidden />
                {t("add")}
              </Link>
            </div>
          )
        ) : (
          <ul
            key={`${current.id}-${view}`}
            className="divide-y divide-border/70 overflow-hidden rounded-card bg-surface shadow-card"
          >
            <AnimatePresence initial={false}>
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
            </AnimatePresence>
          </ul>
        )}
      </div>

      {!isEmptyShelf && (
        <Link
          href="/items/new"
          aria-label={t("add")}
          className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-4 z-10 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-popover transition-[transform,background-color] duration-150 ease-soft hover:bg-primary-hover active:scale-95 sm:hidden"
        >
          <Plus className="size-6" aria-hidden />
        </Link>
      )}
    </>
  );
}
