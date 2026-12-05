import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types";
import type { EnquiryType } from "@/lib/validations";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/utils";
import { ButtonLink } from "@/components/common/Button";
import { WhatsAppIcon } from "@/components/common/WhatsAppButton";
import { ContactForm } from "@/components/forms/ContactForm";

/** Contact details, map and enquiry form — shared by the homepage section and the Contact page. */
export function ContactBlock({ locale, dict, defaultSubject, defaultEnquiryType, headingLevel = "h3" }: { locale: Locale; dict: Dictionary; defaultSubject?: string; defaultEnquiryType?: EnquiryType; headingLevel?: "h2" | "h3" }) {
  const t = dict.contactPage;
  const c = siteConfig.contact;
  const H = headingLevel;
  const info = [
    { icon: MapPin, label: t.address, value: c.address[locale] },
    { icon: Phone, label: t.phone, value: c.phone, href: c.phoneHref },
    { icon: Mail, label: t.email, value: c.email, href: `mailto:${c.email}` },
    { icon: Clock, label: t.hours, value: c.hours[locale] },
  ];
  return (
    <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
      <div>
        <H className="text-2xl font-bold tracking-tight sm:text-3xl">{t.infoTitle}</H>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {info.map(({ icon: Ico, label, value, href: h }) => (
            <li key={label} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-line">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ocean-50 text-ocean"><Ico className="size-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate">{label}</p>
                {h ? <a href={h} className="mt-0.5 block font-semibold break-words text-ink hover:text-ocean">{value}</a> : <p className="mt-0.5 font-semibold text-ink">{value}</p>}
              </div>
            </li>
          ))}
        </ul>
        <ButtonLink href={whatsappLink(c.whatsapp)} variant="whatsapp" size="lg" className="mt-5 w-full sm:w-auto">
          <WhatsAppIcon className="size-5" />
          {dict.common.whatsapp}
        </ButtonLink>
        <div className="mt-6 overflow-hidden rounded-2xl ring-1 ring-line">
          {c.mapEmbedUrl ? (
            <iframe src={c.mapEmbedUrl} title={t.address} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[16/10] w-full border-0" />
          ) : (
            <div className="grid aspect-[16/10] place-items-center bg-[radial-gradient(circle_at_30%_30%,var(--ocean-50),var(--mist))] p-8 text-center">
              <div>
                <MapPin className="mx-auto size-9 text-ocean" aria-hidden="true" />
                <p className="mt-3 text-sm text-slate">{t.mapPlaceholder}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-[2rem] bg-white p-6 shadow-lift ring-1 ring-line sm:p-10">
        <H className="text-2xl font-bold tracking-tight sm:text-3xl">{t.formTitle}</H>
        <p className="mt-2 mb-8 text-slate">{t.formText}</p>
        <ContactForm
          defaultSubject={defaultSubject}
          defaultEnquiryType={defaultEnquiryType}
          labels={{
            fullName: dict.form.fullName,
            mobile: dict.form.mobile,
            email: dict.form.email,
            subject: dict.form.subject,
            enquiryType: dict.form.enquiryType,
            enquiryPlaceholder: dict.form.enquiryPlaceholder,
            enquiryTypes: dict.form.enquiryTypes,
            message: dict.form.message,
            submit: dict.form.submit,
            sending: dict.form.sending,
            required: dict.form.required,
            success: dict.form.success,
            failure: dict.form.failure,
            notConfigured: dict.form.notConfigured,
            privacyNote: dict.form.privacyNote,
            errors: dict.form.errors,
          }}
        />
      </div>
    </div>
  );
}
