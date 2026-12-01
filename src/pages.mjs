// Page definitions for Phoenix Accountancy.
import { site, values, services, team, downloads, articles, topics, caseStudies, generalFaqs } from "./config.mjs";
import { esc, img, imgAbs, icon, arrow, pageHero, heroLine, ctaBand, crumbsSchema, PREVIEW, phoneLink, emailLink, portalHref, portalAttrs, emblemImg, tbc } from "./layout.mjs";

const fmtDate = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const dl = (key) => downloads.find((d) => d.key === key);

/* ------------------------------------------------------------- components */
const serviceCards = (r, list = services) => `<div class="grid-3">${list.map((s, i) => `
  <article class="card" data-reveal style="--d:${i * 0.08}s">
    <div class="card__media">${img(r, s.image, { alt: "", sizes: "(min-width: 960px) 380px, 100vw" })}</div>
    <div class="card__body">
      ${icon(s.icon, "card__icon")}
      <h3>${s.name}</h3>
      <p>${esc(s.short)}</p>
      <a class="link stretched" href="${r(s.slug + "/")}">Explore ${s.name.toLowerCase()} ${arrow}</a>
    </div>
  </article>`).join("")}</div>`;

const downloadRow = (r, d) => `
  <div class="download" data-reveal>
    ${icon("doc", "doc")}
    <div><h3>${esc(d.title)}</h3><p>${esc(d.desc)} PDF${PREVIEW ? ` <span class="tbc">draft</span>` : ""}</p></div>
    <a class="btn btn--outline btn--sm" href="${r(d.file)}" download>Download</a>
  </div>`;

