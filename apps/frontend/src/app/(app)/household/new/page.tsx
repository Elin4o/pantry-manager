"use client";

import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, buttonClasses } from "@/components/button";
import { useHousehold } from "@/features/households/household-provider";
import { useCreateHousehold } from "@/features/households/queries";

export default function NewHouseholdPage() {
  const t = useTranslations("Household");
  const router = useRouter();
  const { select } = useHousehold();
  const create = useCreateHousehold();
  const [name, setName] = useState("");
  const trimmed = name.trim();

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
        {t("newTitle")}
      </h1>
      <p className="mt-1 text-sm text-muted">{t("newDescription")}</p>

      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={async (event) => {
          event.preventDefault();
          if (!trimmed) return;
          try {
            const created = await create.mutateAsync(trimmed);
            select(created.id);
            router.push("/");
          } catch {}
        }}
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="new-household-name" className="text-sm font-medium">
            {t("nameLabel")}
          </label>
          <input
            id="new-household-name"
            value={name}
            maxLength={100}
            autoFocus
            onChange={(event) => setName(event.target.value)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        {create.isError && (
          <p
            role="alert"
            className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger"
          >
            {t("error")}
          </p>
        )}
        <div className="flex gap-3">
          <Button disabled={!trimmed || create.isPending}>{t("create")}</Button>
          <Link href="/" className={buttonClasses("secondary")}>
            {t("cancel")}
          </Link>
        </div>
      </form>
    </div>
  );
}
