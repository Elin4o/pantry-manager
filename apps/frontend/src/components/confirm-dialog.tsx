"use client";

import { useTranslations } from "next-intl";
import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import { Button } from "./button";

export interface ConfirmOptions {
  title: string;
  description?: string;
  confirmLabel: string;
  tone?: "default" | "danger";
}

type Confirm = (options: ConfirmOptions) => Promise<boolean>;

const ConfirmContext = createContext<Confirm | null>(null);

export function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const t = useTranslations("Common");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const resolveRef = useRef<((value: boolean) => void) | null>(null);
  const [options, setOptions] = useState<ConfirmOptions | null>(null);

  const confirm = useCallback<Confirm>((next) => {
    return new Promise<boolean>((resolve) => {
      resolveRef.current?.(false);
      resolveRef.current = resolve;
      setOptions(next);
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.returnValue = "";
        dialog.showModal();
      }
    });
  }, []);

  const finish = (result: boolean) => {
    resolveRef.current?.(result);
    resolveRef.current = null;
  };

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <dialog
        ref={dialogRef}
        onClose={(event) =>
          finish(event.currentTarget.returnValue === "confirm")
        }
        onClick={(event) => {
          if (event.target === event.currentTarget)
            event.currentTarget.close("cancel");
        }}
        className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-card border border-border bg-surface-raised p-0 text-foreground shadow-popover backdrop:animate-fade-in backdrop:bg-black/40 open:animate-pop-in"
      >
        <form method="dialog" className="p-5">
          <h2 className="text-lg font-semibold">{options?.title}</h2>
          {options?.description && (
            <p className="mt-2 text-sm text-muted">{options.description}</p>
          )}
          <div className="mt-5 flex justify-end gap-2">
            <Button type="submit" variant="secondary" value="cancel">
              {t("cancel")}
            </Button>
            <Button
              type="submit"
              variant={options?.tone === "danger" ? "danger" : "primary"}
              value="confirm"
            >
              {options?.confirmLabel}
            </Button>
          </div>
        </form>
      </dialog>
    </ConfirmContext.Provider>
  );
}

export function useConfirm(): Confirm {
  const confirm = useContext(ConfirmContext);
  if (!confirm)
    throw new Error("useConfirm трябва да се ползва вътре в ConfirmProvider");
  return confirm;
}
