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
  z
    .object({
      displayName: z
        .string()
        .trim()
        .min(2, t("validation.nameMin"))
        .max(80, t("validation.nameMax")),
      email: z.string().trim().email(t("validation.email")),
      password: z
        .string()
        .min(8, t("validation.passwordMin"))
        .max(128, t("validation.passwordMax")),
      confirmPassword: z.string(),
    })
    .refine((v) => v.password === v.confirmPassword, {
      message: t("validation.passwordsMismatch"),
      path: ["confirmPassword"],
    });
type Values = z.infer<ReturnType<typeof createSchema>>;

export default function RegisterPage() {
  const t = useTranslations("Auth");
  const { register: signUp } = useAuth();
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
    const error = await signUp(
      values.email,
      values.password,
      values.displayName,
    );
    if (error) setFormError(error);
  });

  return (
    <>
      <h1 className="text-xl font-semibold">{t("register.title")}</h1>
      <p className="mt-1 text-sm text-muted">{t("register.subtitle")}</p>
      <form onSubmit={onSubmit} noValidate className="mt-6 flex flex-col gap-4">
        <TextField
          label={t("register.name")}
          autoComplete="name"
          error={errors.displayName?.message}
          {...register("displayName")}
        />
        <TextField
          label={t("register.email")}
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <TextField
          label={t("register.password")}
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <TextField
          label={t("register.confirmPassword")}
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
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
          {isSubmitting ? t("register.submitting") : t("register.submit")}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        {t.rich("register.haveAccount", {
          link: (chunks) => (
            <Link
              href={`/login${query}`}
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
