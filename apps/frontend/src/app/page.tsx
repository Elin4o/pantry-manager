"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/features/auth/auth-provider";

export default function Home() {
  const { user, status, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "anonymous") router.replace("/login");
  }, [status, router]);

  if (status !== "authenticated" || !user) {
    return <p className="p-8">Loading...</p>;
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Hello, {user.displayName}</h1>
      <button
        onClick={() => void logout()}
        className="mt-4 rounded border px-3 py-1"
      >
        Изход
      </button>
    </main>
  );
}
