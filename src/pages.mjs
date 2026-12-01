// Page definitions for Phoenix Capital (lending) on the dark-gold design.
import { readFileSync } from "node:fs";
import { site, compliance, values, products, cases, testimonials, team, brokerContacts, articles, insightCategories, keyTerms } from "./config.mjs";
import { esc, img, imgAbs, icon, arrow, pageHero, heroLine, ctaBand, crumbsSchema, PREVIEW, phoneLink, emailLink, emblemImg, brokerLoginHref, brokerLoginAttrs } from "./layout.mjs";

const LEGAL = JSON.parse(readFileSync(new URL("./legal-content.json", import.meta.url)));
const fmtDate = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const faqSchema = (items) => ({ "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const faqList = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="faq__body"><p>${esc(a)}</p></div></details>`).join("")}</div>`;
const riskNote = (text = compliance.risk) => `<p class="risk-note">${icon("info")}<span>${esc(text)}</span></p>`;
const termsStrip = (items) => `<ul class="terms" aria-label="Key terms">${items.map((t, i) => `<li data-reveal style="--d:${i * 0.06}s"><span class="terms__label">${esc(t.label)}</span><span class="terms__value">${t.value}</span></li>`).join("")}</ul>`;
const complianceBlock = () => `<div class="compliance"><p><strong>${esc(compliance.businessPurpose)}</strong></p><p>${esc(compliance.risk)}</p></div>`;

/* ------------------------------------------------------------- components */
const productCards = (r, list = products) => `<div class="grid-3">${list.map((p, i) => `
  <article class="card" data-reveal style="--d:${(i % 3) * 0.07}s">
    <div class="card__media">${img(r, p.image, { alt: "", sizes: "(min-width: 960px) 380px, 100vw" })}</div>
    <div class="card__body">${icon(p.icon, "card__icon")}<h3>${p.name}</h3><p>${esc(p.short)}</p>
      <a class="link stretched" href="${r(`lending/${p.slug}/`)}">View criteria ${arrow}<span class="sr-only"> for ${p.name}</span></a></div>
  </article>`).join("")}</div>`;

const caseCards = (r) => `<div class="grid-3">${cases.map((c, i) => `
  <article class="card" data-reveal style="--d:${i * 0.07}s">
    <div class="card__media">${img(r, c.image, { alt: "" })}<span class="tag">Placeholder</span></div>
    <div class="card__body"><p class="card__meta mb-0"><span>${esc(c.product)}</span><span>${esc(c.location)}</span></p><h3>${esc(c.title)}</h3>
      <dl class="facts"><div><dt>Loan amount</dt><dd>${esc(c.loan)}</dd></div><div><dt>Loan to value</dt><dd>${esc(c.ltv)}</dd></div><div><dt>Term</dt><dd>${esc(c.term)}</dd></div><div><dt>Purpose</dt><dd>${esc(c.purpose)}</dd></div></dl></div>
  </article>`).join("")}</div>`;

const articleCard = (r, a, i = 0) => `
  <article class="card" data-category="${esc(a.category)}" data-reveal style="--d:${(i % 3) * 0.07}s">
    <div class="card__media">${img(r, a.image, { alt: "" })}</div>
    <div class="card__body"><p class="card__meta mb-0"><span>${esc(a.category)}</span><span><time datetime="${a.date}">${fmtDate(a.date)}</time></span></p>
      <h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p><a class="link stretched" href="${r(`insights/${a.slug}/`)}">Read article ${arrow}</a></div>
  </article>`;

/* ------------------------------------------------------------------ forms */
const field = ({ id, label, type = "text", required = false, full = false, hint = "", options, attrs = "", autocomplete, msg, optional = false, prefix }) => {
  const req = required ? " required" : "";
  const desc = [hint ? `${id}-hint` : "", `${id}-error`].filter(Boolean).join(" ");
  const dm = msg ? ` data-required="${esc(msg)}"` : "";
  const ac = autocomplete ? ` autocomplete="${autocomplete}"` : "";
  let c;
  if (type === "select") c = `<select id="${id}" name="${id}"${req}${dm} aria-describedby="${desc}"><option value="">Please choose</option>${options.map((o) => `<option>${esc(o)}</option>`).join("")}</select>`;
  else if (type === "textarea") c = `<textarea id="${id}" name="${id}"${req}${dm} aria-describedby="${desc}" ${attrs}></textarea>`;
  else c = `<input id="${id}" name="${id}" type="${type}"${req}${dm}${ac} aria-describedby="${desc}" ${attrs}>`;
  if (prefix) c = `<div class="input-prefix"><span aria-hidden="true">${prefix}</span>${c}</div>`;
  return `<div class="field${full ? " field--full" : ""}"><label for="${id}">${esc(label)}${required ? '<span class="req" aria-hidden="true">*</span>' : ""}${optional ? '<span class="opt">(optional)</span>' : ""}</label>${c}${hint ? `<span class="field__hint" id="${id}-hint">${esc(hint)}</span>` : ""}<span class="field__error" id="${id}-error" aria-live="polite"></span></div>`;
};
const radios = ({ id, label, options, msg }) => `<div class="field field--full" role="radiogroup" aria-labelledby="${id}-label"><span class="label" id="${id}-label" style="font-size:.8rem;font-weight:600;letter-spacing:.06em;color:var(--ivory)">${esc(label)}<span class="req" aria-hidden="true">*</span></span><div class="choice-group">${options.map((o, i) => `<label class="choice"><input type="radio" id="${id}${i ? "-" + i : ""}" name="${id}" value="${esc(o)}" required data-required="${esc(msg)}" aria-describedby="${id}-error"><span>${esc(o)}</span></label>`).join("")}</div><span class="field__error" id="${id}-error" aria-live="polite"></span></div>`;
const checks = ({ id, label, options }) => `<div class="field field--full"><span class="label" style="font-size:.8rem;font-weight:600;letter-spacing:.06em;color:var(--ivory)">${esc(label)}</span><div class="choice-group">${options.map((o, i) => `<label class="choice"><input type="checkbox" id="${id}-${i}" name="${id}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join("")}</div></div>`;
const consentBox = (id, text, msg) => `<div class="field field--full"><label class="consent" for="${id}"><input type="checkbox" id="${id}" name="${id}" value="yes" required data-required="${esc(msg)}" aria-describedby="${id}-error"><span>${esc(text)}<span class="req" aria-hidden="true">*</span></span></label><span class="field__error" id="${id}-error" aria-live="polite"></span></div>`;
const formTop = PREVIEW ? `<p class="preview-notice"><strong>Preview:</strong> this form is switched off while the website is being finalised. Nothing you enter will be sent.</p>` : "";
const errors = `<div class="form-errors" role="alert" tabindex="-1" hidden><strong>Please check the following:</strong><ul></ul></div>`;
const honeypot = `<div class="hp" aria-hidden="true"><label for="website">Leave this empty</label><input id="website" name="website" type="text" tabindex="-1" autocomplete="off"></div>`;
const privacy = (r, text = "We'll use your details only to respond to your enquiry.") => `<p class="form__privacy">${text} See our <a href="${r("privacy-policy/")}">Privacy Policy</a>.</p>`;

/* =================================================================== HOME */
const home = {
  path: "", title: "Phoenix Capital | Bridging & Development Finance Lender, UK",
  description: "Phoenix Capital is a UK direct lender providing short-term, business-purpose property finance: bridging, refurbishment, development, auction and commercial bridging loans.",
  body: (r) => `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__media">${img(r, "st-pauls-night", { eager: true, sizes: "(min-width: 860px) 58vw, 100vw" })}</div>
  ${heroLine}
  <div class="container"><div class="hero__text">
    <p class="eyebrow" data-reveal>Specialist property finance</p>
    <h1 id="hero-title" data-reveal style="--d:.05s"><span>Decisive capital</span><span class="gold">for property and business.</span></h1>
    <p class="lead" data-reveal style="--d:.1s">Fast, flexible, business-purpose finance for investors, developers and companies, decided by the people who lend.</p>
    <div class="btn-row" data-reveal style="--d:.16s"><a class="btn" href="${r("contact/")}">Submit an Enquiry</a><a class="link" href="${r("lending/")}">View Lending Criteria ${arrow}</a></div>
  </div></div>
</section>
<section class="section--tight" aria-label="Key terms"><div class="container">${termsStrip(keyTerms)}</div></section>
<section class="section--tight" aria-labelledby="why-title" style="padding-top:0"><div class="container">
  <h2 class="sr-only" id="why-title">Why Phoenix Capital</h2>
  <div class="values">${values.map((v, i) => `<div class="value" data-reveal style="--d:${i * 0.07}s">${icon(v.icon)}<h3>${v.title}</h3><p>${v.text}</p></div>`).join("")}</div>
</div></section>
<section class="section alt" aria-labelledby="products-title"><div class="container">
  <div class="head head--row"><div><p class="eyebrow">Lending</p><h2 id="products-title">Finance shaped to the transaction.</h2></div><a class="link" href="${r("lending/")}">All lending criteria ${arrow}</a></div>
  ${productCards(r)}
</div></section>
<section class="section" aria-labelledby="how-title"><div class="container">
  <div class="head"><p class="eyebrow">How it works</p><h2 id="how-title">A clear path from enquiry to completion.</h2></div>
  <ol class="steps">
    <li class="step" data-reveal><h3>Enquiry</h3><p>Share the property, the loan required and your exit. A short conversation is often enough for an initial view.</p></li>
    <li class="step" data-reveal style="--d:.07s"><h3>Terms issued</h3><p>We set out indicative terms in writing, with rates, fees and conditions stated plainly.</p></li>
    <li class="step" data-reveal style="--d:.14s"><h3>Valuation &amp; legals</h3><p>We instruct a valuation, and our solicitors work alongside yours to keep matters moving.</p></li>
    <li class="step" data-reveal style="--d:.21s"><h3>Funds released</h3><p>Once conditions are satisfied, funds are released on completion.</p></li>
  </ol>
</div></section>
<section class="section alt" aria-labelledby="cases-title"><div class="container">
  <div class="head head--row"><div><p class="eyebrow">Recent transactions</p><h2 id="cases-title">Selected lending.</h2></div><p class="small mb-0" style="max-width:26em"><span class="tag">Placeholder</span><br><br>Replace with completed transactions, published with the borrower's consent.</p></div>
  ${caseCards(r)}
</div></section>
<section class="split-band" aria-labelledby="brokers-title">
  <div class="split-band__media">${img(r, "city-skyline-dusk", { alt: "", sizes: "(min-width: 860px) 50vw, 100vw" })}</div>
  <div class="split-band__text"><p class="eyebrow">For introducers</p><h2 id="brokers-title">A lender brokers can rely on.</h2>
    <p class="lead mt-m">Straight answers, early. A named contact for every case, and your client relationship respected throughout.</p>
    <div class="btn-row mt-l"><a class="btn" href="${r("brokers/")}#register">Register as a Broker</a><a class="link" href="${r("brokers/")}">Working with us ${arrow}</a></div></div>
</section>
<section class="section" aria-labelledby="quotes-title"><div class="container">
  <div class="head head--row"><div><p class="eyebrow">Testimonials</p><h2 id="quotes-title">In their words.</h2></div><span class="tag">Placeholder: genuine quotes only</span></div>
  <div class="quotes">${testimonials.map((t, i) => `<figure class="quote" data-reveal style="--d:${i * 0.07}s"><blockquote>${esc(t.quote)}</blockquote><figcaption>${esc(t.by)}</figcaption></figure>`).join("")}</div>
</div></section>
${ctaBand(r)}`,
};

/* ================================================================ LENDING */
const lending = {
  path: "lending/", title: "Lending Criteria | Bridging, Refurbishment & Development Finance | Phoenix Capital", active: "lending/",
  description: "Lending criteria for Phoenix Capital's short-term, business-purpose property finance: bridging, refurbishment, development, auction, commercial bridging and business loans.",
  schema: [crumbsSchema([["Lending", "lending/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Lending", "lending/"]], eyebrow: "Lending", title: "Short-term finance for <span class=\"gold\">property and business.</span>", lead: "Six facilities, one approach: understand the asset, agree the plan, commit to the terms.", image: "canary-wharf" })}
<section class="section--tight"><div class="container">${termsStrip(keyTerms)}</div></section>
<section class="section" style="padding-top:0"><div class="container">
  <div class="head"><p class="eyebrow">Our products</p><h2>Choose a facility.</h2></div>${productCards(r)}
</div></section>
<section class="section alt"><div class="container grid-2">
  <div><p class="eyebrow">Across our lending</p><h2>What we look for.</h2><p class="lead mt-m">Criteria guide our decisions; they don't replace judgement. If a case falls outside the figures shown, we're still glad to discuss it.</p></div>
  <div><ul class="check-list">
    <li><span><strong style="color:var(--ivory)">Security:</strong> residential investment, commercial, semi-commercial and mixed-use property, and land in some cases.</span></li>
    <li><span><strong style="color:var(--ivory)">Borrowers:</strong> experienced and first-time investors, developers, limited companies, LLPs and SPVs.</span></li>
    <li><span><strong style="color:var(--ivory)">Purpose:</strong> business or investment purposes only. We don't lend on property that is, or will be, occupied by the borrower or their family.</span></li>
    <li><span><strong style="color:var(--ivory)">Exit:</strong> a clear and evidenced route to repayment, typically a sale or a refinance.</span></li>
  </ul><div class="mt-l">${riskNote()}</div></div>
</div></section>
${ctaBand(r)}`,
};

const productPage = (p) => {
  const path = `lending/${p.slug}/`;
  return {
    path, title: p.seoTitle, description: p.seoDesc, active: "lending/", ogImage: imgAbs(p.image),
    schema: [crumbsSchema([["Lending", "lending/"], [p.name, path]]), faqSchema(p.faqs), { "@type": "Service", name: p.name, provider: { "@id": `${site.domain}/#financialservice` }, areaServed: { "@type": "Country", name: "United Kingdom" }, url: `${site.domain}/${path}` }],
    body: (r) => `
${pageHero(r, { crumbs: [["Lending", "lending/"], [p.name, path]], eyebrow: "Lending", title: p.name, lead: esc(p.lead), image: p.image,
  actions: `<a class="btn" href="${r("contact/")}">Submit an Enquiry</a><a class="link" href="#criteria">Key criteria ${arrow}</a>` })}
<section class="section--tight"><div class="container">${termsStrip(p.strip)}</div></section>
<section class="section" style="padding-top:0"><div class="container grid-2 grid-2--center">
  <div><p class="eyebrow">Overview</p><h2>What it is.</h2><p class="lead mt-m">${esc(p.what[0])}</p>${p.what.slice(1).map((t) => `<p class="mt-m">${esc(t)}</p>`).join("")}</div>
  <figure data-reveal style="margin:0;border:1px solid var(--bronze)">${img(r, p.image2 || p.image, { sizes: "(min-width: 960px) 560px, 100vw" })}</figure>
</div></section>
<section class="section alt"><div class="container grid-2">
  <div><p class="eyebrow">Typical uses</p><h2>When it's used.</h2></div>
  <ul class="check-list" data-reveal>${p.uses.map((u) => `<li>${esc(u)}</li>`).join("")}</ul>
</div></section>
<section class="section" id="criteria"><div class="container grid-2">
  <div><p class="eyebrow">Key criteria</p><h2>The terms, plainly.</h2><p class="mt-m">Indicative only. Final terms depend on the property, the borrower and the plan.</p></div>
  <div data-reveal><table class="criteria"><caption class="sr-only">${p.name} key criteria</caption><tbody>${Object.entries(p.criteria).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table><div class="mt-m">${riskNote()}</div></div>
</div></section>
<section class="section alt"><div class="container grid-2">
  <div><p class="eyebrow">Questions</p><h2>Frequently asked.</h2></div><div data-reveal>${faqList(p.faqs)}</div>
</div></section>
<section class="section"><div class="container">
  <div class="head head--row"><div><p class="eyebrow">Related</p><h2>Other facilities.</h2></div><a class="link" href="${r("lending/")}">All lending ${arrow}</a></div>
  ${productCards(r, products.filter((x) => x.slug !== p.slug).slice(0, 3))}
</div></section>
${ctaBand(r, { title: `Discuss a ${p.name.toLowerCase()} case.` })}`,
  };
};

