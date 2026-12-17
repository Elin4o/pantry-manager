"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/button";
import { useDeleteHousehold } from "./queries";

export function DangerZone({
  household,
}: {
  household: { id: string; name: string };
}) {
  const t = useTranslations("Household.danger");
  const router = useRouter();
  const remove = useDeleteHousehold(household.id);
  const [typed, setTyped] = useState("");

  return (
    <section className="mt-6 rounded-2xl border border-danger/40 bg-surface p-5">
      <h2 className="font-medium text-danger">{t("title")}</h2>
      <p className="mt-1 text-sm text-muted">{t("description")}</p>

      <form
        className="mt-4 flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          remove.mutate(household.name, {
            onSuccess: () => router.replace("/"),
          });
        }}
      >
        <label htmlFor="confirm-name" className="text-sm font-medium">
          {t("confirmLabel", { name: household.name })}
        </label>
        <input
          id="confirm-name"
          value={typed}
          autoComplete="off"
          onChange={(event) => setTyped(event.target.value)}
          className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-danger focus:ring-2 focus:ring-danger/20"
        />
        {remove.isError && (
          <p role="alert" className="text-sm text-danger">
            {t("error")}
          </p>
        )}
        <Button
          disabled={typed !== household.name || remove.isPending}
          className="self-start bg-danger text-white hover:opacity-90"
        >
          {remove.isPending ? t("deleting") : t("delete")}
        </Button>
      </form>
    </section>
  );
}
