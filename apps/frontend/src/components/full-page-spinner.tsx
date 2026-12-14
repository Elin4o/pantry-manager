"use client";

import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";

export function FullPageSpinner() {
  const t = useTranslations("Common");
  return (
    <div className="flex min-h-screen items-center justify-center text-muted">
      <Loader2 className="size-6 animate-spin" aria-label={t("loading")} />
    </div>
  );
}
