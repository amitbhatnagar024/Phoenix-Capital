// Shared layout, components and icons for Phoenix Accountancy.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { site, nav, services, photos } from "./config.mjs";

const STATIC = join(dirname(fileURLToPath(import.meta.url)), "static");
export const PREVIEW = process.env.PREVIEW === "1";
export const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const relTo = (from) => (to = "") => { const out = "../".repeat(from.split("/").filter(Boolean).length) + to; return out === "" ? "./" : out; };

/* ------------------------------------------------------------------ photos */
const WIDTHS = [640, 960, 1280, 1920];
const unsplash = (id, w, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=72&w=${w}${extra}`;
export const img = (r, name, { alt, sizes = "100vw", eager = false, cls = "" } = {}) => {
  const p = photos[name];
  const a = alt === undefined ? p.alt : alt;
  const local = WIDTHS.filter((w) => existsSync(join(STATIC, `assets/img/photo/stock/${name}-${w}.jpg`)));
  let src, srcset, onerr = "";
  if (local.length) {
    src = r(`assets/img/photo/stock/${name}-${local[Math.min(2, local.length - 1)]}.jpg`);
    srcset = local.map((w) => `${r(`assets/img/photo/stock/${name}-${w}.jpg`)} ${w}w`).join(", ");
  } else {
    src = unsplash(p.id, 1280); srcset = WIDTHS.map((w) => `${unsplash(p.id, w)} ${w}w`).join(", ");
    onerr = ` onerror="this.onerror=null;this.removeAttribute('srcset');this.src='${r("assets/img/photo/fallback-dark.jpg")}'"`;
  }
  return `<img src="${src}" srcset="${srcset}" sizes="${sizes}" width="1600" height="1067" alt="${esc(a)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ""}${onerr}>`;
};
export const imgAbs = (name) => {
  const p = photos[name];
  if (existsSync(join(STATIC, `assets/img/photo/stock/${name}-1280.jpg`))) return `${site.domain}/assets/img/photo/stock/${name}-1280.jpg`;
  return unsplash(p.id, 1200, "&h=630");
};

/* ------------------------------------------------------------------- icons */
const I = {
  expertise: `<circle cx="24" cy="18" r="10"/><circle cx="24" cy="18" r="5.5"/><path d="M17.5 26l-4 15 6-3.5 4.5 5 2.4-14M30.5 26l4 15-6-3.5-4.5 5"/>`,
  integrity: `<path d="M24 5l15 5.5v11c0 9.6-6.4 17.6-15 21.5C15.4 39.1 9 31.1 9 21.5v-11z"/><path d="M17.5 24l4.5 4.5 9-9.5"/>`,
  proactive: `<path d="M7 41h34"/><path d="M11 41V31h6v10M21 41V25h6v16M31 41V18h6v23"/><path d="M10 22l9-7 6 4 13-11"/><path d="M33 8h5v5"/>`,
  partnership: `<circle cx="17" cy="15" r="5.5"/><circle cx="32" cy="17" r="4.5"/><path d="M6 39c0-7 5-11.5 11-11.5S28 32 28 39"/><path d="M27 28.5c1.5-.7 3.2-1 5-1 5.3 0 9 3.7 9 9.5"/>`,
  ledger: `<rect x="9" y="6" width="30" height="36" rx="1"/><path d="M15 6v36M20 15h13M20 22h13M20 29h8"/>`,
  tax: `<path d="M12 6h18l8 8v28H12z"/><path d="M30 6v8h8"/><path d="M18 34l12-12"/><circle cx="19" cy="23.5" r="2"/><circle cx="29" cy="32.5" r="2"/>`,
  growth: `<path d="M6 40h36"/><path d="M9 33l9-9 7 6 14-15"/><path d="M32 15h7v7"/>`,
  phone: `<path d="M10 7h7l3.5 8.5-4.5 3c2 4.5 5.5 8 10 10l3-4.5L37.5 27v7c0 1.7-1.3 3-3 3C20 36 11 27 7 12.5 7 9 8.3 7 10 7z"/>`,
  mail: `<rect x="6" y="11" width="36" height="26" rx="1"/><path d="M6 13l18 13 18-13"/>`,
  globe: `<circle cx="24" cy="24" r="17"/><path d="M7 24h34M24 7c5 5 7 10.5 7 17s-2 12-7 17c-5-5-7-10.5-7-17s2-12 7-17z"/>`,
  pin: `<path d="M24 42s13-12.2 13-23a13 13 0 10-26 0c0 10.8 13 23 13 23z"/><circle cx="24" cy="19" r="4.5"/>`,
  lock: `<rect x="10" y="21" width="28" height="20" rx="2"/><path d="M16 21v-6a8 8 0 0116 0v6"/><circle cx="24" cy="31" r="2.5"/>`,
  doc: `<path d="M11 4h18l9 9v31H11z"/><path d="M29 4v9h9M17 24h15M17 30h15M17 36h10"/>`,
  calc: `<rect x="11" y="5" width="26" height="38" rx="2"/><rect x="16" y="10" width="16" height="8"/><path d="M17 25h2M23 25h2M29 25h2M17 31h2M23 31h2M29 31h2M17 37h2M23 37h2M29 37h2"/>`,
  refer: `<circle cx="15" cy="15" r="5"/><path d="M5 37c0-6 4.5-10 10-10 3 0 5.5 1 7.3 2.8"/><path d="M27 31h15M36 25l6 6-6 6"/>`,
  team: `<circle cx="24" cy="14" r="6"/><circle cx="11" cy="19" r="4"/><circle cx="37" cy="19" r="4"/><path d="M13 40c0-6.5 4.8-11 11-11s11 4.5 11 11M3 37c0-4.6 3.4-8 8-8M45 37c0-4.6-3.4-8-8-8"/>`,
  calendar: `<rect x="7" y="10" width="34" height="31" rx="1"/><path d="M7 19h34M16 5v9M32 5v9M15 27h4M22 27h4M29 27h4M15 33h4M22 33h4"/>`,
  question: `<circle cx="24" cy="24" r="17"/><path d="M19 19a5 5 0 1110 0c0 3.5-5 4-5 8M24 33v1"/>`,
  book: `<path d="M8 9c5-2 11-2 16 1v31c-5-3-11-3-16-1zM40 9c-5-2-11-2-16 1v31c5-3 11-3 16-1z"/>`,
  case: `<rect x="6" y="15" width="36" height="25" rx="1"/><path d="M17 15v-5h14v5M6 25h36"/>`,
  unsure: `<circle cx="20" cy="20" r="12"/><path d="M29 29l11 11"/>`,
};
export const icon = (name, cls = "") => `<svg class="${cls}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${I[name]}</svg>`;
export const arrow = `<svg viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true" focusable="false"><path d="M0 5h15M11 1l4 4-4 4"/></svg>`;
const diag = (cls) => `<svg class="${cls}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><line x1="100" y1="0" x2="0" y2="100"/></svg>`;