const faqList = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="faq__body"><p>${esc(a)}</p></div></details>`).join("")}</div>`;
const faqSchema = (items) => ({ "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });

const articleCard = (r, a, i = 0) => `
  <article class="card" data-category="${esc(a.topic)}" data-reveal style="--d:${(i % 3) * 0.08}s">
    <div class="card__media">${img(r, a.image, { alt: "", sizes: "(min-width: 960px) 380px, 100vw" })}</div>
    <div class="card__body">
      <p class="card__meta mb-0"><span>${esc(a.topic)}</span><span><time datetime="${a.date}">${fmtDate(a.date)}</time></span></p>
      <h3>${esc(a.title)}</h3>
      <p>${esc(a.excerpt)}</p>
      <a class="link stretched" href="${r(`resources/insights/${a.slug}/`)}">Read article ${arrow}</a>
    </div>
  </article>`;

/* ------------------------------------------------------------------ forms */
const field = ({ id, label, type = "text", required = false, full = false, hint = "", options, attrs = "", autocomplete, msg, optional = false, select = "" }) => {
  const req = required ? " required" : "";
  const desc = [hint ? `${id}-hint` : "", `${id}-error`].filter(Boolean).join(" ");
  const dm = msg ? ` data-required="${esc(msg)}"` : "";
  const ac = autocomplete ? ` autocomplete="${autocomplete}"` : "";
  let c;
  if (type === "select") c = `<select id="${id}" name="${id}"${req}${dm} aria-describedby="${desc}" ${select}><option value="">Please choose</option>${options.map((o) => typeof o === "string" ? `<option>${esc(o)}</option>` : `<option data-key="${o.key}">${esc(o.label)}</option>`).join("")}</select>`;
  else if (type === "textarea") c = `<textarea id="${id}" name="${id}"${req}${dm} aria-describedby="${desc}" ${attrs}></textarea>`;
  else c = `<input id="${id}" name="${id}" type="${type}"${req}${dm}${ac} aria-describedby="${desc}" ${attrs}>`;
  return `<div class="field${full ? " field--full" : ""}"><label for="${id}">${esc(label)}${required ? '<span class="req" aria-hidden="true">*</span>' : ""}${optional ? '<span class="opt">(optional)</span>' : ""}</label>${c}${hint ? `<span class="field__hint" id="${id}-hint">${esc(hint)}</span>` : ""}<span class="field__error" id="${id}-error" aria-live="polite"></span></div>`;
};
const consentBox = (id, text, msg) => `<div class="field field--full"><label class="consent" for="${id}"><input type="checkbox" id="${id}" name="${id}" value="yes" required data-required="${esc(msg)}" aria-describedby="${id}-error"><span>${esc(text)}<span class="req" aria-hidden="true">*</span></span></label><span class="field__error" id="${id}-error" aria-live="polite"></span></div>`;
const formTop = PREVIEW ? `<p class="preview-notice"><strong>Preview:</strong> this form is switched off while the website is being finalised. Nothing you enter will be sent.</p>` : "";
const errors = `<div class="form-errors" role="alert" tabindex="-1" hidden><strong>Please check the following:</strong><ul></ul></div>`;
const honeypot = `<div class="hp" aria-hidden="true"><label for="website">Leave this empty</label><input id="website" name="website" type="text" tabindex="-1" autocomplete="off"></div>`;
const serviceOptions = [...services.map((s) => ({ key: s.key, label: s.name })), { key: "unsure", label: "Not sure yet" }];
const privacyNote = (r) => `<p class="form__privacy">We'll use your details only to respond to your request. See our <a href="${r("privacy-policy/")}">Privacy Policy</a>. Please don't include confidential financial details here; existing clients should use the client portal.</p>`;

/* =================================================================== HOME */
const home = {
  path: "", title: "Phoenix Accountancy | Accountants & Tax Advisers in London",
  description: "Phoenix Accountancy provides expert accounting, practical tax advice and business support for companies and individuals in London. Book a consultation.",
  body: (r) => `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__media">${img(r, "st-pauls-night", { eager: true, sizes: "(min-width: 860px) 58vw, 100vw" })}</div>
  ${heroLine}
  <div class="container">
    <div class="hero__text">
      <h1 id="hero-title" data-reveal><span>Your Success.</span><span class="gold">Our Commitment.</span></h1>
      <p class="lead" data-reveal style="--d:.1s">We provide expert accounting and practical tax advice, so you can focus on growing your business.</p>
      <div class="btn-row" data-reveal style="--d:.18s">
        <a class="btn" href="${r("book-a-consultation/")}">Book a Consultation</a>
        <a class="hero__portal u-link" href="${portalHref(r)}"${portalAttrs()}>${icon("lock", "icon-inline")} Access Your Documents</a>
      </div>
    </div>
  </div>
</section>

<section class="section--tight" aria-label="Our values">
  <div class="container">
    <div class="values">${values.map((v, i) => `<div class="value" data-reveal style="--d:${i * 0.07}s">${icon(v.icon)}<h3>${v.title}</h3><p>${v.text}</p></div>`).join("")}</div>
  </div>
</section>

<section class="section alt" aria-labelledby="services-title">
  <div class="container">
    <div class="head head--row"><div><p class="eyebrow">How we help</p><h2 id="services-title">Advice and support, tailored to you.</h2></div><a class="link" href="${r("find-the-right-team/")}">Find the right team ${arrow}</a></div>
    ${serviceCards(r)}
  </div>
</section>

<section class="section" aria-labelledby="approach-title">
  <div class="container grid-2 grid-2--center">
    <div>
      <p class="eyebrow">A personal practice</p>
      <h2 id="approach-title">Discreet, established and always within reach.</h2>
      <p class="lead mt-m">You'll work with people who know your affairs, answer your questions directly and keep you ahead of every deadline.</p>
      <ul class="check-list mt-m">
        <li>A named contact who understands your business</li>
        <li>Clear fees agreed before work begins</li>
        <li>Secure document sharing through our client portal</li>
        <li>Advice in plain English, without jargon</li>
      </ul>
      <div class="btn-row mt-l"><a class="btn btn--outline" href="${r("about/")}">About Phoenix</a></div>
    </div>
    <figure data-reveal style="margin:0;border:1px solid var(--bronze)">${img(r, "city-dusk-dome", { sizes: "(min-width: 960px) 560px, 100vw" })}</figure>
  </div>
</section>

<section class="section alt" aria-labelledby="tools-title">
  <div class="container">
    <div class="head"><p class="eyebrow">Resources</p><h2 id="tools-title">Guides, tools and answers.</h2></div>
    <div class="grid-3">
      ${[
        ["book", "Guides and checklists", "Free downloads to help you prepare for year end, tax returns and starting a company.", "resources/guides/", "Browse guides"],
        ["calc", "VAT calculator", "Add or remove VAT from any amount in seconds.", "tools/vat-calculator/", "Open calculator"],
        ["refer", "Refer a client", "For solicitors, advisers and other professionals introducing clients to Phoenix.", "refer-a-client/", "How referrals work"],
      ].map(([ic, t, d, h, l], i) => `<article class="card" data-reveal style="--d:${i * 0.08}s"><div class="card__body">${icon(ic, "card__icon")}<h3>${t}</h3><p>${d}</p><a class="link stretched" href="${r(h)}">${l} ${arrow}</a></div></article>`).join("")}
    </div>
  </div>
</section>
${ctaBand(r)}`,
};

/* ========================================================= SERVICE PAGES */
const servicePage = (s) => ({
  path: `${s.slug}/`, title: s.seoTitle, description: s.seoDesc, active: `${s.slug}/`, ogImage: imgAbs(s.image),
  schema: [crumbsSchema([[s.name, `${s.slug}/`]]), faqSchema(s.faqs), { "@type": "Service", name: s.name, provider: { "@id": `${site.domain}/#organization` }, areaServed: "London", url: `${site.domain}/${s.slug}/` }],
  body: (r) => `
${pageHero(r, { crumbs: [[s.name, `${s.slug}/`]], eyebrow: "Our services", title: s.name, lead: esc(s.lead), image: s.image,
  actions: `<a class="btn" href="${r(`book-a-consultation/?service=${s.key}`)}">Book a Consultation</a><a class="link" href="#how-it-works">How it works ${arrow}</a>` })}
<section class="section" aria-labelledby="who-title">
  <div class="container grid-2">
    <div><p class="eyebrow">Who it's for</p><h2 id="who-title">Is this right for you?</h2><p class="lead mt-m">${esc(s.short)}</p></div>
    <ul class="check-list" data-reveal>${s.who.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>
  </div>
</section>
<section class="section alt" aria-labelledby="help-title">
  <div class="container">
    <div class="head"><p class="eyebrow">What we can help with</p><h2 id="help-title">Support across ${s.name.toLowerCase()}.</h2></div>
    <div class="help-grid">${s.help.map(([t, d]) => `<div class="help-item" data-reveal><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
  </div>
</section>
<section class="section" id="how-it-works" aria-labelledby="how-title">
  <div class="container">
    <div class="head"><p class="eyebrow">How it works</p><h2 id="how-title">A clear process from the first conversation.</h2></div>
    <ol class="steps">
      <li class="step" data-reveal><h3>Consultation</h3><p>We talk through your situation, priorities and deadlines.</p></li>
      <li class="step" data-reveal style="--d:.08s"><h3>Proposal</h3><p>You receive a clear scope of work and agreed fees in writing.</p></li>
      <li class="step" data-reveal style="--d:.16s"><h3>Onboarding</h3><p>We complete identity checks and collect records securely through the client portal.</p></li>
      <li class="step" data-reveal style="--d:.24s"><h3>Ongoing support</h3><p>We deliver the work, meet every deadline and stay in touch throughout the year.</p></li>
    </ol>
  </div>
</section>
<section class="section alt" aria-labelledby="start-title">
  <div class="container grid-2">
    <div>
      <p class="eyebrow">Getting started</p><h2 id="start-title">Ready when you are.</h2>
      <p class="lead mt-m">Book a consultation to discuss what you need. Existing clients can send documents securely through the client portal.</p>
      <div class="btn-row mt-l"><a class="btn" href="${r(`book-a-consultation/?service=${s.key}`)}">Book a Consultation</a><a class="link" href="${portalHref(r)}"${portalAttrs()}>Access Your Documents ${arrow}</a></div>
    </div>
    <div><h3 class="mb-0" style="margin-bottom:18px">Useful downloads</h3><div class="downloads">${s.downloads.map((k) => downloadRow(r, dl(k))).join("")}</div></div>
  </div>
</section>
<section class="section" aria-labelledby="faq-title">
  <div class="container grid-2">
    <div><p class="eyebrow">Questions</p><h2 id="faq-title">Frequently asked.</h2><p class="mt-m"><a class="link" href="${r("resources/faqs/")}">All FAQs ${arrow}</a></p></div>
    <div data-reveal>${faqList(s.faqs)}</div>
  </div>
</section>
<section class="section alt" aria-labelledby="other-title">
  <div class="container"><div class="head"><p class="eyebrow">Other services</p><h2 id="other-title">More ways we can help.</h2></div>${serviceCards(r, services.filter((x) => x.key !== s.key))}</div>
</section>
${ctaBand(r, { title: `Talk to us about ${s.name.toLowerCase()}.` })}`,
});

/* ================================================================== ABOUT */
const about = {
  path: "about/", title: "About Phoenix Accountancy | Accountants in London", active: "about/",
  description: "About Phoenix Accountancy: a personal, London-based accountancy practice offering expert accounting, tax advice and business support.",
  schema: [crumbsSchema([["About", "about/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["About", "about/"]], eyebrow: "About us", title: "A practice built on <span class=\"gold\">trust.</span>", lead: "Phoenix Accountancy is a London-based practice providing accounting, tax and business advice to companies and individuals who value a personal service.", image: "city-dusk-dome" })}
<section class="section" aria-labelledby="practice-title">
  <div class="container grid-2">
    <div><p class="eyebrow">The practice</p><h2 id="practice-title">Personal, proactive and precise.</h2></div>
    <div class="prose">
      <p>We work closely with a deliberately focused number of clients, so each one receives considered advice and genuine attention. [Approved introduction to the practice: when it was founded, who it serves and what makes it different.]</p>
      <p>Whether you run a growing company or need help with your personal tax, you'll deal with people who know your affairs and respond quickly.</p>
    </div>
  </div>
</section>
<section class="section--tight"><div class="container"><div class="values">${values.map((v) => `<div class="value">${icon(v.icon)}<h3>${v.title}</h3><p>${v.text}</p></div>`).join("")}</div></div></section>
<section class="section alt" aria-labelledby="team-title">
  <div class="container">
    <div class="head head--row"><div><p class="eyebrow">Our team</p><h2 id="team-title">The people you'll work with.</h2></div>${PREVIEW ? `<span class="tag">Approved photos and biographies to follow</span>` : ""}</div>
    <div class="grid-3">${team.map((m) => `<article class="person" data-reveal><div class="person__photo">${emblemImg(r, "emblem")}</div><h3>${esc(m.name)}</h3><p class="person__role mb-0">${esc(m.role)}</p><p class="small">${esc(m.bio)}</p></article>`).join("")}</div>
  </div>
</section>
<section class="section" aria-labelledby="cred-title">
  <div class="container grid-2">
    <div><p class="eyebrow">Credentials</p><h2 id="cred-title">Qualified and accountable.</h2></div>
    <ul class="check-list"><li>${esc(site.professionalLine)}</li><li>${esc(site.amlLine)}</li><li>${esc(site.piiLine)}</li><li>${esc(site.icoLine)}</li></ul>
  </div>
</section>
${ctaBand(r)}`,
};

/* ============================================================== RESOURCES */
const resources = {
  path: "resources/", title: "Resources | Guides, FAQs & Insights | Phoenix Accountancy", active: "resources/",
  description: "Accounting and tax resources from Phoenix Accountancy: downloadable guides and checklists, FAQs, insights and client case studies.",
  schema: [crumbsSchema([["Resources", "resources/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Resources", "resources/"]], eyebrow: "Resources", title: "Guides, answers and <span class=\"gold\">insight.</span>", lead: "Practical material to help you stay organised, prepare for deadlines and understand your options.", image: "city-aerial-night" })}
<section class="section">
  <div class="container grid-2" style="grid-template-columns:1fr 1fr">
    ${[
      ["book", "Guides & checklists", "Free downloads for year end, tax returns, starting a company and more.", "resources/guides/"],
      ["question", "FAQs", "Answers to the questions clients ask us most often.", "resources/faqs/"],
      ["doc", "Insights", "Articles on accounting, tax and running a business, browsable by topic.", "resources/insights/"],
      ["case", "Case studies", "Anonymised examples of how we've helped clients.", "resources/case-studies/"],
      ["calc", "VAT calculator", "Add or remove VAT from any amount.", "tools/vat-calculator/"],
      ["team", "Find the right team", "Tell us what you need and we'll point you to the right person.", "find-the-right-team/"],
    ].map(([ic, t, d, h], i) => `<article class="card" data-reveal style="--d:${(i % 2) * 0.08}s"><div class="card__body">${icon(ic, "card__icon")}<h3>${t}</h3><p>${d}</p><a class="link stretched" href="${r(h)}">Open ${arrow}</a></div></article>`).join("")}
  </div>
</section>
${ctaBand(r)}`,
};

const allFaqItems = [...generalFaqs.flatMap((g) => g.items), ...services.flatMap((s) => s.faqs)];
const faqsPage = {
  path: "resources/faqs/", title: "Frequently Asked Questions | Phoenix Accountancy", active: "resources/",
  description: "Answers to common questions about working with Phoenix Accountancy, sharing documents securely, fees, accounting and tax.",
  schema: [crumbsSchema([["Resources", "resources/"], ["FAQs", "resources/faqs/"]]), faqSchema(allFaqItems)],
  body: (r) => `
${pageHero(r, { crumbs: [["Resources", "resources/"], ["FAQs", "resources/faqs/"]], eyebrow: "FAQs", title: "Frequently asked questions", lead: "If you can't find what you need, book a consultation or contact us." })}
<section class="section"><div class="container narrow">
  ${generalFaqs.map((g) => `<div class="faq-group"><h2>${esc(g.group)}</h2>${faqList(g.items)}</div>`).join("")}
  ${services.map((s) => `<div class="faq-group"><h2>${esc(s.name)}</h2>${faqList(s.faqs)}</div>`).join("")}
</div></section>
${ctaBand(r)}`,
};

const guidesPage = {
  path: "resources/guides/", title: "Guides & Checklists | Free Downloads | Phoenix Accountancy", active: "resources/",
  description: "Free accounting and tax guides from Phoenix Accountancy: year-end checklist, Self Assessment checklist, starting a limited company and cash-flow forecasting.",
  schema: [crumbsSchema([["Resources", "resources/"], ["Guides", "resources/guides/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Resources", "resources/"], ["Guides", "resources/guides/"]], eyebrow: "Downloads", title: "Guides and checklists", lead: "Short, practical documents to help you prepare. Free to download as PDFs." })}
<section class="section"><div class="container narrow">
  <div class="filters" data-filters role="group" aria-label="Filter by topic"><button class="filter" type="button" data-filter="all" aria-pressed="true">All</button>${[...new Set(downloads.map((d) => d.topic))].map((t) => `<button class="filter" type="button" data-filter="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join("")}</div>
  <p class="sr-only" aria-live="polite" data-filter-status></p>
  <div class="downloads">${downloads.map((d) => downloadRow(r, d).replace('<div class="download"', `<div class="download" data-category="${esc(d.topic)}"`)).join("")}</div>
  <p class="note mt-l">These guides are general information only and don't replace tailored advice.${PREVIEW ? " <strong>Preview:</strong> drafts awaiting Phoenix's approval." : ""}</p>
</div></section>
${ctaBand(r)}`,
};

const insightsPage = {
  path: "resources/insights/", title: "Insights | Accounting & Tax Articles | Phoenix Accountancy", active: "resources/",
  description: "Articles from Phoenix Accountancy on accounting, tax and running a business. Browse by topic.",
  schema: [crumbsSchema([["Resources", "resources/"], ["Insights", "resources/insights/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Resources", "resources/"], ["Insights", "resources/insights/"]], eyebrow: "Insights", title: "Insights", lead: "Practical articles on accounting, tax and running a business." })}
<section class="section"><div class="container">
  <div class="filters" data-filters role="group" aria-label="Filter articles by topic"><button class="filter" type="button" data-filter="all" aria-pressed="true">All topics</button>${topics.map((t) => `<button class="filter" type="button" data-filter="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join("")}</div>
  <p class="sr-only" aria-live="polite" data-filter-status></p>
  <div class="grid-3">${articles.map((a, i) => articleCard(r, a, i)).join("")}</div>
  <p class="muted" data-empty hidden>No articles on this topic yet.</p>
</div></section>
${ctaBand(r)}`,
};

const articlePage = (a) => ({
  path: `resources/insights/${a.slug}/`, title: `${a.title} | Phoenix Accountancy`, description: a.excerpt, active: "resources/", ogImage: imgAbs(a.image),
  schema: [crumbsSchema([["Resources", "resources/"], ["Insights", "resources/insights/"], [a.title, `resources/insights/${a.slug}/`]]), { "@type": "Article", headline: a.title, datePublished: a.date, description: a.excerpt, image: imgAbs(a.image), author: { "@id": `${site.domain}/#organization` }, publisher: { "@id": `${site.domain}/#organization` } }],
  body: (r) => `
${pageHero(r, { crumbs: [["Insights", "resources/insights/"], [a.title, `resources/insights/${a.slug}/`]], eyebrow: `${a.topic} · ${fmtDate(a.date)} · ${a.read} min read`, title: esc(a.title), lead: esc(a.excerpt), image: a.image })}
<article class="section"><div class="container narrow"><div class="prose">${a.body}</div>
<p class="note mt-l">This article is general information, not advice for your specific circumstances. Please speak to us before acting on it.</p></div></article>
<section class="section alt"><div class="container"><div class="head head--row"><div><p class="eyebrow">More insights</p><h2>Keep reading.</h2></div><a class="link" href="${r("resources/insights/")}">All insights ${arrow}</a></div>
<div class="grid-3">${articles.filter((x) => x.slug !== a.slug).slice(0, 3).map((x, i) => articleCard(r, x, i)).join("")}</div></div></section>
${ctaBand(r)}`,
});

const casesPage = {
  path: "resources/case-studies/", title: "Case Studies | Phoenix Accountancy", active: "resources/",
  description: "Anonymised examples of how Phoenix Accountancy has helped clients with accounting, tax and business support.",
  schema: [crumbsSchema([["Resources", "resources/"], ["Case studies", "resources/case-studies/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Resources", "resources/"], ["Case studies", "resources/case-studies/"]], eyebrow: "Case studies", title: "How we've helped", lead: "Anonymised examples of our work, published with our clients' permission." })}
<section class="section"><div class="container">
  ${PREVIEW ? `<p class="note mb-0" style="margin-bottom:40px"><strong>Preview:</strong> these are placeholders. Only approved, anonymised case studies will be published.</p>` : ""}
  <div class="grid-3">${caseStudies.map((c, i) => `<article class="card" data-reveal style="--d:${i * 0.08}s"><div class="card__media">${img(r, c.image, { alt: "" })}</div><div class="card__body"><p class="card__meta mb-0"><span>${esc(c.service)}</span><span>${esc(c.sector)}</span></p><h3>${esc(c.title)}</h3><p>[Short summary of the client's challenge and the outcome.]</p><a class="link stretched" href="${r(`resources/case-studies/${c.slug}/`)}">Read case study ${arrow}</a></div></article>`).join("")}</div>
</div></section>
${ctaBand(r)}`,
};
const casePage = (c) => ({
  path: `resources/case-studies/${c.slug}/`, title: `Case Study: ${c.service} | Phoenix Accountancy`, description: `An anonymised ${c.service.toLowerCase()} case study from Phoenix Accountancy.`, active: "resources/", noindex: true,
  body: (r) => `
${pageHero(r, { crumbs: [["Case studies", "resources/case-studies/"], [c.title, `resources/case-studies/${c.slug}/`]], eyebrow: `${c.service} · ${c.sector}`, title: esc(c.title), lead: "[One-sentence summary of the outcome.]", image: c.image })}
<section class="section"><div class="container narrow prose">
  ${PREVIEW ? `<p class="note"><strong>Preview:</strong> placeholder structure. Replace with an approved, anonymised case study.</p>` : ""}
  <h2>The client</h2><p>[Type of client and sector, without identifying details.]</p>
  <h2>The challenge</h2><p>[What the client needed help with.]</p>
  <h2>What we did</h2><p>[The work Phoenix carried out.]</p>
  <h2>The outcome</h2><p>[The result for the client.]</p>
</div></section>
${ctaBand(r)}`,
});

/* ================================================== BOOK A CONSULTATION */
const booking = {
  path: "book-a-consultation/", title: "Book a Consultation | Phoenix Accountancy",
  description: "Book a consultation with Phoenix Accountancy. Tell us what you need and choose a convenient time for us to call you back.",
  schema: [crumbsSchema([["Book a consultation", "book-a-consultation/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Book a consultation", "book-a-consultation/"]], eyebrow: "Book a consultation", title: "Let's arrange a <span class=\"gold\">conversation.</span>", lead: "Tell us a little about what you need and when suits you. We'll call you back to arrange your consultation." })}
<section class="section"><div class="container grid-2" style="grid-template-columns:1.4fr 1fr">
  <div>
    ${site.bookingUrl ? `<div class="panel" style="margin-bottom:32px"><h2 style="font-size:1.8rem">Choose a time online</h2><p class="mt-s">Pick a slot that suits you in our booking calendar.</p><a class="btn mt-m" href="${site.bookingUrl}" rel="noopener" target="_blank">Open booking calendar</a></div><h2 style="font-size:1.8rem;margin-bottom:20px">Or request a call back</h2>` : ""}
    <form class="form" action="${site.forms.consultation}" method="post" novalidate data-validate data-success="booking-success">
      ${formTop}${errors}
      ${field({ id: "name", label: "Full name", required: true, autocomplete: "name", msg: "Please enter your name." })}
      ${field({ id: "email", label: "Email address", type: "email", required: true, autocomplete: "email", msg: "Please enter your email address." })}
      ${field({ id: "phone", label: "Phone number", type: "tel", optional: true, autocomplete: "tel", hint: "So we can call you back" })}
      ${field({ id: "service", label: "Service needed", type: "select", required: true, options: serviceOptions, select: "data-service-select", msg: "Please choose a service." })}
      ${field({ id: "callback", label: "Preferred callback time", type: "select", required: true, full: true, options: ["Morning (9am to 12pm)", "Early afternoon (12pm to 3pm)", "Late afternoon (3pm to 5.30pm)", "Any time"], msg: "Please choose a callback time." })}
      ${field({ id: "message", label: "Short message", type: "textarea", full: true, optional: true, attrs: 'maxlength="1000"', hint: "A sentence or two about what you'd like to discuss." })}
      ${honeypot}
      <div class="form__actions">${privacyNote(r)}<button class="btn" type="submit">Request consultation</button></div>
    </form>
    <div class="form-success" id="booking-success" hidden><h2>Thank you.</h2><p>We've received your request and will call you back at your preferred time. A confirmation has been noted for our team.</p><p class="mt-m"><a class="link" href="${r("")}">Return to the home page ${arrow}</a></p></div>
  </div>
  <aside aria-label="Other ways to reach us">
    <div class="contact-block"><h3>Speak to us</h3><p class="contact-line">${icon("phone")}<span>${phoneLink()}</span></p><p class="contact-line">${icon("mail")}<span>${emailLink()}</span></p><p class="small mb-0">${esc(site.hours)}</p></div>
    <div class="contact-block"><h3>Existing client?</h3><p class="small">Share documents securely through the client portal rather than by email.</p><a class="link" href="${portalHref(r)}"${portalAttrs()}>Access Your Documents ${arrow}</a></div>
    <div class="contact-block"><h3>Not sure who to speak to?</h3><a class="link" href="${r("find-the-right-team/")}">Find the right team ${arrow}</a></div>
  </aside>
</div></section>`,
};

