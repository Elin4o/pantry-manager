"use client";

import { useSearchParams } from "next/navigation";

export function safeNext(value: string | null): string | null {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\")
  )
    return null;
  return value;
}

export function useNextParam() {
  const next = safeNext(useSearchParams().get("next"));
  return { next, query: next ? `?next=${encodeURIComponent(next)}` : "" };
}
