"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { contactSchema, reasons, type ContactInput } from "@/lib/schemas";
import { Field, Honeypot, Input, Select, Textarea, useErrorText } from "./fields";
import { SubmitButton } from "./submit-button";
import { useFormSubmit } from "./use-form-submit";

export function ContactForm({ defaultReason }: { defaultReason?: ContactInput["reason"] }) {
  const t = useTranslations("form");
  const err = useErrorText();
  const { submit } = useFormSubmit();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      kind: "contact",
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
      ...(defaultReason ? { reason: defaultReason } : {}),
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
      <Field id="c-name" label={t("name")} error={err(errors.name?.message)}>
        <Input id="c-name" autoComplete="name" invalid={!!errors.name} {...register("name")} />
      </Field>
      <Field id="c-email" label={t("email")} error={err(errors.email?.message)}>
        <Input
          id="c-email"
          type="email"
          autoComplete="email"
          inputMode="email"
          invalid={!!errors.email}
          {...register("email")}
        />
      </Field>
      <Field id="c-subject" label={t("subject")} error={err(errors.subject?.message)}>
        <Input id="c-subject" invalid={!!errors.subject} {...register("subject")} />
      </Field>
      <Field id="c-reason" label={t("reason")} error={err(errors.reason?.message)}>
        <Select
          id="c-reason"
          invalid={!!errors.reason}
          defaultValue={defaultReason ?? ""}
          {...register("reason")}
        >
          <option value="" disabled>
            {t("select")}
          </option>
          {reasons.map((r) => (
            <option key={r} value={r}>
              {t(`reasons.${r}`)}
            </option>
          ))}
        </Select>
      </Field>
      <Field
        id="c-message"
        label={t("message")}
        error={err(errors.message?.message)}
        className="sm:col-span-2"
      >
        <Textarea id="c-message" invalid={!!errors.message} {...register("message")} />
      </Field>
      <div className="sm:col-span-2">
        <SubmitButton pending={isSubmitting} label={t("send")} pendingLabel={t("sending")} />
      </div>
    </form>
  );
}
