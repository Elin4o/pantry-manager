"use client";

import { ChevronRight, ShoppingBasket } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/button";
import { ListSkeleton } from "@/components/list-skeleton";
import { useHousehold } from "@/features/households/household-provider";
import { useCreateList, useShoppingLists } from "@/features/shopping/queries";

export default function ShoppingListsPage() {
  const t = useTranslations("Shopping");
  const common = useTranslations("Common");
  const router = useRouter();
  const { current } = useHousehold();
  const { data, isPending, isError, refetch } = useShoppingLists(current.id);
  const createList = useCreateList(current.id);
  const [name, setName] = useState("");

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    createList.mutate(trimmed, {
      onSuccess: (list) => {
        setName("");
        router.push(`/shopping/${list.id}`);
      },
    });
  };

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>

      <form onSubmit={onSubmit} className="mt-6 flex gap-2">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={100}
          placeholder={t("newListPlaceholder")}
          aria-label={t("newListPlaceholder")}
          className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 sm:max-w-xs sm:flex-none"
        />
        <Button disabled={createList.isPending}>{t("createList")}</Button>
      </form>
      {createList.isError && (
        <p
          role="alert"
          className="mt-3 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger"
        >
          {t("error")}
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
        ) : data.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-surface px-6 py-14 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <ShoppingBasket className="size-6" aria-hidden />
            </span>
            <h2 className="font-medium">{t("emptyTitle")}</h2>
            <p className="max-w-xs text-sm text-muted">
              {t("emptyDescription")}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border rounded-2xl border border-border bg-surface">
            {data.map((list) => (
              <li key={list.id}>
                <Link
                  href={`/shopping/${list.id}`}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-background"
                >
                  <span className="truncate font-medium">{list.name}</span>
                  <ChevronRight
                    className="size-4 shrink-0 text-muted"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
