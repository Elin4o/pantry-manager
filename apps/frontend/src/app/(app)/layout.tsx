"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { FullPageSpinner } from "@/components/full-page-spinner";
import { Logo } from "@/components/logo";
import { useAuth } from "@/features/auth/auth-provider";
import { HouseholdProvider } from "@/features/households/household-provider";
import { HouseholdSwitcher } from "@/features/households/household-switcher";
import { BottomNav, TopNav } from "@/components/app-nav";
import { UserMenu } from "@/components/user-menu";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, status } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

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
            <UserMenu />
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-32 sm:pb-6">
          <div key={pathname} className="animate-fade-in">
            {children}
          </div>
        </main>
        <BottomNav />
      </div>
    </HouseholdProvider>
  );
}
