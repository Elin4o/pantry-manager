export function StrikeText({
  done,
  children,
}: {
  done: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`relative inline-block max-w-full truncate align-bottom transition-colors duration-200 ${done ? "text-muted" : ""}`}
    >
      {children}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-1/2 h-px origin-left bg-muted transition-transform duration-200 ease-soft ${done ? "scale-x-100" : "scale-x-0"}`}
      />
    </span>
  );
}
