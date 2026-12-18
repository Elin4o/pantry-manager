import { Leaf } from "lucide-react";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="flex size-8 items-center justify-center rounded-control bg-primary text-primary-foreground shadow-card">
        <Leaf className="size-5" aria-hidden />
      </span>
      <span className="font-serif text-xl font-semibold tracking-tight">
        Larder
      </span>
    </span>
  );
}
