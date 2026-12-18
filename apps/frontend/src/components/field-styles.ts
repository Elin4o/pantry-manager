const FIELD =
  "w-full min-h-10 rounded-control border bg-surface px-3 py-2 text-sm text-foreground outline-none transition-[border-color,box-shadow] duration-150 ease-soft placeholder:text-muted/80 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60 pointer-coarse:min-h-11";

export const fieldClasses = (invalid = false, extra = ""): string =>
  `${FIELD} ${invalid ? "border-danger" : "border-border"} ${extra}`;
