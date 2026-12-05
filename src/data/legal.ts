import type { Locale } from "@/types";

type Sections = Record<Locale, { h: string; p: string }[]>;

/** TEMPLATE legal text — must be reviewed by a qualified professional before publishing. */
export const privacySections: Sections = {
  en: [
    { h: "Information we collect", p: "When you submit an enquiry we collect the details you provide, such as your name, mobile number, email address and message." },
    { h: "How we use it", p: "We use these details only to respond to your enquiry and provide the information or services you request." },
    { h: "Sharing", p: "We do not sell your personal information. Details may be processed by service providers that help us operate this website and respond to enquiries." },
    { h: "Your choices", p: "You may contact us at any time to ask what information we hold about you or to request that it be corrected or deleted." },
    { h: "Contact", p: "For privacy questions, please use the details on our Contact page." },
  ],
};

export const termsSections: Sections = {
  en: [
    { h: "Use of this website", p: "This website provides general information about our organisation, products and services. By using it you agree to these terms." },
    { h: "Information only", p: "Guides and articles are general in nature and are not a substitute for advice specific to your farm. Scheme and subsidy details must be confirmed with official sources." },
    { h: "Products and availability", p: "Product descriptions are indicative. Availability, specifications and prices are confirmed only on enquiry." },
    { h: "Intellectual property", p: "Content on this website belongs to the organisation unless stated otherwise and may not be reused without permission." },
    { h: "Changes", p: "We may update these terms from time to time. The latest version will always be available on this page." },
  ],
};
