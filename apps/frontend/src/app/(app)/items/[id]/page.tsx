"use client";

import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { HttpError } from "@/api/errors";
import { Button } from "@/components/button";
import { ListSkeleton } from "@/components/list-skeleton";
import { useHousehold } from "@/features/households/household-provider";
import {
  PantryItemForm,
  type PantryFormValues,
} from "@/features/pantry/item-form";
import { PACKAGE_UNITS } from "@/features/pantry/options";
import {
  useDeletePantryItem,
  usePantryItem,
  useUpdatePantryItem,
} from "@/features/pantry/queries";
import { useConfirm } from "@/components/confirm-dialog";

export default function EditItemPage() {
  const t = useTranslations("Pantry.form");
  const common = useTranslations("Common");
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const { current } = useHousehold();

  const {
    data: item,
    isPending,
    isError,
    error,
    refetch,
  } = usePantryItem(current.id, id);
  const update = useUpdatePantryItem(current.id, id);
  const remove = useDeletePantryItem(current.id);

  const confirm = useConfirm();

  const back = (
    <Link
      href="/"
      className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
    >
      <ArrowLeft className="size-4" aria-hidden />
      {t("back")}
    </Link>
  );

  if (isPending) {
    return (
      <div className="mx-auto max-w-xl">
        {back}
        <div className="mt-4">
          <ListSkeleton />
        </div>
      </div>
    );
  }

  if (isError) {
    const notFound = error instanceof HttpError && error.status === 404;
    return (
      <div className="mx-auto max-w-xl">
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
      </div>
    );
  }

  const defaultValues: PantryFormValues = {
    name: item.name,
    quantity: String(item.quantity),
    unit: item.unit,
    location: item.location,
    category: item.category,
    expirationDate: item.expirationDate ?? "",
    packageSize: item.packageSize === null ? "" : String(item.packageSize),
    packageUnit: PACKAGE_UNITS.find((unit) => unit === item.packageUnit) ?? "g",
  };

  return (
    <div className="mx-auto max-w-xl">
      {back}
      <h1 className="mt-3 text-2xl font-semibold tracking-tight">
        {t("editTitle")}
      </h1>
      <PantryItemForm
        key={item.id}
        mode="edit"
        defaultValues={defaultValues}
        onSubmit={async (body) => {
          await update.mutateAsync(body);
          router.push("/");
        }}
      >
        <Button
          type="button"
          variant="secondary"
          className="text-danger sm:ml-auto"
          disabled={remove.isPending}
          onClick={async () => {
            const ok = await confirm({
              title: t("delete"),
              description: t("confirmDelete"),
              confirmLabel: t("delete"),
              tone: "danger",
            });
            if (ok)
              remove.mutate(item.id, { onSuccess: () => router.replace("/") });
          }}
        >
          {t("delete")}
        </Button>
      </PantryItemForm>
      {remove.isError && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger"
        >
          {t("error")}
        </p>
      )}
    </div>
  );
}
