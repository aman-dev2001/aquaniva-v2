"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema, enquiryTypes, type ContactErrorKey, type ContactInput, type EnquiryType } from "@/lib/validations";
import { ChevronDown } from "lucide-react";
import { buttonClasses } from "@/components/common/Button";
import { cn } from "@/lib/utils";

export interface ContactFormLabels {
  fullName: string;
  mobile: string;
  email: string;
  subject: string;
  enquiryType: string;
  enquiryPlaceholder: string;
  enquiryTypes: Record<EnquiryType, string>;
  message: string;
  submit: string;
  sending: string;
  required: string;
  success: string;
  failure: string;
  notConfigured: string;
  privacyNote: string;
  errors: Record<ContactErrorKey, string>;
}

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; message: string };

export function ContactForm({ labels, defaultSubject = "", defaultEnquiryType, idPrefix = "cf" }: { labels: ContactFormLabels; defaultSubject?: string; defaultEnquiryType?: EnquiryType; idPrefix?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: { fullName: "", mobile: "", email: "", subject: defaultSubject, enquiryType: defaultEnquiryType, message: "", company: "" },
  });

  const onSubmit = async (data: ContactInput) => {
    setStatus({ kind: "idle" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && json.ok) {
        setStatus({ kind: "success" });
        reset({ fullName: "", mobile: "", email: "", subject: "", enquiryType: undefined, message: "", company: "" });
        return;
      }
      setStatus({ kind: "error", message: json.error === "not_configured" ? labels.notConfigured : labels.failure });
    } catch {
      setStatus({ kind: "error", message: labels.failure });
    }
  };

  const msg = (key?: string) => (key && key in labels.errors ? labels.errors[key as ContactErrorKey] : key);
  const input =
    "mt-2 block w-full rounded-xl border-0 bg-mist px-4 py-3.5 text-ink ring-1 ring-line transition-shadow placeholder:text-slate/60 focus:bg-white focus:ring-2 focus:ring-ocean focus:outline-none aria-[invalid=true]:ring-red-400";

  const id = (name: string) => `${idPrefix}-${name}`;
  const field = (name: "fullName" | "mobile" | "email" | "subject", label: string, type: string, autoComplete: string, extra?: object) => (
    <div>
      <label htmlFor={id(name)} className="text-sm font-semibold text-ink">
        {label} <span className="text-red-500" aria-hidden="true">*</span>
        <span className="sr-only"> ({labels.required})</span>
      </label>
      <input
        id={id(name)}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? id(`${name}-error`) : undefined}
        className={input}
        {...extra}
        {...register(name)}
      />
      {errors[name] && (
        <p id={id(`${name}-error`)} role="alert" className="mt-1.5 text-sm text-red-600">{msg(errors[name]?.message)}</p>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("fullName", labels.fullName, "text", "name")}
        {field("mobile", labels.mobile, "tel", "tel", { inputMode: "tel" })}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {field("email", labels.email, "email", "email")}
        <div>
          <label htmlFor={id("enquiryType")} className="text-sm font-semibold text-ink">
            {labels.enquiryType} <span className="text-red-500" aria-hidden="true">*</span>
            <span className="sr-only"> ({labels.required})</span>
          </label>
          <div className="relative">
            <select
              id={id("enquiryType")}
              defaultValue=""
              aria-invalid={errors.enquiryType ? true : undefined}
              aria-describedby={errors.enquiryType ? id("enquiryType-error") : undefined}
              className={cn(input, "appearance-none pr-10")}
              {...register("enquiryType")}
            >
              <option value="" disabled>{labels.enquiryPlaceholder}</option>
              {enquiryTypes.map((t) => <option key={t} value={t}>{labels.enquiryTypes[t]}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-4 mt-1 size-4 -translate-y-1/2 text-slate" aria-hidden="true" />
          </div>
          {errors.enquiryType && <p id={id("enquiryType-error")} role="alert" className="mt-1.5 text-sm text-red-600">{msg("enquiryType")}</p>}
        </div>
      </div>
      {field("subject", labels.subject, "text", "off")}
      <div>
        <label htmlFor={id("message")} className="text-sm font-semibold text-ink">
          {labels.message} <span className="text-red-500" aria-hidden="true">*</span>
          <span className="sr-only"> ({labels.required})</span>
        </label>
        <textarea
          id={id("message")}
          rows={5}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? id("message-error") : undefined}
          className={cn(input, "resize-y")}
          {...register("message")}
        />
        {errors.message && <p id={id("message-error")} role="alert" className="mt-1.5 text-sm text-red-600">{msg(errors.message.message)}</p>}
      </div>

      {/* Honeypot — hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("company")}>Company</label>
        <input id={id("company")} type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div aria-live="polite">
        {status.kind === "success" && (
          <p className="flex gap-2.5 rounded-xl bg-aqua/10 p-4 text-sm font-medium text-aqua-ink ring-1 ring-aqua/30"><CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />{labels.success}</p>
        )}
        {status.kind === "error" && (
          <p className="flex gap-2.5 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700 ring-1 ring-red-200"><AlertCircle className="size-5 shrink-0" aria-hidden="true" />{status.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate">{labels.privacyNote}</p>
        <button type="submit" disabled={isSubmitting} className={buttonClasses("primary", "lg", "disabled:cursor-wait disabled:opacity-70")}>
          {isSubmitting ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
          {isSubmitting ? labels.sending : labels.submit}
        </button>
      </div>
    </form>
  );
}
