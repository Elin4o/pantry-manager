"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button, buttonClasses } from "@/components/button";
import { SelectField } from "@/components/select-field";
import { TextField } from "@/components/text-field";
import { useHousehold } from "@/features/households/household-provider";
import { CATEGORIES, LOCATIONS, UNITS } from "@/features/pantry/options";
import { useCreatePantryItem } from "@/features/pantry/queries";

type Translate = (key: string) => string;

const createSchema = (t: Translate) =>
  z.object({
    name: z
      .string()
      .trim()
      .min(1, t("validation.nameRequired"))
      .max(120, t("validation.nameMax")),
    quantity: z
      .string()
      .regex(/^\d{1,7}([.,]\d{1,3})?$/, t("validation.quantity"))
      .refine(
        (value) => Number(value.replace(",", ".")) > 0,
        t("validation.quantity"),
      ),
    unit: z.enum(UNITS),
    location: z.enum(LOCATIONS),
    category: z.enum(CATEGORIES),
    expirationDate: z.string(),
  });
type Values = z.infer<ReturnType<typeof createSchema>>;

export default function NewItemPage() {
  const t = useTranslations("Pantry.form");
  const units = useTranslations("Units");
  const locations = useTranslations("Locations");
  const categories = useTranslations("Categories");
  const router = useRouter();
  const { current } = useHousehold();
  const createItem = useCreatePantryItem(current.id);
  const [failed, setFailed] = useState(false);
  const schema = useMemo(() => createSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      quantity: "1",
      unit: "piece",
      location: "pantry",
      category: "other",
      expirationDate: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFailed(false);
    try {
      await createItem.mutateAsync({
        name: values.name,
        quantity: Number(values.quantity.replace(",", ".")),
        unit: values.unit,
        location: values.location,
        category: values.category,
        expirationDate: values.expirationDate || null,
      });
      router.push("/");
    } catch {
      setFailed(true);
    }
  });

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

      <form onSubmit={onSubmit} noValidate className="mt-6 flex flex-col gap-4">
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
            {UNITS.map((unit) => (
              <option key={unit} value={unit}>
                {units(unit)}
              </option>
            ))}
          </SelectField>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <SelectField label={t("location")} {...register("location")}>
            {LOCATIONS.map((location) => (
              <option key={location} value={location}>
                {locations(location)}
              </option>
            ))}
          </SelectField>
          <SelectField label={t("category")} {...register("category")}>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {categories(category)}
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
        <div className="flex gap-3">
          <Button disabled={isSubmitting}>
            {isSubmitting ? t("submitting") : t("submit")}
          </Button>
          <Link href="/" className={buttonClasses("secondary")}>
            {t("cancel")}
          </Link>
        </div>
      </form>
    </div>
  );
}