/* ========================================================= REFER A CLIENT */
const referral = {
  path: "refer-a-client/", title: "Refer a Client | For Solicitors & Advisers | Phoenix Accountancy",
  description: "Solicitors, financial advisers and other professionals can refer clients to Phoenix Accountancy. Find out how referrals work and send us an introduction.",
  schema: [crumbsSchema([["Refer a client", "refer-a-client/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Refer a client", "refer-a-client/"]], eyebrow: "Professional partners", title: "Refer a client to <span class=\"gold\">Phoenix.</span>", lead: "We welcome introductions from solicitors, financial advisers, mortgage brokers and other professionals whose clients need accounting or tax support.", image: "street-night" })}
<section class="section"><div class="container">
  <div class="head"><p class="eyebrow">How referrals work</p><h2>Simple, professional and confidential.</h2></div>
  <ol class="steps">
    <li class="step"><h3>Introduce</h3><p>Send us a short introduction using the form below, with your client's agreement.</p></li>
    <li class="step"><h3>We make contact</h3><p>We contact your client promptly to understand what they need.</p></li>
    <li class="step"><h3>Keep you informed</h3><p>With your client's permission, we confirm when we've been engaged.</p></li>
    <li class="step"><h3>Work together</h3><p>Where it helps the client, we coordinate with you on shared matters.</p></li>
  </ol>
  ${PREVIEW ? `<p class="note mt-l"><strong>Preview:</strong> referral terms and the designated Phoenix contact are to be confirmed.</p>` : ""}
