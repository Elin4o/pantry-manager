"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { Button } from "@/components/button";
import { useAuth } from "@/features/auth/auth-provider";
import { useLeaveHousehold, useMembers, useRemoveMember } from "./queries";
import { useConfirm } from "@/components/confirm-dialog";

interface MembersSectionProps {
  householdId: string;
  householdName: string;
  isOwner: boolean;
}

export function MembersSection({
  householdId,
  householdName,
  isOwner,
}: MembersSectionProps) {
  const t = useTranslations("Household.members");
  const router = useRouter();
  const { user } = useAuth();
  const { data, isPending, isError } = useMembers(householdId);
  const remove = useRemoveMember(householdId);
  const leave = useLeaveHousehold(householdId);
  const confirm = useConfirm();

  return (
    <section className="mt-6 rounded-2xl border border-border bg-surface p-5">
      <h2 className="font-medium">{t("title")}</h2>

      {isPending && (
        <div
          className="mt-4 h-10 animate-pulse rounded bg-border"
          aria-busy="true"
        />
      )}
      {isError && <p className="mt-4 text-sm text-danger">{t("error")}</p>}

      {data && (
        <ul className="mt-3 divide-y divide-border">
          {data.map((member) => (
            <li
              key={member.id}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <div className="min-w-0">
                <p className="truncate">
                  {member.displayName}
                  {member.userId === user?.id && (
                    <span className="ml-2 rounded-md bg-primary/10 px-1.5 py-0.5 text-xs text-primary">
                      {t("you")}
                    </span>
                  )}
                </p>
                <p className="text-sm text-muted">{t(`role.${member.role}`)}</p>
              </div>
              {isOwner && member.role !== "owner" && (
                <Button
                  variant="secondary"
                  className="text-danger"
                  disabled={remove.isPending}
                  onClick={async () => {
                    const ok = await confirm({
                      title: t("remove"),
                      description: t("removeConfirm", {
                        name: member.displayName,
                      }),
                      confirmLabel: t("remove"),
                      tone: "danger",
                    });
                    if (ok) remove.mutate(member.id);
                  }}
                >
                  {t("remove")}
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}

      {(remove.isError || leave.isError) && (
        <p role="alert" className="mt-3 text-sm text-danger">
          {t("error")}
        </p>
      )}

      {!isOwner && (
        <Button
          variant="secondary"
          className="mt-4 text-danger"
          disabled={leave.isPending}
          onClick={async () => {
            const ok = await confirm({
              title: t("leave"),
              description: t("leaveConfirm", { name: householdName }),
              confirmLabel: t("leave"),
              tone: "danger",
            });
            if (ok)
              leave.mutate(undefined, { onSuccess: () => router.replace("/") });
          }}
        >
          {t("leave")}
        </Button>
      )}
    </section>
  );
}
