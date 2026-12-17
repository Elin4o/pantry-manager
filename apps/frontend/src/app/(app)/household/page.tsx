"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/button";
import { useHousehold } from "@/features/households/household-provider";
import { useRenameHousehold } from "@/features/households/queries";
import { DangerZone } from "@/features/households/danger-zone";
import { InvitationsSection } from "@/features/households/invitations-section";
import { MembersSection } from "@/features/households/members-section";

const INPUT =
  "min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20";

function RenameForm({ id, name }: { id: string; name: string }) {
  const t = useTranslations("Household");
  const rename = useRenameHousehold(id);
  const [value, setValue] = useState(name);
  const trimmed = value.trim();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        rename.mutate(trimmed, { onSuccess: () => setValue(trimmed) });
      }}
    >
      <label htmlFor="household-name" className="text-sm font-medium">
        {t("nameLabel")}
      </label>
      <div className="mt-1.5 flex gap-2">
        <input
          id="household-name"
          value={value}
          maxLength={100}
          onChange={(event) => {
            setValue(event.target.value);
            rename.reset();
          }}
          className={INPUT}
        />
        <Button disabled={!trimmed || trimmed === name || rename.isPending}>
          {t("save")}
        </Button>
      </div>
      {rename.isSuccess && (
        <p role="status" className="mt-2 text-sm text-success">
          {t("saved")}
        </p>
      )}
      {rename.isError && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {t("error")}
        </p>
      )}
    </form>
  );
}

export default function HouseholdPage() {
  const t = useTranslations("Household");
  const { current } = useHousehold();

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="mt-1 text-sm text-muted">
        {t("settingsFor", { name: current.name })}
      </p>

      <section className="mt-6 rounded-2xl border border-border bg-surface p-5">
        {current.role === "owner" ? (
          <RenameForm key={current.id} id={current.id} name={current.name} />
        ) : (
          <>
            <p className="text-sm font-medium">{t("nameLabel")}</p>
            <p className="mt-1.5">{current.name}</p>
            <p className="mt-2 text-sm text-muted">{t("ownerOnly")}</p>
          </>
        )}
      </section>
      <MembersSection
        key={`members-${current.id}`}
        householdId={current.id}
        householdName={current.name}
        isOwner={current.role === "owner"}
      />
      {current.role === "owner" && (
        <InvitationsSection
          key={`invites-${current.id}`}
          householdId={current.id}
        />
      )}
      {current.role === "owner" && (
        <DangerZone key={`danger-${current.id}`} household={current} />
      )}
    </div>
  );
}
