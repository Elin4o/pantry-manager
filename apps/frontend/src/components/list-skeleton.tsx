export function ListSkeleton() {
  return (
    <div
      aria-busy="true"
      className="divide-y divide-border/70 overflow-hidden rounded-card bg-surface shadow-card"
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="flex items-center justify-between border-l-4 border-l-border px-4 py-4"
        >
          <div className="space-y-2">
            <div className="h-4 w-32 animate-pulse rounded bg-border" />
            <div className="h-3 w-20 animate-pulse rounded bg-border" />
          </div>
          <div className="h-5 w-20 animate-pulse rounded bg-border" />
        </div>
      ))}
    </div>
  );
}