/* ================================================================ BROKERS */
const brokers = {
  path: "brokers/", title: "For Brokers & Introducers | Bridging Finance Lender | Phoenix Capital", active: "brokers/",
  description: "Phoenix Capital works with finance brokers and introducers on bridging, refurbishment and development finance. Register to receive our criteria and a named lending contact.",
  schema: [crumbsSchema([["Brokers", "brokers/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Brokers", "brokers/"]], eyebrow: "Brokers & introducers", title: "Built to work <span class=\"gold\">alongside you.</span>", lead: "Clear answers, a named contact and your client relationship respected from first call to completion.", image: "city-skyline-dusk",
  actions: `<a class="btn" href="#register">Register as a Broker</a><a class="btn btn--outline" href="${brokerLoginHref(r)}"${brokerLoginAttrs()}>${icon("lock")}Broker login</a>` })}
<section class="section"><div class="container">
  <div class="head"><p class="eyebrow">Working with us</p><h2>What introducers can expect.</h2></div>
  <div class="help-grid" style="grid-template-columns:repeat(2,1fr)">
    <div class="help-item"><h3>A decision-maker on every call</h3><p>Speak to someone who can give a view on the case, not only take the details.</p></div>
    <div class="help-item"><h3>Your client stays your client</h3><p>We keep you informed at every stage and don't approach your clients directly for future business.</p></div>
    <div class="help-item"><h3>Prompt, written terms</h3><p>Indicative terms within ${esc(site.responseTime.replace("business hours", "hours"))} of a complete enquiry, with fees and conditions set out clearly.</p></div>
    <div class="help-item"><h3>Procuration fees</h3><p>[Procuration fee terms to be confirmed: rate, basis and timing of payment.]</p></div>
  </div>
