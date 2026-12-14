"use client";

import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/button";
import { FullPageSpinner } from "@/components/full-page-spinner";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Logo } from "@/components/logo";
import { useAuth } from "@/features/auth/auth-provider";
import { HouseholdProvider } from "@/features/households/household-provider";
import { HouseholdSwitcher } from "@/features/households/household-switcher";
import { BottomNav, TopNav } from "@/components/app-nav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("Auth");
  const { user, status, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "anonymous") router.replace("/login");
  }, [status, router]);

  if (status !== "authenticated" || !user) return <FullPageSpinner />;

  return (
    <HouseholdProvider>
      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-10 border-b border-border bg-surface/90 backdrop-blur">
          <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-3 px-4">
            <div className="flex min-w-0 items-center gap-4">
              <Logo />
              <TopNav />
              <HouseholdSwitcher />
            </div>
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <Button
                variant="secondary"
                onClick={() => void logout()}
                aria-label={t("signOut")}
              >
                <LogOut className="size-4" aria-hidden />
                <span className="hidden sm:inline">{t("signOut")}</span>
              </Button>
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
          {children}
        </main>
        <BottomNav />
      </div>
    </HouseholdProvider>
  );
}
