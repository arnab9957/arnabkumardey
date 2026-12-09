"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { hiringSchema, type HiringInput } from "@/lib/schemas";
import { Field, Honeypot, Input, Select, Textarea, useErrorText } from "./fields";
import { SubmitButton } from "./submit-button";
import { useFormSubmit } from "./use-form-submit";

export function HiringForm({ roles }: { roles: { id: string; title: string }[] }) {
  const t = useTranslations("form");
  const err = useErrorText();
  const { submit } = useFormSubmit();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<HiringInput>({
    resolver: zodResolver(hiringSchema),
    defaultValues: {
      kind: "hiring",
      name: "",
      email: "",
      role: "",
      portfolio: "",
      message: "",
      website: "",
    },
    mode: "onTouched",
  });

  const onSubmit = handleSubmit(async (data) => {
    if (await submit(data)) reset();
  });

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <input type="hidden" {...register("kind")} />
      <Honeypot {...register("website")} />
      <Field id="h-name" label={t("name")} error={err(errors.name?.message)}>
        <Input id="h-name" autoComplete="name" invalid={!!errors.name} {...register("name")} />
      </Field>
      <Field id="h-email" label={t("email")} error={err(errors.email?.message)}>
        <Input
          id="h-email"
          type="email"
          autoComplete="email"
          invalid={!!errors.email}
          {...register("email")}
        />
      </Field>
      <Field id="h-role" label={t("role")} error={err(errors.role?.message)}>
        <Select id="h-role" invalid={!!errors.role} {...register("role")}>
          <option value="" disabled>
            {t("select")}
          </option>
          {roles.map((r) => (
            <option key={r.id} value={r.title}>
              {r.title}
            </option>
          ))}
        </Select>
      </Field>
      <Field id="h-portfolio" label={t("portfolio")} error={err(errors.portfolio?.message)}>
        <Input
          id="h-portfolio"
          type="url"
          inputMode="url"
          placeholder="https://"
          invalid={!!errors.portfolio}
          {...register("portfolio")}
        />
      </Field>
      <Field
        id="h-message"
        label={t("message")}
        error={err(errors.message?.message)}
        className="sm:col-span-2"
      >
        <Textarea id="h-message" invalid={!!errors.message} {...register("message")} />
      </Field>
      <div className="sm:col-span-2">
        <SubmitButton pending={isSubmitting} label={t("submit")} pendingLabel={t("sending")} />
      </div>
    </form>
  );
}