</div></section>
<section class="section alt portal-band" id="broker-portal"><div class="container grid-2">
  <div>
    <p class="eyebrow">Broker portal</p><h2>Your cases, in one <span class="gold">secure place.</span></h2>
    <p class="mt-m">Registered brokers have their own login to submit and follow cases, share documents and talk to our lending team.${site.brokerLogin ? "" : (PREVIEW ? ` <span class="tbc">portal launching soon</span>` : " The portal is launching soon.")}</p>
    <ul class="portal-points">
      <li>${icon("lock")}<span><strong>Secure sign-in.</strong> Every login is protected by two-factor authentication.</span></li>
      <li>${icon("doc")}<span><strong>Submit and track cases.</strong> See where each case stands, from enquiry to completion.</span></li>
      <li>${icon("upload")}<span><strong>Share documents.</strong> Upload valuations, ID and case papers directly, without email attachments.</span></li>
      <li>${icon("mail")}<span><strong>Message our team</strong> and request redemption statements for your clients.</span></li>
    </ul>
    <div class="btn-row mt-l">${site.brokerLogin
      ? `<a class="btn" href="${site.brokerLogin}" rel="noopener">${icon("lock")}Log in to the broker portal</a>`
      : `<span class="btn btn--disabled" aria-disabled="true">${icon("lock")}Portal login coming soon</span>`}<a class="link" href="#register">Not registered yet? ${arrow}</a></div>
  </div>
  <div class="portal-card" aria-hidden="true">
    <div class="portal-card__head">${icon("lock")}<span>Broker login</span></div>
    <div class="portal-card__field"><span>Email</span><i></i></div>
    <div class="portal-card__field"><span>Password</span><i></i></div>
    <div class="portal-card__field portal-card__code"><span>Authentication code</span><b>• • •  • • •</b></div>
    <p>Access is set up once your registration has been approved.</p>
  </div>
