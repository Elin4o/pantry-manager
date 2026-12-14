"use client";

import { Plus, Refrigerator } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonClasses } from "@/components/button";
import { useHousehold } from "@/features/households/household-provider";
import { PantryRow } from "@/features/pantry/pantry-row";
import { usePantryItems } from "@/features/pantry/queries";
import { useDebouncedValue } from "@/lib/use-debounced-value";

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

function ListSkeleton() {
  return (
    <div
      aria-busy="true"
      className="divide-y divide-border rounded-2xl border border-border bg-surface"
    >
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center justify-between px-4 py-4">
          <div className="h-4 w-32 animate-pulse rounded bg-border" />
          <div className="h-5 w-20 animate-pulse rounded bg-border" />
        </div>
      ))}
    </div>
  );
}

export default function PantryPage() {
  const t = useTranslations("Pantry");
  const common = useTranslations("Common");
  const { current } = useHousehold();
  const [search, setSearch] = useState("");
  const [expiringOnly, setExpiringOnly] = useState(false);
  const debouncedSearch = useDebouncedValue(search.trim(), 300);

  const { data, isPending, isError, refetch } = usePantryItems(current.id, {
    search: debouncedSearch || undefined,
    expiringInDays: expiringOnly ? 7 : undefined,
  });
  const hasFilters = debouncedSearch !== "" || expiringOnly;

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>
        <Link href="/items/new" className={buttonClasses("primary")}>
          <Plus className="size-4" aria-hidden />
          {t("add")}
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchPlaceholder")}
          className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 sm:max-w-xs sm:flex-none"
        />
        <Chip active={!expiringOnly} onClick={() => setExpiringOnly(false)}>
          {t("filterAll")}
        </Chip>
        <Chip active={expiringOnly} onClick={() => setExpiringOnly(true)}>
          {t("filterExpiring")}
        </Chip>
      </div>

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
          hasFilters ? (
            <p className="py-12 text-center text-muted">{t("noResults")}</p>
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
              <PantryRow key={item.id} item={item} />
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
