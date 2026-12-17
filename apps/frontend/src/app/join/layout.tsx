import type { Metadata } from "next";

export const metadata: Metadata = { referrer: "no-referrer" };

export default function JoinLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-6 px-4 py-12">
      {children}
    </main>
  );
}