</div></section>
<section class="section" id="register"><div class="container grid-2" style="grid-template-columns:1fr 1.6fr">
  <div><p class="eyebrow">Registration</p><h2>Register as a broker.</h2><p class="mt-m">Complete the form and we'll confirm your registration and introduce your named contact.</p><p class="small">Once your firm has been approved, we'll email you an invitation to set up your broker portal login.</p></div>
  <div>
    <form class="form" action="${site.forms.broker}" method="post" novalidate data-validate data-success="broker-success">
      ${formTop}${errors}
      <fieldset class="form-section"><legend><span>01</span>Your firm</legend>
        ${field({ id: "firm_name", label: "Firm name", required: true, autocomplete: "organization", msg: "Please enter your firm name." })}
        ${field({ id: "fca_frn", label: "FCA firm reference number", optional: true, attrs: 'inputmode="numeric" pattern="[0-9]{6,7}" data-pattern="FRNs are six or seven digits."' })}
        ${field({ id: "firm_postcode", label: "Office postcode", optional: true, autocomplete: "postal-code" })}
        ${field({ id: "network", label: "Network or mortgage club", optional: true })}
      </fieldset>
      <fieldset class="form-section"><legend><span>02</span>Your details</legend>
        ${field({ id: "contact_name", label: "Full name", required: true, autocomplete: "name", msg: "Please enter your name." })}
        ${field({ id: "role", label: "Role", optional: true, autocomplete: "organization-title" })}
        ${field({ id: "broker_email", label: "Email", type: "email", required: true, autocomplete: "email", msg: "Please enter your email address." })}
        ${field({ id: "broker_phone", label: "Phone", type: "tel", required: true, autocomplete: "tel", msg: "Please enter a phone number." })}
      </fieldset>
      <fieldset class="form-section"><legend><span>03</span>Your business</legend>
        ${checks({ id: "deal_types", label: "Typical cases", options: products.map((p) => p.name) })}
        ${field({ id: "broker_message", label: "Anything else we should know", type: "textarea", full: true, optional: true })}
        ${consentBox("broker_confirm", "I confirm that I am a professional introducer and that the cases I introduce will be for business or investment purposes.", "Please confirm to continue.")}
      </fieldset>
      ${honeypot}<input type="hidden" name="form_type" value="broker_registration">
      <div class="form__actions">${privacy(r, "We'll use these details to manage your registration and your broker portal account.")}<button class="btn" type="submit">Register</button></div>
    </form>
    <div class="form-success" id="broker-success" hidden><h2>Thank you.</h2><p>Your registration has been received. We'll check your firm's details and, once approved, email you an invitation to set up your broker portal login.</p></div>
    ${complianceBlock()}
  </div>
