"use client";

import { Refrigerator } from "lucide-react";
import { useAuth } from "@/features/auth/auth-provider";

export default function PantryPage() {
  const { user } = useAuth();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">
        Hello, {user?.displayName}
      </h1>
      <p className="mt-1 text-muted">
        Here&apos;s what&apos;s in your kitchen.
      </p>
      <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-surface px-6 py-14 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Refrigerator className="size-6" aria-hidden />
        </span>
        <h2 className="font-medium">Your pantry is empty</h2>
        <p className="max-w-xs text-sm text-muted">
          Items you add will show up here, with quantities and expiry dates.
        </p>
      </div>
    </>
  );
}
