"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/api/client";
import { HttpError } from "@/api/errors";
import { Button, buttonClasses } from "@/components/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Logo } from "@/components/logo";
import { useAuth } from "@/features/auth/auth-provider";
import { storeSelectedHousehold } from "@/features/households/household-provider";

export default function JoinPage() {
  const t = useTranslations("Join");
  const { token } = useParams<{ token: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { status } = useAuth();

  const preview = useQuery({
    queryKey: ["invitation", token],
    retry: false,
    queryFn: async () => {
      const { data, response } = await api.GET("/invitations/{token}", {
        params: { path: { token } },
      });
      if (!data) throw new HttpError(response.status);
      return data;
    },
  });

  const accept = useMutation({
    mutationFn: async () => {
      const { data, response } = await api.POST("/invitations/{token}/accept", {
        params: { path: { token } },
      });
      if (!data) throw new HttpError(response.status);
      return data;
    },
    onSuccess: async (data) => {
      storeSelectedHousehold(data.householdId);
      await queryClient.invalidateQueries({ queryKey: ["households"] });
      router.replace("/");
    },
  });

  const next = encodeURIComponent(`/join/${token}`);
  const acceptError =
    accept.error instanceof HttpError ? accept.error.status : null;

  return (
    <>
      <div className="absolute right-4 top-4">
        <LanguageSwitcher />
      </div>
      <Logo />
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-6 text-center shadow-sm sm:p-8">
        {preview.isPending || status === "loading" ? (
          <Loader2
            className="mx-auto size-6 animate-spin text-muted"
            aria-label={t("loading")}
          />
        ) : preview.isError ? (
          <>
            <p className="text-muted">{t("invalid")}</p>
            <Link href="/" className={`${buttonClasses("secondary")} mt-4`}>
              {t("home")}
            </Link>
          </>
        ) : (
          <>
            <p className="text-sm text-muted">{t("invited")}</p>
            <h1 className="mt-1 text-xl font-semibold">
              {preview.data.householdName}
            </h1>
            <p className="mt-2 text-sm text-muted">{t("description")}</p>

            {status === "authenticated" ? (
              <>
                {accept.isError && (
                  <p
                    role="alert"
                    className="mt-4 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger"
                  >
                    {acceptError === 404
                      ? t("invalid")
                      : acceptError === 409
                        ? t("full")
                        : t("error")}
                  </p>
                )}
                <Button
                  className="mt-6 w-full"
                  disabled={accept.isPending}
                  onClick={() => accept.mutate()}
                >
                  {accept.isPending ? t("accepting") : t("accept")}
                </Button>
              </>
            ) : (
              <>
                <p className="mt-4 text-sm">{t("signInPrompt")}</p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href={`/login?next=${next}`}
                    className={buttonClasses("primary")}
                  >
                    {t("signIn")}
                  </Link>
                  <Link
                    href={`/register?next=${next}`}
                    className={buttonClasses("secondary")}
                  >
                    {t("createAccount")}
                  </Link>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </>
  );
}