</div></section>
<section class="section alt"><div class="container grid-2">
  <div><p class="eyebrow">Key contacts</p><h2>Who you'll speak to.</h2>${PREVIEW ? `<p class="mt-m"><span class="tag">Placeholder</span></p>` : ""}</div>
  <div>${brokerContacts.map((c) => `<div class="contact-block"><h3>${esc(c.name)}</h3><p class="person__role">${esc(c.role)}</p><p class="small mb-0">${esc(c.phone)}<br>${esc(c.email)}</p></div>`).join("")}
    <div class="contact-block"><h3>Broker enquiries</h3><p class="contact-line">${icon("mail")}<span><a href="mailto:${site.brokerEmail.display}">${site.brokerEmail.display}</a></span></p><p class="contact-line mb-0">${icon("phone")}<span>${phoneLink()}</span></p></div></div>
</div></section>
<section class="section--tight" id="criteria-sheet"><div class="container narrow"><div class="downloads">
  <div class="download">${icon("doc", "doc")}<div><h3>Lending criteria sheet</h3><p>A one-page summary of our products and criteria for introducers. PDF${PREVIEW ? ` <span class="tbc">placeholder</span>` : ""}</p></div><a class="btn btn--outline btn--sm" href="${r("assets/docs/phoenix-capital-criteria-sheet.pdf")}" download>Download</a></div>
</div></div></section>
${ctaBand(r, { title: "Have a case to discuss?", lead: "Send us the essentials and we'll come back to you with a clear view." })}`,
};

/* ================================================================== ABOUT */
const about = {
  path: "about/", title: "About Phoenix Capital | Direct Property Finance Lender", active: "about/",
  description: "Phoenix Capital is a direct, decision-making lender providing short-term, business-purpose property finance across the UK.",
  schema: [crumbsSchema([["About", "about/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["About", "about/"]], eyebrow: "About us", title: "Capital with conviction, <span class=\"gold\">applied with care.</span>", lead: "A direct lender for property investors, developers and businesses who value judgement and straight answers.", image: "city-dusk-dome" })}
<section class="section"><div class="container grid-2">
  <div><p class="eyebrow">Our story</p><h2>Built around the decision.</h2></div>
  <div class="prose"><p>Phoenix Capital was established to give property investors and businesses a more direct route to short-term finance.</p><p>[Founding story to be added: when the business was established, by whom, and the experience the founders bring.]</p><p>Our approach is simple. We take time to understand each proposal, we decide promptly, and we stand behind the terms we issue.</p></div>
</div></section>
<section class="section--tight"><div class="container"><div class="values">${values.map((v) => `<div class="value">${icon(v.icon)}<h3>${v.title}</h3><p>${v.text}</p></div>`).join("")}</div></div></section>
<section class="section alt"><div class="container">
  <div class="head"><p class="eyebrow">Lending philosophy</p><h2>Three principles.</h2></div>
  <ol class="steps" style="grid-template-columns:repeat(3,1fr)">
    <li class="step"><h3>Judgement over formula</h3><p>We read the whole proposal: the asset, the experience behind it and the route out. Criteria inform our decisions; they don't make them.</p></li>
    <li class="step"><h3>Plain terms, early</h3><p>We'd rather give a clear answer quickly than a vague one slowly. Rates, fees and conditions are set out in writing at the start.</p></li>
    <li class="step"><h3>Commitment to the plan</h3><p>Once we've agreed to lend, we work to complete. If circumstances change during the term, we expect to talk, not to surprise.</p></li>
  </ol>
</div></section>
<section class="section"><div class="container">
  <div class="head head--row"><div><p class="eyebrow">Our team</p><h2>The people who decide.</h2></div>${PREVIEW ? `<span class="tag">Placeholder photos and names</span>` : ""}</div>
  <div class="grid-3">${team.map((m) => `<article class="person" data-reveal><div class="person__photo">${emblemImg(r, "emblem")}</div><h3>${esc(m.name)}</h3><p class="person__role mb-0">${esc(m.role)}</p><p class="small">[Short biography: background, experience and areas of focus.]</p></article>`).join("")}</div>
</div></section>
<section class="section alt"><div class="container grid-2">
  <div><p class="eyebrow">Funding approach</p><h2>Capital that's ready to lend.</h2></div>
  <div class="prose"><p>Certainty of funding is central to certainty of completion.</p><p>[Describe the funding model, for example private capital, family office or institutional facilities. Confirm all statements about funding with your solicitor before publishing.]</p></div>
</div></section>
${ctaBand(r)}`,
};

/* =============================================================== INSIGHTS */
const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
const insights = {
  path: "insights/", title: "Insights | Bridging & Development Finance Guides | Phoenix Capital", active: "insights/",
  description: "Guides on bridging loans, refurbishment and development finance, auction purchases and working with a specialist lender, from Phoenix Capital.",
  schema: [crumbsSchema([["Insights", "insights/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Insights", "insights/"]], eyebrow: "Insights", title: "Notes on <span class=\"gold\">property finance.</span>", lead: "Practical guidance for borrowers and introducers, written by our lending team." })}
