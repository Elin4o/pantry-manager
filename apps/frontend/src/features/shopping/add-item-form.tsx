"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/button";
import { parseQuantity, quantitySchema } from "@/lib/quantity";
import { UNITS } from "@/features/pantry/options";
import { useAddListItem } from "./queries";

type Translate = (key: string) => string;

const createSchema = (t: Translate) =>
  z.object({
    name: z
      .string()
      .trim()
      .min(1, t("validation.nameRequired"))
      .max(120, t("validation.nameMax")),
    quantity: quantitySchema(t("validation.quantity")),
    unit: z.enum(UNITS),
  });
type Values = z.infer<ReturnType<typeof createSchema>>;

const INPUT =
  "rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20";

export function AddListItemForm({
  householdId,
  listId,
}: {
  householdId: string;
  listId: string;
}) {
  const t = useTranslations("Shopping");
  const units = useTranslations("Units");
  const addItem = useAddListItem(householdId, listId);
  const [failed, setFailed] = useState(false);
  const schema = useMemo(() => createSchema(t), [t]);

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", quantity: "1", unit: "piece" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFailed(false);
    try {
      await addItem.mutateAsync({
        name: values.name,
        quantity: parseQuantity(values.quantity),
        unit: values.unit,
      });
      reset({ name: "", quantity: "1", unit: values.unit });
      setFocus("name");
    } catch {
      setFailed(true);
    }
  });

  const validationError = errors.name?.message ?? errors.quantity?.message;

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="flex flex-wrap gap-2">
        <input
          placeholder={t("itemName")}
          aria-label={t("itemName")}
          autoComplete="off"
          className={`${INPUT} min-w-0 flex-1 basis-full sm:basis-0`}
          {...register("name")}
        />
        <input
          inputMode="decimal"
          aria-label={t("quantity")}
          className={`${INPUT} w-20`}
          {...register("quantity")}
        />
        <select
          aria-label={t("unit")}
          className={`${INPUT} w-24`}
          {...register("unit")}
        >
          {UNITS.map((unit) => (
            <option key={unit} value={unit}>
              {units(unit)}
            </option>
          ))}
        </select>
        <Button disabled={isSubmitting}>{t("addItem")}</Button>
      </div>
      {(validationError || failed) && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {validationError ?? t("error")}
        </p>
      )}
    </form>
  );
}
