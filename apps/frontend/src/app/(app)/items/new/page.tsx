"use client";

import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useHousehold } from "@/features/households/household-provider";
import { EMPTY_VALUES, PantryItemForm } from "@/features/pantry/item-form";
import { useCreatePantryItem } from "@/features/pantry/queries";

export default function NewItemPage() {
  const t = useTranslations("Pantry.form");
  const router = useRouter();
  const { current } = useHousehold();
  const createItem = useCreatePantryItem(current.id);

  return (
    <div className="mx-auto max-w-xl">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {t("back")}
      </Link>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight">
        {t("title")}
      </h1>
      <PantryItemForm
        mode="create"
        defaultValues={EMPTY_VALUES}
        onSubmit={async (body) => {
          await createItem.mutateAsync(body);
          router.push("/");
        }}
      />
    </div>
  );
}