<section class="section"><div class="container">
  <div class="filters" data-filters role="group" aria-label="Filter articles by category"><button class="filter" type="button" data-filter="all" aria-pressed="true">All</button>${insightCategories.map((c) => `<button class="filter" type="button" data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("")}</div>
  <p class="sr-only" aria-live="polite" data-filter-status></p>
  <div class="grid-3">${sorted.map((a, i) => articleCard(r, a, i)).join("")}</div>
  <p class="muted" data-empty hidden>No articles in this category yet.</p>
</div></section>
${ctaBand(r)}`,
};
const articlePage = (a) => ({
  path: `insights/${a.slug}/`, title: `${a.title} | Phoenix Capital Insights`, description: a.excerpt, active: "insights/", ogImage: imgAbs(a.image),
  schema: [crumbsSchema([["Insights", "insights/"], [a.title, `insights/${a.slug}/`]]), { "@type": "Article", headline: a.title, datePublished: a.date, description: a.excerpt, image: imgAbs(a.image), author: { "@id": `${site.domain}/#organization` }, publisher: { "@id": `${site.domain}/#organization` } }],
  body: (r) => `
${pageHero(r, { crumbs: [["Insights", "insights/"], [a.title, `insights/${a.slug}/`]], eyebrow: `${a.category} · ${fmtDate(a.date)} · ${a.read} min read`, title: esc(a.title), lead: esc(a.excerpt), image: a.image })}
<article class="section"><div class="container narrow"><div class="prose">${a.body}</div>
<p class="note mt-l">This article is for general information only and isn't financial, legal or tax advice. ${esc(compliance.businessPurpose)}</p></div></article>
<section class="section alt"><div class="container"><div class="head head--row"><div><p class="eyebrow">Further reading</p><h2>More insights.</h2></div><a class="link" href="${r("insights/")}">All insights ${arrow}</a></div>
<div class="grid-3">${sorted.filter((x) => x.slug !== a.slug).slice(0, 3).map((x, i) => articleCard(r, x, i)).join("")}</div></div></section>
${ctaBand(r)}`,
});

/* ======================================================= CONTACT / ENQUIRY */
const contact = {
  path: "contact/", title: "Submit an Enquiry | Contact Phoenix Capital", active: "contact/",
  description: "Submit a bridging, refurbishment, development or business loan enquiry to Phoenix Capital. A member of our lending team will respond with a clear view.",
  schema: [crumbsSchema([["Contact", "contact/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Contact", "contact/"]], eyebrow: "Submit an enquiry", title: "Tell us about <span class=\"gold\">the transaction.</span>", lead: `Share the essentials below. We aim to respond to complete enquiries within ${esc(site.responseTime)}.`, image: "st-pauls-dome" })}
<section class="section"><div class="container grid-2" style="grid-template-columns:1.6fr 1fr">
  <div>
    <form class="form" action="${site.forms.enquiry}" method="post" novalidate data-validate data-success="enquiry-success">
      ${formTop}${errors}
      <fieldset class="form-section"><legend><span>01</span>About you</legend>
        ${field({ id: "name", label: "Full name", required: true, autocomplete: "name", msg: "Please enter your name." })}
        ${field({ id: "company", label: "Company", optional: true, autocomplete: "organization" })}
        ${field({ id: "email", label: "Email", type: "email", required: true, autocomplete: "email", msg: "Please enter your email address." })}
        ${field({ id: "phone", label: "Phone", type: "tel", required: true, autocomplete: "tel", msg: "Please enter a phone number." })}
        ${radios({ id: "applicant_type", label: "Are you a broker or a direct borrower?", options: ["Broker or introducer", "Direct borrower"], msg: "Please choose one option." })}
      </fieldset>
      <fieldset class="form-section"><legend><span>02</span>The loan</legend>
        ${field({ id: "loan_amount", label: "Loan amount", required: true, prefix: "£", attrs: 'inputmode="numeric" data-money', msg: "Please enter the loan amount required." })}
        ${field({ id: "property_value", label: "Property value", required: true, prefix: "£", attrs: 'inputmode="numeric" data-money', msg: "Please enter the estimated property value." })}
        <div class="ltv-readout" aria-live="polite">Indicative loan to value <output data-ltv>—</output></div>
        ${field({ id: "property_type", label: "Property type", type: "select", required: true, options: ["Residential investment", "House in multiple occupation", "Block of flats", "Semi-commercial / mixed use", "Commercial", "Land", "Development site", "Other"], msg: "Please choose a property type." })}
        ${field({ id: "location", label: "Property location", required: true, hint: "Town or postcode", autocomplete: "off", msg: "Please enter the property location." })}
        ${field({ id: "loan_purpose", label: "Loan purpose", type: "select", required: true, options: ["Purchase", "Auction purchase", "Refinance", "Refurbishment", "Development", "Capital raise for business", "Other"], msg: "Please choose the loan purpose." })}
        ${field({ id: "term", label: "Term required", type: "select", required: true, options: ["Up to 6 months", "6 to 12 months", "12 to 18 months", "18 to 24 months", "Over 24 months"], msg: "Please choose a term." })}
        ${field({ id: "exit_strategy", label: "Exit strategy", type: "select", required: true, full: true, options: ["Sale of the property", "Refinance to a term loan", "Sale of units on completion", "Refinance on completion of works", "Other (please explain below)"], msg: "Please choose an exit strategy." })}
        ${field({ id: "message", label: "Message", type: "textarea", full: true, optional: true, hint: "Experience, timescales, works planned: anything that helps us assess the case." })}
      </fieldset>
      <fieldset class="form-section"><legend><span>03</span>Confirmation</legend>
        ${consentBox("business_purpose", compliance.consent, "Please confirm the loan is for business or investment purposes.")}
      </fieldset>
      ${honeypot}
      <div class="form__actions">${privacy(r)}<button class="btn" type="submit">Submit Enquiry</button></div>
    </form>
    <div class="form-success" id="enquiry-success" hidden><h2>Thank you.</h2><p>Your enquiry has been received. A member of our lending team will be in touch within ${esc(site.responseTime)}.</p></div>
    ${complianceBlock()}
  </div>
  <aside aria-label="Contact details">
    <div class="contact-block"><h3>Response time</h3><p class="small mb-0">We aim to respond to complete enquiries within ${esc(site.responseTime)}. For time-critical cases such as auction purchases, please call as well.</p></div>
    <div class="contact-block"><h3>Speak to us</h3><p class="contact-line">${icon("phone")}<span>${phoneLink()}</span></p><p class="contact-line">${icon("mail")}<span>${emailLink()}</span></p><p class="small mb-0">${esc(site.hours)}</p></div>
    <div class="contact-block"><h3>Existing borrowers</h3><p class="small">Repaying a loan?</p><a class="link" href="${r("redemption-statements/")}">Request a redemption statement ${arrow}</a></div>
    <div class="contact-block"><h3>Registered office</h3><p class="small mb-0">${site.legalEntity}<br>${site.registeredOffice.street}<br>${site.registeredOffice.locality}, ${site.registeredOffice.region}<br>${site.registeredOffice.postcode}</p></div>
  </aside>
</div></section>`,
};

/* ================================================= REDEMPTION STATEMENTS */
const redemptionFaqs = [
  ["Who can request a redemption statement?", "The borrower, or a solicitor, conveyancer or broker acting with the borrower's authority. We may contact the borrower to confirm."],
  ["How long is a statement valid?", "Each statement shows a 'valid up to' date. If the redemption date changes, or a payment is made before then, please request a new statement."],
  ["Does the statement include an early repayment charge?", "If one applies under the facility agreement, it's included and the date it expires is shown."],
  ["Will you remove your charge from the property?", "Yes. Once the loan has redeemed and funds have cleared, we arrange for our charge to be removed at HM Land Registry, electronically where possible."],
];
const redemption = {
  path: "redemption-statements/", title: "Redemption Statements | Repaying Your Loan | Phoenix Capital",
  description: "How borrowers and their solicitors can request a redemption statement from Phoenix Capital, what it includes and how to repay a loan safely.",
  schema: [crumbsSchema([["Redemption statements", "redemption-statements/"]]), faqSchema(redemptionFaqs)],
  body: (r) => `
${pageHero(r, { crumbs: [["Redemption statements", "redemption-statements/"]], eyebrow: "Existing borrowers", title: "Redemption <span class=\"gold\">statements.</span>", lead: "Repaying your loan? Request a redemption statement showing the exact amount needed to repay on your chosen date.",
  actions: `<a class="btn" href="#request">Request a statement</a><a class="link" href="#repaying">Repaying safely ${arrow}</a>` })}
<section class="section"><div class="container grid-2">
  <div><p class="eyebrow">What it shows</p><h2>Everything needed to repay.</h2><p class="mt-m">We aim to issue statements within ${esc(site.redemptionTurnaround)} of a complete request.</p></div>
  <ul class="check-list" data-reveal>
    <li>The outstanding loan balance and any further advances</li>
    <li>Interest up to and including the expected redemption date</li>
    <li>Any fees due under the facility agreement, such as exit or legal fees</li>
    <li>Any early repayment charge, with the date it expires</li>
    <li>Payments received but not yet cleared, and payments already made</li>
    <li>The total amount to repay, and the date the figure is valid until</li>
  </ul>
</div></section>
<section class="section alt" id="request"><div class="container grid-2" style="grid-template-columns:1fr 1.6fr">
  <div><p class="eyebrow">Request</p><h2>Request a statement.</h2><p class="mt-m">Statements are sent only to the borrower, or to a firm we've verified as acting for them. We may contact the borrower to confirm a request.</p></div>
  <div>
    <form class="form" action="${site.forms.redemption}" method="post" novalidate data-validate data-success="redemption-success">
      ${formTop}${errors}
      <fieldset class="form-section"><legend><span>01</span>About you</legend>
        ${radios({ id: "requester_type", label: "I am", options: ["The borrower", "A solicitor or conveyancer", "A broker"], msg: "Please choose one option." })}
        ${field({ id: "requester_name", label: "Full name", required: true, autocomplete: "name", msg: "Please enter your name." })}
        ${field({ id: "requester_firm", label: "Firm", optional: true, autocomplete: "organization", hint: "If you're acting for the borrower" })}
        ${field({ id: "requester_email", label: "Email", type: "email", required: true, autocomplete: "email", msg: "Please enter your email address." })}
        ${field({ id: "requester_phone", label: "Phone", type: "tel", required: true, autocomplete: "tel", msg: "Please enter a phone number." })}
      </fieldset>
      <fieldset class="form-section"><legend><span>02</span>The loan</legend>
        ${field({ id: "loan_account", label: "Loan account number", required: true, msg: "Please enter the loan account number." })}
        ${field({ id: "borrower_names", label: "Borrower name(s)", required: true, msg: "Please enter the borrower's name." })}
        ${field({ id: "security_address", label: "Security property address", required: true, full: true, autocomplete: "off", msg: "Please enter the property address." })}
        ${field({ id: "redemption_date", label: "Expected redemption date", type: "date", required: true, msg: "Please choose the expected redemption date." })}
        ${field({ id: "redemption_notes", label: "Anything else", type: "textarea", full: true, optional: true, hint: "For example, partial redemption or a change to the expected date." })}
        ${consentBox("redemption_authority", "I confirm I am the borrower, or I am authorised by the borrower to request this statement. I understand Phoenix Capital may contact the borrower to verify this request.", "Please confirm you are the borrower or authorised to act for them.")}
      </fieldset>
      ${honeypot}
      <div class="form__actions">${privacy(r, "We'll use these details only to process your request.")}<button class="btn" type="submit">Request statement</button></div>
    </form>
    <div class="form-success" id="redemption-success" hidden><h2>Request received.</h2><p>We'll verify the request and send the statement securely to the borrower or their verified representative.</p></div>
  </div>
</div></section>
<section class="section" id="repaying"><div class="container grid-2">
  <div><p class="eyebrow">Repaying safely</p><h2>Protect the payment.</h2></div>
  <div>
    <p class="risk-note">${icon("info")}<span><strong>We will never change our bank details by email.</strong> Before sending funds, confirm our payment details by phone on ${esc(site.phone.display)}, using a number you already hold for us, not one taken from an email. If you receive a message saying our details have changed, call us before doing anything.</span></p>
    <ul class="check-list mt-m">
      <li>Quote the loan account number and the borrower's surname as the payment reference. Payments without them may be returned.</li>
      <li>Interest continues to accrue until funds are received and cleared, and the figure is valid only up to the date shown on the statement.</li>
      <li>Don't cancel any Direct Debit before redemption; we cancel it once the loan is repaid.</li>
      <li>Any overpayment is refunded once cleared, which can take up to 10 working days.</li>
      <li>Once the loan has redeemed, we arrange for our charge to be removed at HM Land Registry, electronically where possible.</li>
    </ul>
  </div>
</div></section>
<section class="section alt"><div class="container grid-2">
  <div><p class="eyebrow">Questions</p><h2>Common questions.</h2><p class="mt-m small">Need help? Call ${phoneLink()} or email ${esc(site.servicingEmail)}.</p></div>
  <div data-reveal>${faqList(redemptionFaqs)}</div>
</div></section>`,
};

/* ================================================================== LEGAL */
const legalPage = (slug, title, description) => ({
  path: `${slug}/`, title: `${title} | Phoenix Capital`, description, schema: [crumbsSchema([[title, `${slug}/`]])],
  body: (r) => `
${pageHero(r, { crumbs: [[title, `${slug}/`]], eyebrow: "Legal", title, lead: "Last updated: [date]" })}
<section class="section"><div class="container narrow prose">${PREVIEW && slug !== "privacy-policy" ? `<p class="note"><strong>Preview:</strong> suggested structure only. Final wording to be prepared or reviewed by Phoenix Capital's solicitor.</p>` : ""}${LEGAL[slug]}</div></section>`,
});
const legal = [
  legalPage("privacy-policy", "Privacy Policy", "How Phoenix Capital collects, uses, shares and protects personal data, and your rights under UK data protection law."),
  legalPage("cookie-policy", "Cookie Policy", "Information about the cookies used on the Phoenix Capital website and how to manage your preferences."),
  legalPage("terms-of-use", "Terms of Use", "The terms governing use of the Phoenix Capital website."),
  legalPage("complaints", "Complaints", "How to raise a complaint with Phoenix Capital and how we will handle it."),
  legalPage("important-information", "Important Information", "Important information about Phoenix Capital, the regulatory status of our loans and the risks of secured borrowing."),
];

const sitemapPage = {
  path: "sitemap/", title: "Sitemap | Phoenix Capital", description: "All pages on the Phoenix Capital website.",
  body: (r) => `${pageHero(r, { crumbs: [["Sitemap", "sitemap/"]], eyebrow: "Sitemap", title: "Sitemap" })}
<section class="section"><div class="container narrow"><ul class="check-list check-list--2">${[
    ["Home", ""], ["Lending", "lending/"], ...products.map((p) => [p.name, `lending/${p.slug}/`]), ["Brokers", "brokers/"], ["About", "about/"], ["Insights", "insights/"],
    ...sorted.map((a) => [`Insight: ${a.title}`, `insights/${a.slug}/`]), ["Submit an enquiry", "contact/"], ["Redemption statements", "redemption-statements/"],
    ["Privacy Policy", "privacy-policy/"], ["Cookie Policy", "cookie-policy/"], ["Terms of Use", "terms-of-use/"], ["Complaints", "complaints/"], ["Important Information", "important-information/"],
  ].map(([n, h]) => `<li><a class="u-link" href="${r(h)}">${esc(n)}</a></li>`).join("")}</ul></div></section>`,
};

const notFound = {
  path: "404.html", file: "404.html", noindex: true, title: "Page not found | Phoenix Capital", description: "This page could not be found.",
  body: (r) => `${pageHero(r, { eyebrow: "404", title: "This page could not be <span class=\"gold\">found.</span>", lead: "It may have moved, or the address may be incorrect.", actions: `<a class="btn" href="${r("")}">Return home</a><a class="link" href="${r("lending/")}">View lending ${arrow}</a>` })}`,
};

export const pages = [home, lending, ...products.map(productPage), brokers, about, insights, ...articles.map(articlePage), contact, redemption, ...legal, sitemapPage, notFound];
