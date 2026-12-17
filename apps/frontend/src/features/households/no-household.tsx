"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Logo } from "@/components/logo";
import { useAuth } from "@/features/auth/auth-provider";
import { useCreateHousehold } from "./queries";

export function NoHousehold() {
  const t = useTranslations("NoHousehold");
  const auth = useTranslations("Auth");
  const { logout } = useAuth();
  const create = useCreateHousehold();
  const [name, setName] = useState("");
  const trimmed = name.trim();

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-6 px-4 py-12">
      <div className="absolute right-4 top-4 flex items-center gap-2">
        <LanguageSwitcher />
        <Button variant="secondary" onClick={() => void logout()}>
          {auth("signOut")}
        </Button>
      </div>
      <Logo />
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        <h1 className="text-xl font-semibold">{t("title")}</h1>
        <p className="mt-1 text-sm text-muted">{t("description")}</p>
        <form
          className="mt-6 flex flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (trimmed) create.mutate(trimmed);
          }}
        >
          <label htmlFor="first-household" className="text-sm font-medium">
            {t("nameLabel")}
          </label>
          <input
            id="first-household"
            value={name}
            maxLength={100}
            onChange={(event) => setName(event.target.value)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          {create.isError && (
            <p role="alert" className="text-sm text-danger">
              {t("error")}
            </p>
          )}
          <Button disabled={!trimmed || create.isPending}>{t("create")}</Button>
        </form>
      </div>
    </main>
  );
}