</div></section>
<section class="section alt" id="refer-form"><div class="container narrow">
  <div class="head"><p class="eyebrow">Referral form</p><h2>Send an introduction.</h2><p class="mt-s">Please share only the minimum information needed. Don't include financial details or identity documents.</p></div>
  <form class="form" action="${site.forms.referral}" method="post" novalidate data-validate data-success="referral-success">
    ${formTop}${errors}
    ${field({ id: "ref_name", label: "Your name", required: true, autocomplete: "name", msg: "Please enter your name." })}
    ${field({ id: "ref_firm", label: "Your firm", required: true, autocomplete: "organization", msg: "Please enter your firm's name." })}
    ${field({ id: "ref_email", label: "Your email", type: "email", required: true, autocomplete: "email", msg: "Please enter your email address." })}
    ${field({ id: "ref_phone", label: "Your phone", type: "tel", optional: true, autocomplete: "tel" })}
    ${field({ id: "client_name", label: "Client's name", required: true, msg: "Please enter the client's name." })}
    ${field({ id: "ref_service", label: "Service needed", type: "select", required: true, options: serviceOptions, msg: "Please choose a service." })}
    ${field({ id: "ref_message", label: "Brief summary", type: "textarea", full: true, required: true, attrs: 'maxlength="1000"', msg: "Please add a brief summary.", hint: "What does your client need help with?" })}
    ${consentBox("ref_consent", "I confirm my client has agreed to be contacted by Phoenix Accountancy.", "Please confirm your client has agreed to be contacted.")}
    ${honeypot}
    <div class="form__actions">${privacyNote(r)}<button class="btn" type="submit">Send referral</button></div>
  </form>
  <div class="form-success" id="referral-success" hidden><h2>Thank you for the introduction.</h2><p>We've received your referral and will be in touch with your client shortly.</p></div>
