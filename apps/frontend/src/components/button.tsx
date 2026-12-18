import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "danger";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-card hover:bg-primary-hover",
  secondary:
    "border border-border bg-surface text-foreground hover:bg-background",
  danger:
    "bg-danger-solid text-danger-solid-foreground shadow-card hover:opacity-90",
};

export function buttonClasses(
  variant: Variant = "primary",
  className = "",
): string {
  return `inline-flex min-h-9 select-none items-center justify-center gap-2 rounded-control px-4 py-2 text-sm font-medium transition-[color,background-color,border-color,transform] duration-150 ease-soft active:scale-[0.98] pointer-coarse:min-h-11 disabled:opacity-50 disabled:active:scale-100 ${VARIANTS[variant]} ${className}`;
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={buttonClasses(variant, className)} {...props} />;
}
