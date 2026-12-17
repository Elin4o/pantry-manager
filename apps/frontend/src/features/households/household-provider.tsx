"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { useTranslations } from "next-intl";
import type { components } from "@/api/schema";
import { Button } from "@/components/button";
import { FullPageSpinner } from "@/components/full-page-spinner";
import { useHouseholds } from "./queries";
import { NoHousehold } from "./no-household";

type Household = components["schemas"]["HouseholdSummaryDto"];

interface HouseholdContextValue {
  households: Household[];
  current: Household;
  select: (id: string) => void;
}

const STORAGE_KEY = "larder.householdId";
const HouseholdContext = createContext<HouseholdContextValue | null>(null);

export function storeSelectedHousehold(id: string) {
  try {
    window.localStorage.setItem(STORAGE_KEY, id);
  } catch {}
}

function readStoredId(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function HouseholdProvider({ children }: { children: React.ReactNode }) {
  const t = useTranslations("Common");
  const { data, isPending, isError, refetch } = useHouseholds();
  const [selectedId, setSelectedId] = useState<string | null>(readStoredId);

  const select = useCallback((id: string) => {
    setSelectedId(id);
    storeSelectedHousehold(id);
  }, []);

  const value = useMemo<HouseholdContextValue | null>(() => {
    if (!data || data.length === 0) return null;
    const current = data.find((h) => h.id === selectedId) ?? data[0];
    return { households: data, current, select };
  }, [data, selectedId, select]);

  if (isPending) return <FullPageSpinner />;

  if (isError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-muted">{t("loadError")}</p>
        <Button variant="secondary" onClick={() => void refetch()}>
          {t("retry")}
        </Button>
      </div>
    );
  }

  if (!value) return <NoHousehold />;

  return (
    <HouseholdContext.Provider value={value}>
      {children}
    </HouseholdContext.Provider>
  );
}

export function useHousehold(): HouseholdContextValue {
  const ctx = useContext(HouseholdContext);
  if (!ctx)
    throw new Error("useHousehold must be used inside of HouseholdProvider");
  return ctx;
}