</div></section>`,
};

/* ===================================================== FIND THE RIGHT TEAM */
const finderOptions = [...services.map((s) => ({ key: s.key, label: s.name, icon: s.icon, desc: s.short })), { key: "unsure", label: "I'm not sure yet", icon: "unsure", desc: "We'll help you work out what you need." }];
const finder = {
  path: "find-the-right-team/", title: "Find the Right Team | Phoenix Accountancy",
  description: "Tell us what you need help with and we'll show you the right Phoenix Accountancy contact and the quickest way to get started.",
  schema: [crumbsSchema([["Find the right team", "find-the-right-team/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Find the right team", "find-the-right-team/"]], eyebrow: "Find the right team", title: "Who should you <span class=\"gold\">speak to?</span>", lead: "Choose what you need help with and we'll show you the right contact." })}
<section class="section"><div class="container finder" data-finder>
  <fieldset style="border:0;padding:0;margin:0"><legend class="eyebrow">I need help with</legend>
    <div class="finder__options">${finderOptions.map((o) => `<label class="finder__option"><input type="radio" name="need" value="${o.key}"><span>${icon(o.icon)}${esc(o.label)}</span></label>`).join("")}</div>
  </fieldset>
  <div aria-live="polite">
    <div class="finder__result" data-result-empty><p class="eyebrow">Your contact</p><h2 style="font-size:2rem">Choose an option to see who can help.</h2><p class="mt-s">Or <a class="link" href="${r("contact/")}">contact us directly ${arrow}</a></p></div>
    ${finderOptions.map((o) => { const people = team.filter((m) => m.services.includes(o.key)); return `<div class="finder__result" data-result="${o.key}" hidden>
      <p class="eyebrow">${esc(o.label)}</p><h2 style="font-size:2rem">${esc(o.desc)}</h2>
      ${people.map((m) => `<div class="contact-block mt-m"><h3>${esc(m.name)}</h3><p class="person__role">${esc(m.role)}</p><p class="contact-line">${icon("phone")}<span>${phoneLink()}</span></p><p class="contact-line">${icon("mail")}<span>${m.email.startsWith("[") ? emailLink() : esc(m.email)}</span></p></div>`).join("")}
      <div class="btn-row mt-m"><a class="btn" href="${r(`book-a-consultation/?service=${o.key}`)}">Book a Consultation</a>${o.key !== "unsure" ? `<a class="link" href="${r(services.find((s) => s.key === o.key).slug + "/")}">About this service ${arrow}</a>` : ""}</div>
    </div>`; }).join("")}
  </div>
</div></section>`,
};

