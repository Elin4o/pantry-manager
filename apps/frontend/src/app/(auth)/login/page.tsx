"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/button";
import { TextField } from "@/components/text-field";
import { useAuth, type AuthError } from "@/features/auth/auth-provider";
import { useNextParam } from "@/features/auth/next-param";

type Translate = (key: string) => string;

const createSchema = (t: Translate) =>
  z.object({
    email: z.string().email(t("validation.email")),
    password: z.string().min(1, t("validation.passwordRequired")),
  });
type Values = z.infer<ReturnType<typeof createSchema>>;

export default function LoginPage() {
  const t = useTranslations("Auth");
  const { login } = useAuth();
  const [formError, setFormError] = useState<AuthError | null>(null);
  const schema = useMemo(() => createSchema(t), [t]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });
  const { query } = useNextParam();

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    const error = await login(values.email, values.password);
    if (error) setFormError(error);
  });

  return (
    <>
      <h1 className="text-xl font-semibold">{t("login.title")}</h1>
      <p className="mt-1 text-sm text-muted">{t("login.subtitle")}</p>
      <form onSubmit={onSubmit} noValidate className="mt-6 flex flex-col gap-4">
        <TextField
          label={t("login.email")}
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <TextField
          label={t("login.password")}
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password")}
        />
        {formError && (
          <p
            role="alert"
            className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger"
          >
            {t(`errors.${formError}`)}
          </p>
        )}
        <Button disabled={isSubmitting}>
          {isSubmitting ? t("login.submitting") : t("login.submit")}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        {t.rich("login.noAccount", {
          link: (chunks) => (
            <Link
              href={`/register${query}`}
              className="font-medium text-primary hover:underline"
            >
              {chunks}
            </Link>
          ),
        })}
      </p>
    </>
  );
}
