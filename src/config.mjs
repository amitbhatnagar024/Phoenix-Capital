// ============================================================================
// Phoenix Capital (lending) — site settings. Lending content lives in lending-data.mjs.
// Run `node build.mjs` (live) or `PREVIEW=1 node build.mjs` (preview copy).
// Anything with verified: false, or in [square brackets], must be confirmed before launch.
// ============================================================================
import * as data from "./lending-data.mjs";
export const { products, cases, testimonials, team, brokerContacts, articles, insightCategories, keyTerms } = data;

const base = data.site;
export const site = {
  name: "Phoenix Capital",
  domain: "https://phoenix-capital.uk",
  legalEntity: base.legalEntity,          // see compliance note in README: template names "Phoenix Capital (U.K.) Limited"
  companyNumber: base.companyNumber,
  registeredOffice: base.registeredOffice,
  city: "London, United Kingdom",
  phone: { display: "020 7993 2737", href: "+442079932737", verified: false }, // from the redemption statement template
  email: { display: "enquiries@phoenix-capital.uk", verified: false },
  brokerEmail: { display: "brokers@phoenix-capital.uk", verified: false },
  servicingEmail: "[redemptions@phoenix-capital.uk]",
  hours: base.hours,
  responseTime: base.responseTime,
  redemptionTurnaround: "[X] working days",
  logo: { src: "assets/img/brand/phoenix-logo-dark-bg.svg", width: 631, height: 218 },
  emblem: "assets/img/brand/phoenix-mark.svg",
  // Odoo (Odoo.sh) address, e.g. "https://portal.phoenix-capital.uk". Leave "" until the portal is live:
  // the Broker login button then points to the broker portal section, and the broker form stays in demo mode.
  odoo: "",
  forms: { enquiry: "#", broker: "#", redemption: "#" },   // form handler / CRM endpoints; "#" = demo
  amlLine: base.amlLine,
  icoLine: base.icoLine,
  portalUrl: "",
};

// Broker registration goes to the Phoenix receiving address in Odoo once site.odoo is set.
if (site.odoo) site.forms.broker = `${site.odoo.replace(/\/$/, "")}/phoenix/broker-register`;
site.brokerLogin = site.odoo ? `${site.odoo.replace(/\/$/, "")}/web/login?redirect=/my` : "";

export const compliance = data.compliance;

export const nav = [
  { label: "Lending", href: "lending/" },
  { label: "Brokers", href: "brokers/" },
  { label: "About", href: "about/" },
  { label: "Insights", href: "insights/" },
  { label: "Contact", href: "contact/" },
];

export const values = [
  { icon: "direct", title: "Direct lender", text: "You speak to the people who make the credit decision." },
  { icon: "judgement", title: "Common-sense underwriting", text: "Each case judged on the security, the plan and the exit." },
  { icon: "speed", title: "Speed", text: "Decisions within [X] hours of a complete enquiry." },
  { icon: "certainty", title: "Certainty", text: "Terms set out clearly at the start, and honoured." },
];

// Free photos under the Unsplash License (no Unsplash+). Self-host before launch: python3 tools/fetch_photos.py
export const photos = {
  ...data.photos,
  "st-pauls-night": { id: "photo-1622638631687-9032e3e3e7fd", alt: "St Paul's Cathedral illuminated against the night sky", page: "https://unsplash.com/photos/J9K2Kw7LpPM" },
  "st-pauls-dome": { id: "photo-1659468296252-24412d971122", alt: "The dome of St Paul's Cathedral lit at night", page: "https://unsplash.com/photos/kqtrA_4Xscc" },
  "city-dusk-dome": { id: "photo-1576241524648-6875c95e6fe8", alt: "The City of London at dusk with St Paul's Cathedral", page: "https://unsplash.com/photos/fWbLlMtMLZY" },
  "city-skyline-dusk": { id: "photo-1654292541857-9d5a6d8f3ef3", alt: "The City of London skyline at dusk", page: "https://unsplash.com/photos/7jya7iDFGtY" },
  "city-aerial-night": { id: "photo-1514832510016-108f38c20162", alt: "London from above at night", page: "https://unsplash.com/photos/4NIpiAP3-2Q" },
  "street-night": { id: "photo-1660233868899-f800885dca59", alt: "A London street at night", page: "https://unsplash.com/photos/m1LHQkjhlmk" },
  "paperwork": { id: "photo-1778873750399-338b94f7feda", alt: "A hand completing a document beside a keyboard", page: "https://unsplash.com/photos/Ea9u3lvwcCg" },
};