/* --------------------------------------------------------- contact helper */
export const tbc = (verified) => (PREVIEW && !verified ? `<span class="tbc">to confirm</span>` : "");
export const phoneLink = () => `<a href="tel:${site.phone.href}">${esc(site.phone.display)}</a>${tbc(site.phone.verified)}`;
export const emailLink = () => `<a href="mailto:${site.email.display}">${esc(site.email.display)}</a>${tbc(site.email.verified)}`;
export const portalHref = (r) => site.portalUrl || r("client-portal/");
export const portalAttrs = () => (site.portalUrl ? ' rel="noopener" target="_blank"' : "");

/* ----------------------------------------------------------------- brand */
export const emblemImg = (r, cls = "brand__emblem") => `<img class="${cls}" src="${r(site.emblem)}" width="240" height="132" alt="">`;
export const brand = (r) => site.logo
  ? `<a class="brand" href="${r("")}" aria-label="Phoenix Accountancy, home"><img class="brand__logo" src="${r(site.logo.src)}" width="${site.logo.width}" height="${site.logo.height}" alt=""></a>`
  : `<a class="brand" href="${r("")}" aria-label="Phoenix Accountancy, home">${emblemImg(r)}<span class="brand__word" aria-hidden="true"><span class="brand__name">PHOENIX</span><span class="brand__sub">ACCOUNTANCY</span></span></a>`;

/* ---------------------------------------------------------------- header */
const header = (r, active) => `
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container">
    ${brand(r)}
    <nav class="nav" aria-label="Main"><ul>${nav.map((n) => `<li><a href="${r(n.href)}"${active === n.href ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("")}</ul></nav>
    <div class="header-actions">
      <a class="portal-link" href="${portalHref(r)}"${portalAttrs()}>${icon("lock", "icon-inline")}<span class="portal-text">Access Your Documents</span><span class="sr-only"> (client portal)</span></a>
      <a class="btn btn--sm" href="${r("book-a-consultation/")}">Book a Consultation</a>
    </div>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span><span></span></button>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" aria-hidden="true">
  <nav aria-label="Mobile"><ul>
    ${nav.map((n) => `<li><a href="${r(n.href)}">${n.label}</a></li>`).join("")}
    <li><a href="${r("find-the-right-team/")}">Find the Right Team</a></li>
    <li><a href="${r("refer-a-client/")}">Refer a Client</a></li>
  </ul></nav>
  <div class="mobile-menu__foot">
    <a class="btn" href="${r("book-a-consultation/")}">Book a Consultation</a>
    <a class="btn btn--outline" href="${portalHref(r)}"${portalAttrs()}>${icon("lock", "icon-inline")} Access Your Documents</a>
  </div>
