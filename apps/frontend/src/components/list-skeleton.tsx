export function ListSkeleton() {
  return (
    <div
      aria-busy="true"
      className="divide-y divide-border rounded-2xl border border-border bg-surface"
    >
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center justify-between px-4 py-4">
          <div className="h-4 w-32 animate-pulse rounded bg-border" />
          <div className="h-5 w-20 animate-pulse rounded bg-border" />
        </div>
      ))}
    </div>
  );
}