/* ========================================================== CLIENT PORTAL */
const portal = {
  path: "client-portal/", title: "Client Portal | Access Your Documents | Phoenix Accountancy",
  description: "Existing Phoenix Accountancy clients can sign in to the secure client portal to share and access documents.",
  schema: [crumbsSchema([["Client portal", "client-portal/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Client portal", "client-portal/"]], eyebrow: "Existing clients", title: "Access your <span class=\"gold\">documents.</span>", lead: "Sign in to our secure client portal to upload records, download your accounts and exchange confidential documents with us.",
  actions: site.portalUrl ? `<a class="btn" href="${site.portalUrl}" rel="noopener" target="_blank">${icon("lock", "icon-inline")} Sign in to the client portal</a>` : `<span class="btn" aria-disabled="true">${icon("lock", "icon-inline")} Sign in to the client portal</span>${PREVIEW ? `<span class="tbc">portal link to confirm</span>` : ""}` })}
<section class="section"><div class="container grid-2">
  <div><p class="eyebrow">Why use the portal</p><h2>The secure way to share confidential documents.</h2></div>
  <ul class="check-list">
    <li>Send identity documents, bank statements and records securely</li>
    <li>Download your finalised accounts and tax returns</li>
    <li>Keep everything in one place, available whenever you need it</li>
    <li>Please don't send confidential documents by ordinary email</li>
  </ul>
