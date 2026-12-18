"use client";

import { LogOut, Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/auth-provider";
import { setLocale } from "@/i18n/actions";
import { LOCALE_NAMES, locales } from "@/i18n/config";
import { useTheme, type Theme } from "@/lib/theme";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useTransition,
} from "react";

interface Option<T extends string> {
  value: T;
  label: string;
  icon?: LucideIcon;
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
}) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-muted">{label}</p>
      <div
        role="group"
        aria-label={label}
        className="grid auto-cols-fr grid-flow-col gap-1 rounded-lg bg-background p-1"
      >
        {options.map(
          ({ value: optionValue, label: optionLabel, icon: Icon }) => {
            const active = optionValue === value;
            return (
              <button
                key={optionValue}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(optionValue)}
                className={`flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-sm transition-colors ${
                  active
                    ? "bg-surface font-medium shadow-sm"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {Icon && <Icon className="size-4" aria-hidden />}
                {optionLabel}
              </button>
            );
          },
        )}
      </div>
    </div>
  );
}

export function UserMenu() {
  const t = useTranslations("Menu");
  const auth = useTranslations("Auth");
  const locale = useLocale();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [confirmingSignOut, setConfirmingSignOut] = useState(false);
  const [, startTransition] = useTransition();
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const languageId = useId();

  const close = useCallback(() => {
    setOpen(false);
    setConfirmingSignOut(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  if (!user) return null;
  const initial = Array.from(user.displayName.trim())[0]?.toUpperCase() ?? "?";

  const themeOptions: Option<Theme>[] = [
    { value: "system", label: t("themeSystem"), icon: Monitor },
    { value: "light", label: t("themeLight"), icon: Sun },
    { value: "dark", label: t("themeDark"), icon: Moon },
  ];
  const languageOptions: Option<string>[] = locales.map((code) => ({
    value: code,
    label: LOCALE_NAMES[code],
  }));

  const changeLocale = (next: string) =>
    startTransition(async () => {
      await setLocale(next);
      router.refresh();
    });

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={t("open")}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => (open ? close() : setOpen(true))}
        className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {initial}
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute right-0 z-20 mt-4 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-surface-raised p-3 shadow-xl shadow-black/10 origin-top-right animate-pop-in"
        >
          <div className="border-b border-border px-1 pb-3">
            <p className="truncate font-medium">{user.displayName}</p>
            <p className="truncate text-sm text-muted">{user.email}</p>
          </div>

          <div className="flex flex-col gap-3 py-3">
            {languageOptions.length > 3 ? (
              <div>
                <label
                  htmlFor={languageId}
                  className="mb-1.5 block text-xs font-medium text-muted"
                >
                  {t("language")}
                </label>
                <select
                  id={languageId}
                  value={locale}
                  onChange={(event) => changeLocale(event.target.value)}
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm"
                >
                  {languageOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <Segmented
                label={t("language")}
                value={locale}
                options={languageOptions}
                onChange={changeLocale}
              />
            )}
            <Segmented
              label={t("theme")}
              value={theme}
              options={themeOptions}
              onChange={setTheme}
            />
          </div>

          <div className="border-t border-border pt-2">
            {confirmingSignOut ? (
              <div className="flex flex-col gap-2 px-1 pt-1">
                <p className="text-sm">{t("signOutConfirm")}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmingSignOut(false)}
                    className="flex-1 rounded-lg border border-border px-3 py-1.5 text-sm transition-colors hover:bg-background"
                  >
                    {t("cancel")}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      void logout();
                    }}
                    className="flex-1 rounded-lg bg-danger-soft px-3 py-1.5 text-sm font-medium text-danger transition-opacity hover:opacity-80"
                  >
                    {auth("signOut")}
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingSignOut(true)}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-danger transition-colors hover:bg-danger-soft"
              >
                <LogOut className="size-4" aria-hidden />
                {auth("signOut")}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
