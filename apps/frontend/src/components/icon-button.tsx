import type { ComponentProps } from "react";

export function IconButton({
  label,
  className = "",
  ...props
}: ComponentProps<"button"> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex size-9 items-center justify-center rounded-control text-muted transition-[color,background-color,transform] duration-150 ease-soft hover:bg-background hover:text-foreground active:scale-95 disabled:opacity-50 disabled:active:scale-100 pointer-coarse:size-11 ${className}`}
      {...props}
    />
  );
}
