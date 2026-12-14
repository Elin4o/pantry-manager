"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import type { components } from "@/api/schema";
import { Button, buttonClasses } from "@/components/button";
import { SelectField } from "@/components/select-field";
import { TextField } from "@/components/text-field";
import { isValidQuantity, parseQuantity, quantitySchema } from "@/lib/quantity";
import { CATEGORIES, LOCATIONS, PACKAGE_UNITS, UNITS } from "./options";

type Translate = (key: string) => string;
type Body = components["schemas"]["CreatePantryItemDto"];

const createSchema = (t: Translate) =>
  z
    .object({
      name: z
        .string()
        .trim()
        .min(1, t("validation.nameRequired"))
        .max(120, t("validation.nameMax")),
      quantity: quantitySchema(t("validation.quantity")),
      unit: z.enum(UNITS),
      location: z.enum(LOCATIONS),
      category: z.enum(CATEGORIES),
      expirationDate: z.string(),
      packageSize: z.string(),
      packageUnit: z.enum(PACKAGE_UNITS),
    })
    .superRefine((values, ctx) => {
      if (values.unit !== "piece" || values.packageSize.trim() === "") return;
      if (!isValidQuantity(values.packageSize.trim())) {
        ctx.addIssue({
          code: "custom",
          path: ["packageSize"],
          message: t("validation.quantity"),
        });
      }
    });

export type PantryFormValues = z.infer<ReturnType<typeof createSchema>>;

export const EMPTY_VALUES: PantryFormValues = {
  name: "",
  quantity: "1",
  unit: "piece",
  location: "pantry",
  category: "other",
  expirationDate: "",
  packageSize: "",
  packageUnit: "g",
};

interface PantryItemFormProps {
  mode: "create" | "edit";
  defaultValues: PantryFormValues;
  onSubmit: (body: Body) => Promise<void>;
  children?: React.ReactNode;
}

export function PantryItemForm({
  mode,
  defaultValues,
  onSubmit,
  children,
}: PantryItemFormProps) {
  const t = useTranslations("Pantry.form");
  const units = useTranslations("Units");
  const locations = useTranslations("Locations");
  const categories = useTranslations("Categories");
  const [failed, setFailed] = useState(false);
  const schema = useMemo(() => createSchema(t), [t]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<PantryFormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });
  const unit = useWatch({ control, name: "unit" });

  const submit = handleSubmit(async (values) => {
    setFailed(false);
    const hasPackage =
      values.unit === "piece" && values.packageSize.trim() !== "";
    try {
      await onSubmit({
        name: values.name,
        quantity: parseQuantity(values.quantity),
        unit: values.unit,
        location: values.location,
        category: values.category,
        expirationDate: values.expirationDate || null,
        packageSize: hasPackage
          ? parseQuantity(values.packageSize.trim())
          : null,
        packageUnit: hasPackage ? values.packageUnit : null,
      });
    } catch {
      setFailed(true);
    }
  });

  return (
    <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-4">
      <TextField
        label={t("name")}
        autoComplete="off"
        error={errors.name?.message}
        {...register("name")}
      />
      <div className="grid grid-cols-2 gap-4">
        <TextField
          label={t("quantity")}
          inputMode="decimal"
          error={errors.quantity?.message}
          {...register("quantity")}
        />
        <SelectField label={t("unit")} {...register("unit")}>
          {UNITS.map((option) => (
            <option key={option} value={option}>
              {units(option)}
            </option>
          ))}
        </SelectField>
      </div>
      {unit === "piece" && (
        <div className="grid grid-cols-2 gap-4">
          <TextField
            label={t("packageSize")}
            inputMode="decimal"
            error={errors.packageSize?.message}
            {...register("packageSize")}
          />
          <SelectField label={t("packageUnit")} {...register("packageUnit")}>
            {PACKAGE_UNITS.map((option) => (
              <option key={option} value={option}>
                {units(option)}
              </option>
            ))}
          </SelectField>
        </div>
      )}
      <div className="grid grid-cols-2 gap-4">
        <SelectField label={t("location")} {...register("location")}>
          {LOCATIONS.map((option) => (
            <option key={option} value={option}>
              {locations(option)}
            </option>
          ))}
        </SelectField>
        <SelectField label={t("category")} {...register("category")}>
          {CATEGORIES.map((option) => (
            <option key={option} value={option}>
              {categories(option)}
            </option>
          ))}
        </SelectField>
      </div>
      <TextField
        label={t("expirationDate")}
        type="date"
        {...register("expirationDate")}
      />

      {failed && (
        <p
          role="alert"
          className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger"
        >
          {t("error")}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button disabled={isSubmitting}>
          {mode === "create"
            ? isSubmitting
              ? t("submitting")
              : t("submit")
            : isSubmitting
              ? t("saving")
              : t("save")}
        </Button>
        <Link href="/" className={buttonClasses("secondary")}>
          {t("cancel")}
        </Link>
        {children}
      </div>
    </form>
  );
}
