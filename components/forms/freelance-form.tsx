"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { budgets, freelanceSchema, timelines, type FreelanceInput } from "@/lib/schemas";
import { Field, Honeypot, Input, Select, Textarea, useErrorText } from "./fields";
import { SubmitButton } from "./submit-button";
import { useFormSubmit } from "./use-form-submit";

export function FreelanceForm() {
  const t = useTranslations("form");
  const err = useErrorText();
  const { submit } = useFormSubmit();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FreelanceInput>({
    resolver: zodResolver(freelanceSchema),
    defaultValues: { kind: "freelance", name: "", email: "", description: "", website: "" },
    mode: "onTouched",
  });

  const onSubmit = handleSubmit(async (data) => {
    if (await submit(data)) reset();
  });

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <input type="hidden" {...register("kind")} />
      <Honeypot {...register("website")} />
      <Field id="f-name" label={t("name")} error={err(errors.name?.message)}>
        <Input id="f-name" autoComplete="name" invalid={!!errors.name} {...register("name")} />
      </Field>
      <Field id="f-email" label={t("email")} error={err(errors.email?.message)}>
        <Input
          id="f-email"
          type="email"
          autoComplete="email"
          invalid={!!errors.email}
          {...register("email")}
        />
      </Field>
      <Field id="f-budget" label={t("budget")} error={err(errors.budget?.message)}>
        <Select id="f-budget" defaultValue="" invalid={!!errors.budget} {...register("budget")}>
          <option value="" disabled>
            {t("select")}
          </option>
          {budgets.map((b) => (
            <option key={b} value={b}>
              {t(`budgets.${b}`)}
            </option>
          ))}
        </Select>
      </Field>
      <Field id="f-timeline" label={t("timeline")} error={err(errors.timeline?.message)}>
        <Select
          id="f-timeline"
          defaultValue=""
          invalid={!!errors.timeline}
          {...register("timeline")}
        >
          <option value="" disabled>
            {t("select")}
          </option>
          {timelines.map((x) => (
            <option key={x} value={x}>
              {t(`timelines.${x}`)}
            </option>
          ))}
        </Select>
      </Field>
      <Field
        id="f-description"
        label={t("description")}
        error={err(errors.description?.message)}
        className="sm:col-span-2"
      >
        <Textarea id="f-description" invalid={!!errors.description} {...register("description")} />
      </Field>
      <div className="sm:col-span-2">
        <SubmitButton pending={isSubmitting} label={t("submit")} pendingLabel={t("sending")} />
      </div>
    </form>
  );
}
