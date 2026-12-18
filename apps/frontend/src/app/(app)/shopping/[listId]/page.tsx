"use client";

import { ArrowLeft, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { HttpError } from "@/api/errors";
import { Button } from "@/components/button";
import { IconButton } from "@/components/icon-button";
import { ListSkeleton } from "@/components/list-skeleton";
import { useHousehold } from "@/features/households/household-provider";
import { AddListItemForm } from "@/features/shopping/add-item-form";
import {
  useDeleteList,
  useDeleteListItem,
  useShoppingList,
  useTransferBought,
  useUpdateListItem,
} from "@/features/shopping/queries";
import { useConfirm } from "@/components/confirm-dialog";
import { AnimatePresence } from "motion/react";
import { AnimatedListItem } from "@/components/animated-list-item";
import { StrikeText } from "@/components/strike-text";

export default function ShoppingListPage() {
  const t = useTranslations("Shopping");
  const common = useTranslations("Common");
  const units = useTranslations("Units");
  const router = useRouter();
  const { listId } = useParams<{ listId: string }>();
  const { current } = useHousehold();

  const {
    data: list,
    isPending,
    isError,
    error,
    refetch,
  } = useShoppingList(current.id, listId);
  const updateItem = useUpdateListItem(current.id, listId);
  const deleteItem = useDeleteListItem(current.id, listId);
  const deleteList = useDeleteList(current.id);
  const transfer = useTransferBought(current.id, listId);

  const confirm = useConfirm();

  const back = (
    <Link
      href="/shopping"
      className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
    >
      <ArrowLeft className="size-4" aria-hidden />
      {t("back")}
    </Link>
  );

  if (isPending) {
    return (
      <>
        {back}
        <div className="mt-4">
          <ListSkeleton />
        </div>
      </>
    );
  }

  if (isError) {
    const notFound = error instanceof HttpError && error.status === 404;
    return (
      <>
        {back}
        <div className="flex flex-col items-center gap-3 py-12 text-center">
          <p className="text-muted">
            {notFound ? t("notFound") : common("loadError")}
          </p>
          {!notFound && (
            <Button variant="secondary" onClick={() => void refetch()}>
              {common("retry")}
            </Button>
          )}
        </div>
      </>
    );
  }

  const completedCount = list.items.filter((item) => item.isCompleted).length;
  const hasError =
    updateItem.isError ||
    deleteItem.isError ||
    deleteList.isError ||
    transfer.isError;

  return (
    <>
      {back}
      <div className="mt-3 flex items-center justify-between gap-3">
        <h1 className="min-w-0 truncate text-2xl font-semibold tracking-tight">
          {list.name}
        </h1>
        <IconButton
          label={t("deleteList")}
          disabled={deleteList.isPending}
          onClick={async () => {
            const ok = await confirm({
              title: t("deleteList"),
              description: t("confirmDelete"),
              confirmLabel: t("deleteList"),
              tone: "danger",
            });
            if (ok)
              deleteList.mutate(list.id, {
                onSuccess: () => router.replace("/shopping"),
              });
          }}
        >
          <Trash2 className="size-4" aria-hidden />
        </IconButton>
      </div>

      <div className="mt-6">
        <AddListItemForm householdId={current.id} listId={list.id} />
      </div>

      {hasError && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger"
        >
          {t("error")}
        </p>
      )}

      <div className="mt-4">
        {list.items.length === 0 ? (
          <p className="py-12 text-center text-muted">{t("emptyItems")}</p>
        ) : (
          <ul className="divide-y divide-border/70 overflow-hidden rounded-card bg-surface shadow-card">
            <AnimatePresence initial={false}>
              {list.items.map((item) => (
                <AnimatedListItem key={item.id}>
                  <div className="flex items-center gap-3 px-4 py-3">
                    <label className="-m-2.5 flex cursor-pointer items-center p-2.5">
                      <input
                        type="checkbox"
                        className="checkbox"
                        checked={item.isCompleted}
                        aria-label={t("markBought", { name: item.name })}
                        onChange={() => {
                          transfer.reset();
                          updateItem.mutate({
                            itemId: item.id,
                            changes: { isCompleted: !item.isCompleted },
                          });
                        }}
                      />
                    </label>
                    <span className="min-w-0 flex-1">
                      <StrikeText done={item.isCompleted}>
                        {item.name}
                      </StrikeText>
                    </span>
                    {!(item.quantity === 1 && item.unit === "piece") && (
                      <span className="shrink-0 text-sm tabular-nums text-muted">
                        {t("quantityLabel", {
                          quantity: item.quantity,
                          unit: units(item.unit),
                        })}
                      </span>
                    )}
                    <IconButton
                      label={t("removeItem", { name: item.name })}
                      disabled={deleteItem.isPending}
                      onClick={() => deleteItem.mutate(item.id)}
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </IconButton>
                  </div>
                </AnimatedListItem>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>

      {list.items.length > 0 && (
        <div className="mt-4 flex flex-col gap-3">
          <Button
            onClick={() => transfer.mutate()}
            disabled={completedCount === 0 || transfer.isPending}
            className="self-start"
          >
            {t("moveToPantry", { count: completedCount })}
          </Button>
          {transfer.isSuccess && transfer.data.transferred > 0 && (
            <p
              role="status"
              className="rounded-lg bg-success-soft px-3 py-2 text-sm text-success"
            >
              {t.rich("transferred", {
                count: transfer.data.transferred,
                link: (chunks) => (
                  <Link href="/" className="font-medium underline">
                    {chunks}
                  </Link>
                ),
              })}
            </p>
          )}
        </div>
      )}
    </>
  );
}
