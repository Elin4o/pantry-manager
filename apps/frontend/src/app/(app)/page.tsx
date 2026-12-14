"use client";

import { Refrigerator } from "lucide-react";
import { useTranslations } from "next-intl";
import { useAuth } from "@/features/auth/auth-provider";

export default function PantryPage() {
  const t = useTranslations("Pantry");
  const { user } = useAuth();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">
        {t("greeting", { name: user?.displayName ?? "" })}
      </h1>
      <p className="mt-1 text-muted">{t("subtitle")}</p>
      <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-surface px-6 py-14 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Refrigerator className="size-6" aria-hidden />
        </span>
        <h2 className="font-medium">{t("emptyTitle")}</h2>
        <p className="max-w-xs text-sm text-muted">{t("emptyDescription")}</p>
      </div>
    </>
  );
}