</div>`;

/* ---------------------------------------------------------------- footer */
const footer = (r) => `
<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <div class="emblem-ring">${emblemImg(r, "")}</div>
        <p>Expert accounting and practical tax advice for businesses and individuals in London and beyond.</p>
      </div>
      <div class="footer-col"><h2>Services</h2><ul>
        ${services.map((s) => `<li><a class="u-link" href="${r(s.slug + "/")}">${s.name}</a></li>`).join("")}
        <li><a class="u-link" href="${r("tools/vat-calculator/")}">VAT calculator</a></li>
      </ul></div>
      <div class="footer-col"><h2>Practice</h2><ul>
        <li><a class="u-link" href="${r("about/")}">About us</a></li>
        <li><a class="u-link" href="${r("resources/")}">Resources</a></li>
        <li><a class="u-link" href="${r("book-a-consultation/")}">Book a consultation</a></li>
        <li><a class="u-link" href="${r("refer-a-client/")}">Refer a client</a></li>
        <li><a class="u-link" href="${r("find-the-right-team/")}">Find the right team</a></li>
        <li><a class="u-link" href="${portalHref(r)}"${portalAttrs()}>Client portal</a></li>
      </ul></div>
      <div class="footer-col"><h2>Contact</h2>
        <p class="contact-line">${icon("phone")}<span>${phoneLink()}</span></p>
        <p class="contact-line">${icon("mail")}<span>${emailLink()}</span></p>
        <p class="contact-line">${icon("pin")}<span>${esc(site.city)}</span></p>
        <p class="mt-s"><a class="link" href="${r("contact/")}">Contact page ${arrow}</a></p>
      </div>
    </div>
    <div class="footer-legal">
      <p class="mb-0">Phoenix Accountancy is a trading name of ${site.legalEntity}. Registered in England and Wales, company number ${site.companyNumber}. Registered office: ${site.registeredOffice.street}, ${site.registeredOffice.locality}, ${site.registeredOffice.region}, ${site.registeredOffice.postcode}.</p>
      <p class="mb-0">${esc(site.professionalLine)} ${esc(site.amlLine)} ${esc(site.piiLine)} ${esc(site.icoLine)}.</p>
    </div>
    <div class="footer-bottom">
      <p class="mb-0">© <span data-year>${new Date().getFullYear()}</span> ${site.legalEntity}. All rights reserved.</p>
      <ul>
        <li><a href="${r("privacy-policy/")}">Privacy Policy</a></li>
        <li><a href="${r("cookie-policy/")}">Cookie Policy</a></li>
        <li><a href="${r("website-terms/")}">Website Terms</a></li>
        <li><a href="${r("complaints/")}">Complaints</a></li>
        <li><a href="${r("sitemap/")}">Sitemap</a></li>
        <li><button type="button" data-consent-action="manage">Cookie settings</button></li>
      </ul>
    </div>
  </div>
</footer>`;

const cookieUI = (r) => `
<section class="cookie-banner" id="cookie-banner" aria-label="Cookie consent" hidden>
  <h2>Your privacy</h2>
  <p>We use strictly necessary cookies to run this website. With your permission, we'd also like to use optional analytics cookies to understand how it's used. See our <a href="${r("cookie-policy/")}">Cookie Policy</a>.</p>
  <div class="btn-row">
    <button class="btn" type="button" data-consent-action="accept">Accept all</button>
    <button class="btn" type="button" data-consent-action="reject">Reject optional</button>
    <button class="btn btn--outline" type="button" data-consent-action="manage">Manage</button>
  </div>
</section>
<div class="modal" id="cookie-prefs" hidden>
  <div class="modal__backdrop" data-consent-action="close"></div>
  <div class="modal__panel" role="dialog" aria-modal="true" aria-labelledby="prefs-title" tabindex="-1">
    <button class="modal__close" type="button" data-consent-action="close" aria-label="Close">×</button>
    <h2 id="prefs-title">Cookie preferences</h2>
    <p class="small">Choose which optional cookies you allow. You can change this at any time from the footer.</p>
    <div class="pref"><h3>Strictly necessary</h3><p>Needed for the site to work and to remember your choices. Always on.</p><label class="switch"><input type="checkbox" checked disabled aria-label="Strictly necessary cookies, always on"><span></span></label></div>
    <div class="pref"><h3>Analytics</h3><p>Help us understand how visitors use the site.</p><label class="switch"><input type="checkbox" id="pref-analytics" aria-label="Analytics cookies"><span></span></label></div>
    <div class="pref"><h3>Marketing</h3><p>Not currently in use.</p><label class="switch"><input type="checkbox" id="pref-marketing" aria-label="Marketing cookies"><span></span></label></div>
    <div class="btn-row"><button class="btn" type="button" data-consent-action="save">Save preferences</button><button class="btn btn--outline" type="button" data-consent-action="reject">Reject optional</button></div>
  </div>