</div></section>
<section class="section alt"><div class="container grid-2">
  <div class="contact-block"><h3>Need access or a reset?</h3><p class="small">If you haven't received your portal invitation, or can't sign in, contact us and we'll help.</p><p class="contact-line">${icon("phone")}<span>${phoneLink()}</span></p><p class="contact-line">${icon("mail")}<span>${emailLink()}</span></p></div>
  <div class="contact-block"><h3>Not a client yet?</h3><p class="small">Book a consultation to discuss how we can help. We'll set up your portal access when you join.</p><a class="link" href="${r("book-a-consultation/")}">Book a Consultation ${arrow}</a></div>
</div></section>`,
};

/* ========================================================= VAT CALCULATOR */
const vat = {
  path: "tools/vat-calculator/", title: "VAT Calculator | Add or Remove VAT | Phoenix Accountancy",
  description: "Free VAT calculator from Phoenix Accountancy. Add VAT to a net amount or remove VAT from a gross amount at the UK standard, reduced or zero rate.",
  schema: [crumbsSchema([["VAT calculator", "tools/vat-calculator/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Resources", "resources/"], ["VAT calculator", "tools/vat-calculator/"]], eyebrow: "Tools", title: "VAT calculator", lead: "Add VAT to a net amount, or remove it from a gross amount, at the UK standard, reduced or zero rate." })}
<section class="section"><div class="container">
  ${PREVIEW ? `<p class="note" style="margin-bottom:32px"><strong>Preview:</strong> this calculator and its rates are awaiting Phoenix's approval.</p>` : ""}
  <div class="calc" data-vat-calc>
    <div class="calc__inputs">
      <div class="field"><span class="label" style="font-size:.8rem;font-weight:600;color:var(--ivory)">Calculation</span>
        <div class="segmented" role="radiogroup" aria-label="Calculation type"><label><input type="radio" name="vat-mode" value="add" checked><span>Add VAT</span></label><label><input type="radio" name="vat-mode" value="remove"><span>Remove VAT</span></label></div></div>
      <div class="field"><label for="vat-amount" id="amount-label">Amount excluding VAT</label><input id="vat-amount" type="text" inputmode="decimal" value="1000" aria-describedby="vat-hint"><span class="field__hint" id="vat-hint">Enter an amount in pounds.</span></div>
      <div class="field"><label for="vat-rate">VAT rate</label><select id="vat-rate"><option value="20" selected>Standard rate (20%)</option><option value="5">Reduced rate (5%)</option><option value="0">Zero rate (0%)</option></select></div>
    </div>
    <div class="calc__results" aria-live="polite">
      <div class="calc__row"><span>Net amount</span><output id="out-net">£0.00</output></div>
      <div class="calc__row"><span>VAT</span><output id="out-vat">£0.00</output></div>
      <div class="calc__row calc__row--total"><span>Gross amount</span><output id="out-gross">£0.00</output></div>
      <p class="small mb-0">Results are rounded to the nearest penny and are for guidance only. VAT treatment depends on the goods or services supplied. Please ask us if you're unsure which rate applies.</p>
    </div>
  </div>
</div></section>
${ctaBand(r, { title: "Need help with VAT?", lead: "From registration to returns and specific transactions, we can help you get VAT right." })}`,
};

/* ================================================================ CONTACT */
const contact = {
  path: "contact/", title: "Contact Phoenix Accountancy | Accountants in London", active: "contact/",
  description: "Contact Phoenix Accountancy in London. Call, email, book a consultation or refer a client.",
  schema: [crumbsSchema([["Contact", "contact/"]])],
  body: (r) => `
${pageHero(r, { crumbs: [["Contact", "contact/"]], eyebrow: "Contact", title: "Get in <span class=\"gold\">touch.</span>", lead: "Speak to us, book a consultation or send a referral. Existing clients can share documents through the client portal.", image: "st-pauls-dome" })}
<section class="section"><div class="container grid-3">
  <div class="contact-block"><h3>Call or email</h3><p class="contact-line">${icon("phone")}<span>${phoneLink()}</span></p><p class="contact-line">${icon("mail")}<span>${emailLink()}</span></p><p class="contact-line">${icon("globe")}<span>www.phoenix-accountancy.co.uk</span></p><p class="small mb-0">${esc(site.hours)}</p></div>
  <div class="contact-block"><h3>Office</h3><p class="contact-line">${icon("pin")}<span>${esc(site.city)}<br>[Office address to be confirmed]</span></p><p class="small mb-0">Registered office: ${site.registeredOffice.street}, ${site.registeredOffice.locality}, ${site.registeredOffice.region}, ${site.registeredOffice.postcode}</p></div>
  <div class="contact-block"><h3>Quick links</h3><p><a class="link" href="${r("book-a-consultation/")}">Book a consultation ${arrow}</a></p><p><a class="link" href="${r("refer-a-client/")}">Refer a client ${arrow}</a></p><p><a class="link" href="${r("find-the-right-team/")}">Find the right team ${arrow}</a></p><p class="mb-0"><a class="link" href="${portalHref(r)}"${portalAttrs()}>Access Your Documents ${arrow}</a></p></div>
