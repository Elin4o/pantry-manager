"use client";

import { QRCodeSVG } from "qrcode.react";
import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { HttpError } from "@/api/errors";
import { Button } from "@/components/button";
import {
  useCreateInvitation,
  useInvitations,
  useRevokeInvitation,
} from "./queries";
import { useConfirm } from "@/components/confirm-dialog";

interface CreatedInvitation {
  link: string;
  expiresAt: string;
  maxUses: number;
}

export function InvitationsSection({ householdId }: { householdId: string }) {
  const t = useTranslations("Household.invitations");
  const format = useFormatter();
  const { data: invitations } = useInvitations(householdId);
  const create = useCreateInvitation(householdId);
  const revoke = useRevokeInvitation(householdId);
  const [maxUses, setMaxUses] = useState(5);
  const [created, setCreated] = useState<CreatedInvitation | null>(null);
  const [copied, setCopied] = useState(false);
  const confirm = useConfirm();

  const date = (value: string) =>
    format.dateTime(new Date(value), { dateStyle: "medium" });

  const copy = async () => {
    if (!created) return;
    try {
      await navigator.clipboard.writeText(created.link);
      setCopied(true);
    } catch {}
  };

  const limitReached =
    create.error instanceof HttpError && create.error.status === 409;

  return (
    <section className="mt-6 rounded-2xl border border-border bg-surface p-5">
      <h2 className="font-medium">{t("title")}</h2>
      <p className="mt-1 text-sm text-muted">{t("description")}</p>

      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          {t("uses")}
          <select
            value={maxUses}
            onChange={(event) => setMaxUses(Number(event.target.value))}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-normal"
          >
            {[1, 5, 10].map((count) => (
              <option key={count} value={count}>
                {t("usesOption", { count })}
              </option>
            ))}
          </select>
        </label>
        <Button
          disabled={create.isPending}
          onClick={() =>
            create.mutate(maxUses, {
              onSuccess: (data) => {
                setCopied(false);
                setCreated({
                  link: `${window.location.origin}/join/${data.token}`,
                  expiresAt: data.expiresAt,
                  maxUses: data.maxUses,
                });
              },
            })
          }
        >
          {t("create")}
        </Button>
      </div>

      {create.isError && (
        <p role="alert" className="mt-3 text-sm text-danger">
          {limitReached ? t("limit") : t("error")}
        </p>
      )}

      {created && (
        <div className="mt-4 rounded-xl border border-border bg-background p-4">
          <p className="font-medium">{t("created")}</p>
          <p className="mt-1 text-sm text-muted">{t("oneTime")}</p>
          <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row sm:items-start">
            <div className="rounded-lg bg-white p-3">
              <QRCodeSVG
                value={created.link}
                size={160}
                level="M"
                fgColor="#1f2a24"
                bgColor="#ffffff"
              />
            </div>
            <div className="w-full min-w-0 flex-1">
              <input
                readOnly
                value={created.link}
                aria-label={t("copy")}
                onFocus={(event) => event.currentTarget.select()}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm"
              />
              <div className="mt-2 flex gap-2">
                <Button onClick={() => void copy()}>
                  {copied ? t("copied") : t("copy")}
                </Button>
                <Button variant="secondary" onClick={() => setCreated(null)}>
                  {t("done")}
                </Button>
              </div>
              <p className="mt-2 text-sm text-muted">
                {t("details", {
                  expires: date(created.expiresAt),
                  used: 0,
                  max: created.maxUses,
                })}
              </p>
            </div>
          </div>
        </div>
      )}

      <h3 className="mt-6 text-sm font-medium">{t("active")}</h3>
      {invitations && invitations.length === 0 && (
        <p className="mt-2 text-sm text-muted">{t("none")}</p>
      )}
      {invitations && invitations.length > 0 && (
        <ul className="mt-2 divide-y divide-border">
          {invitations.map((invitation) => (
            <li
              key={invitation.id}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <p className="text-sm text-muted">
                {t("details", {
                  expires: date(invitation.expiresAt),
                  used: invitation.usedCount,
                  max: invitation.maxUses,
                })}
              </p>
              <Button
                variant="secondary"
                className="text-danger"
                disabled={revoke.isPending}
                onClick={async () => {
                  const ok = await confirm({
                    title: t("revoke"),
                    description: t("revokeConfirm"),
                    confirmLabel: t("revoke"),
                    tone: "danger",
                  });
                  if (ok) revoke.mutate(invitation.id);
                }}
              >
                {t("revoke")}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