</div>`;

/* ---------------------------------------------------------------- schema */
const orgSchema = () => {
  const o = site.registeredOffice;
  const s = {
    "@type": "AccountingService", "@id": `${site.domain}/#organization`, name: site.name, legalName: site.legalEntity, url: `${site.domain}/`,
    logo: `${site.domain}/icon-512.png`, image: `${site.domain}/assets/img/og-default.jpg`,
    address: { "@type": "PostalAddress", streetAddress: o.street, addressLocality: o.locality, addressRegion: o.region, postalCode: o.postcode, addressCountry: o.country },
    areaServed: { "@type": "City", name: "London" },
    makesOffer: services.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.name, url: `${site.domain}/${x.slug}/` } })),
  };
  if (site.phone.verified) s.telephone = site.phone.display;
  if (site.email.verified) s.email = site.email.display;
  return s;
};
export const crumbsSchema = (crumbs) => ({ "@type": "BreadcrumbList", itemListElement: [["Home", ""], ...crumbs].map(([n, h], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: `${site.domain}/${h}` })) });

/* ------------------------------------------------------------------ shell */
export const page = ({ path, title, description, active = "", body, schema = [], ogImage, noindex = false }) => {
  const r = path.endsWith(".html") ? (to = "") => "/" + to : relTo(path);
  const url = `${site.domain}/${path}`;
  const og = ogImage || `${site.domain}/assets/img/og-default.jpg`;
  const robots = PREVIEW ? "noindex, nofollow" : noindex ? "noindex, follow" : "index, follow, max-image-preview:large";
  return `<!doctype html>
<html lang="en-GB"${PREVIEW ? ' data-preview="1"' : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${robots}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Phoenix Accountancy"><meta property="og:locale" content="en_GB">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0B0E13">
<meta name="format-detection" content="telephone=no">
<link rel="icon" href="${r("favicon-32.png")}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${r("apple-touch-icon.png")}">
<link rel="manifest" href="${r("site.webmanifest")}">
<link rel="preload" href="${r("assets/fonts/cormorant-garamond-latin-600-normal.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${r("assets/fonts/inter-latin-wght-normal.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r("assets/css/main.css")}">
<script>document.documentElement.classList.add("js")</script>
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [orgSchema(), ...schema] })}</script>
</head>
<body${PREVIEW ? ' class="is-preview"' : ""}>
${PREVIEW ? `<div class="preview-bar" role="note"><strong>Preview</strong><span>This website is not yet live. Forms are switched off and nothing you enter will be sent.</span></div>` : ""}
${header(r, active)}
<main id="main">
${body(r)}
</main>
${footer(r)}
${cookieUI(r)}
<script src="${r("assets/js/main.js")}" defer></script>
</body>
</html>
`;
};

/* --------------------------------------------------------- shared blocks */
export const pageHero = (r, { crumbs = [], eyebrow, title, lead, image, actions = "" }) => `
<section class="page-hero">
  ${image ? `<div class="page-hero__media">${img(r, image, { alt: "", eager: true, sizes: "60vw" })}</div>${diag("page-hero__line")}` : ""}
  <div class="container">
    <div class="page-hero__text">
      ${crumbs.length ? `<nav aria-label="Breadcrumb"><ol class="breadcrumb">${[["Home", ""], ...crumbs].map(([l, h], i, a) => i === a.length - 1 ? `<li aria-current="page">${esc(l)}</li>` : `<li><a href="${r(h)}">${esc(l)}</a></li>`).join("")}</ol></nav>` : ""}
      ${eyebrow ? `<p class="eyebrow" data-reveal>${esc(eyebrow)}</p>` : ""}
      <h1 data-reveal style="--d:.06s">${title}</h1>
      ${lead ? `<p class="lead" data-reveal style="--d:.12s">${lead}</p>` : ""}
      ${actions ? `<div class="btn-row" data-reveal style="--d:.18s">${actions}</div>` : ""}
    </div>
  </div>
</section>`;
export const heroLine = diag("hero__line");

export const ctaBand = (r, { title = "Let's talk about what you need.", lead = "Book a consultation and we'll discuss your situation, explain how we can help and agree the next steps." } = {}) => `
<section class="cta-band section">
  <div class="container narrow">
    <div class="emblem-ring">${emblemImg(r, "")}</div>
    <h2 data-reveal>${title}</h2>
    <p class="lead" data-reveal style="--d:.08s">${lead}</p>
    <div class="btn-row" data-reveal style="--d:.14s"><a class="btn" href="${r("book-a-consultation/")}">Book a Consultation</a><a class="link" href="${r("contact/")}">Contact us ${arrow}</a></div>
  </div>
</section>`;