</div></section>
${ctaBand(r)}`,
};

/* ================================================================== LEGAL */
const legalNote = PREVIEW ? `<p class="note"><strong>Preview:</strong> structure only. Phoenix's approved wording will replace this text.</p>` : "";
const legal = (slug, title, description, sections) => ({
  path: `${slug}/`, title: `${title} | Phoenix Accountancy`, description, schema: [crumbsSchema([[title, `${slug}/`]])],
  body: (r) => `
${pageHero(r, { crumbs: [[title, `${slug}/`]], eyebrow: "Legal", title, lead: "Last updated: [date]" })}
<section class="section"><div class="container narrow prose">${legalNote}${sections.map(([h, p]) => `<h2>${esc(h)}</h2><p>${p}</p>`).join("")}</div></section>`,
});
const legalPages = [
  legal("privacy-policy", "Privacy Policy", "How Phoenix Accountancy collects, uses and protects personal data.", [
    ["Who we are", `${site.legalEntity}, trading as Phoenix Accountancy, is the controller of your personal data. ${esc(site.icoLine)}.`],
    ["What we collect", "[Approved wording: identity, contact, financial and tax information; information from HMRC and Companies House; website data.]"],
    ["How we use it and our lawful bases", "[Approved wording: providing services, anti-money laundering checks, legal obligations, legitimate interests.]"],
    ["Who we share it with", "[Approved wording: HMRC, Companies House, software and portal providers, professional bodies, regulators.]"],
    ["How long we keep it", "[Approved wording, including anti-money laundering record-keeping periods.]"],
    ["Your rights", "[Approved wording: access, rectification, erasure, restriction, objection, portability.]"],
    ["Complaints", "You can complain to us first, and you also have the right to complain to the Information Commissioner's Office (ico.org.uk)."],
  ]),
  legal("cookie-policy", "Cookie Policy", "Cookies used on the Phoenix Accountancy website.", [
    ["Cookies we use", "pc_consent: strictly necessary, records your cookie choices, expires after 6 months. [Any analytics cookies, set only with consent.]"],
    ["Photographs", "Some photographs load from Unsplash, an image library, which receives your IP address when they load. [Remove once images are hosted on our own server.]"],
    ["Managing cookies", "Use the Cookie settings link in the footer to change your choices at any time."],
  ]),
  legal("website-terms", "Website Terms", "Terms of use for the Phoenix Accountancy website.", [
    ["About these terms", "[Approved wording.]"], ["Information on this website", "Content is general information and not advice for your specific circumstances. [Approved wording.]"],
    ["Intellectual property", "[Approved wording.]"], ["Liability", "[Approved wording.]"], ["Governing law", "[Laws of England and Wales.]"],
  ]),
  legal("complaints", "Complaints", "How to raise a complaint with Phoenix Accountancy.", [
    ["Our commitment", "We aim to provide an excellent service. If something has gone wrong, please tell us so we can put it right."],
    ["How to complain", "[Approved wording: named contact, email, phone and postal address.]"],
    ["What happens next", "[Approved wording: acknowledgement and response timescales.]"],
    ["If you remain dissatisfied", "[Approved wording: escalation to the relevant professional body.]"],
  ]),
];

/* =============================================================== SITEMAP */
const sitemapList = () => [
  ["Home", ""], ...services.map((s) => [s.name, `${s.slug}/`]), ["About", "about/"], ["Resources", "resources/"], ["FAQs", "resources/faqs/"], ["Guides and checklists", "resources/guides/"], ["Insights", "resources/insights/"],
  ...articles.map((a) => [`Insight: ${a.title}`, `resources/insights/${a.slug}/`]), ["Case studies", "resources/case-studies/"], ["Book a consultation", "book-a-consultation/"], ["Refer a client", "refer-a-client/"],
  ["Find the right team", "find-the-right-team/"], ["Client portal", "client-portal/"], ["VAT calculator", "tools/vat-calculator/"], ["Contact", "contact/"], ["Privacy Policy", "privacy-policy/"], ["Cookie Policy", "cookie-policy/"], ["Website Terms", "website-terms/"], ["Complaints", "complaints/"],
];
const sitemapPage = {
  path: "sitemap/", title: "Sitemap | Phoenix Accountancy", description: "All pages on the Phoenix Accountancy website.",
  body: (r) => `${pageHero(r, { crumbs: [["Sitemap", "sitemap/"]], eyebrow: "Sitemap", title: "Sitemap" })}
<section class="section"><div class="container narrow"><ul class="check-list check-list--2">${sitemapList().map(([n, h]) => `<li><a class="u-link" href="${r(h)}">${esc(n)}</a></li>`).join("")}</ul></div></section>`,
};

const notFound = {
  path: "404.html", file: "404.html", noindex: true, title: "Page not found | Phoenix Accountancy", description: "This page could not be found.",
  body: (r) => `${pageHero(r, { eyebrow: "404", title: "This page could not be <span class=\"gold\">found.</span>", lead: "It may have moved, or the address may be incorrect.", actions: `<a class="btn" href="${r("")}">Return home</a><a class="link" href="${r("sitemap/")}">View sitemap ${arrow}</a>` })}`,
};

export const pages = [home, ...services.map(servicePage), about, resources, faqsPage, guidesPage, insightsPage, ...articles.map(articlePage), casesPage, ...caseStudies.map(casePage), booking, referral, finder, portal, vat, contact, ...legalPages, sitemapPage, notFound];
