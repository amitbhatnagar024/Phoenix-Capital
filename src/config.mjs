// ============================================================================
// Phoenix Accountancy — site content & settings
// Edit here, then run `node build.mjs` (or `PREVIEW=1 node build.mjs` for a preview copy).
// Anything with verified: false, or written in [square brackets], must be confirmed before launch.
// ============================================================================

export const site = {
  name: "Phoenix Accountancy",
  domain: "https://www.phoenix-accountancy.co.uk",
  legalEntity: "Phoenix Accountancy Service Ltd",
  companyNumber: "08778431",
  registeredOffice: { street: "21 Heath Drive", locality: "Romford", region: "Essex", postcode: "RM2 5QH", country: "GB" },
  city: "London, United Kingdom",
  // Contact details shown in the design reference — confirm before launch, then set verified: true.
  phone: { display: "+44 20 3695 0670", href: "+442036950670", verified: false },
  email: { display: "info@phoenix-accountancy.co.uk", verified: false },
  hours: "[Monday to Friday, 9.00am to 5.30pm]",
  // Logo supplied by the client (Phoenix-Capital.svg). The dark-background version changes only the
  // black tagline to ivory so it stays legible on the near-black site; the original is phoenix-logo.svg.
  logo: { src: "assets/img/brand/phoenix-logo-dark-bg.svg", width: 631, height: 218 },
  emblem: "assets/img/brand/phoenix-mark.svg", // ribbon "e" and dot from the logo, for small uses
  // Integrations — leave empty until approved destinations are supplied.
  portalUrl: "",            // e.g. "https://phoenixaccountancy.portal.example.com"
  bookingUrl: "",           // e.g. a Calendly / Microsoft Bookings page
  forms: { consultation: "#", referral: "#", team: "#" }, // form handler / CRM endpoints; "#" = demo
  professionalLine: "[Professional body membership, e.g. 'Member of [body]', to be confirmed]",
  amlLine: "[Supervised for anti-money laundering purposes by [supervisory body], to be confirmed]",
  piiLine: "[Professional indemnity insurance details available on request, to be confirmed]",
  icoLine: "ICO registration: [number]",
};

export const nav = [
  { label: "Accounting", href: "accounting/" },
  { label: "Tax Advisory", href: "tax-advisory/" },
  { label: "Business Support", href: "business-support/" },
  { label: "About", href: "about/" },
  { label: "Resources", href: "resources/" },
  { label: "Contact", href: "contact/" },
];

export const values = [
  { icon: "expertise", title: "Expertise", text: "Qualified advice drawn from years of work across many sectors." },
  { icon: "integrity", title: "Integrity", text: "Straightforward, transparent guidance you can rely on." },
  { icon: "proactive", title: "Proactive Advice", text: "We look ahead, so opportunities and deadlines never catch you out." },
  { icon: "partnership", title: "Partnership", text: "We work alongside you, not simply for you." },
];

// ---------------------------------------------------------------------------
// Photography — free to use under the Unsplash License (no Unsplash+ images).
// Self-host before launch with `python3 tools/fetch_photos.py`.
// ---------------------------------------------------------------------------
export const photos = {
  "st-pauls-night": { id: "photo-1622638631687-9032e3e3e7fd", alt: "St Paul's Cathedral illuminated against the night sky", page: "https://unsplash.com/photos/J9K2Kw7LpPM" },
  "st-pauls-dome": { id: "photo-1659468296252-24412d971122", alt: "The dome of St Paul's Cathedral lit at night", page: "https://unsplash.com/photos/kqtrA_4Xscc" },
  "city-dusk-dome": { id: "photo-1576241524648-6875c95e6fe8", alt: "The City of London at dusk with St Paul's Cathedral", page: "https://unsplash.com/photos/fWbLlMtMLZY" },
  "ledger-desk": { id: "photo-1791220154254-88b0dd9188fe", alt: "An open ledger on a dark wooden desk", page: "https://unsplash.com/photos/G3J3-k5gOeg" },
  "tax-forms": { id: "photo-1772588627354-ca3617853217", alt: "Tax forms with a calculator and pen", page: "https://unsplash.com/photos/S0II1AQa9GI" },
  "city-skyline-dusk": { id: "photo-1654292541857-9d5a6d8f3ef3", alt: "The City of London skyline at dusk", page: "https://unsplash.com/photos/7jya7iDFGtY" },
  "city-skyline-cloud": { id: "photo-1705265270259-9b947925d581", alt: "The City of London at night", page: "https://unsplash.com/photos/ZliDRHwPNWY" },
  "city-aerial-night": { id: "photo-1514832510016-108f38c20162", alt: "London from above at night", page: "https://unsplash.com/photos/4NIpiAP3-2Q" },
  "street-night": { id: "photo-1660233868899-f800885dca59", alt: "A London street at night", page: "https://unsplash.com/photos/m1LHQkjhlmk" },
  "paperwork": { id: "photo-1778873750399-338b94f7feda", alt: "A hand completing a document beside a keyboard", page: "https://unsplash.com/photos/Ea9u3lvwcCg" },
};

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------
export const services = [
  {
    key: "accounting", slug: "accounting", name: "Accounting", icon: "ledger", image: "ledger-desk",
    seoTitle: "Accountants in London | Annual Accounts & Bookkeeping | Phoenix Accountancy",
    seoDesc: "Accounting services for London businesses and individuals: annual accounts, bookkeeping, management accounts, payroll and VAT returns, handled by Phoenix Accountancy.",
    short: "Accurate accounts, bookkeeping and reporting that keep you compliant and in control.",
    lead: "Accurate, timely accounts and reporting, so you always know where your business stands.",
    who: ["Limited companies and their directors", "Sole traders and partnerships", "Start-ups preparing their first accounts", "Growing businesses that need clearer monthly figures", "Landlords and property investors"],
    help: [
      ["Annual accounts", "Statutory accounts prepared and filed with Companies House and HMRC on time."],
      ["Bookkeeping", "Your records kept accurate and up to date, using cloud software or your existing system."],
      ["Management accounts", "Monthly or quarterly reports that show performance, cash and trends."],
      ["Payroll", "Payroll run correctly each pay period, with RTI submissions and pension duties handled."],
      ["VAT returns", "Returns prepared and submitted digitally, with checks before every deadline."],
      ["Cloud accounting set-up", "Moving you onto cloud software and training your team to use it well."],
    ],
    faqs: [
      ["Can you take over from my current accountant?", "Yes. With your permission we contact your previous accountant for the information we need, and manage the handover so nothing is missed."],
      ["Which accounting software do you work with?", "We work with the main cloud packages and can recommend the right one for your business. [Confirm the software Phoenix supports.]"],
      ["How do I send you my records?", "Existing clients can upload documents securely through the client portal. Please avoid sending confidential documents by ordinary email."],
      ["Do you offer fixed fees?", "We agree fees in advance once we understand the work involved, so there are no surprises. [Confirm Phoenix's fee approach.]"],
    ],
    downloads: ["year-end-checklist", "new-client-documents"],
  },
  {
    key: "tax", slug: "tax-advisory", name: "Tax Advisory", icon: "tax", image: "tax-forms",
    seoTitle: "Tax Advisers in London | Personal & Business Tax | Phoenix Accountancy",
    seoDesc: "Practical tax advice and compliance from Phoenix Accountancy in London: corporation tax, Self Assessment, VAT, capital gains and tax planning for businesses and individuals.",
    short: "Clear, practical tax advice and returns for businesses, directors and individuals.",
    lead: "Practical tax advice that keeps you compliant and helps you plan with confidence.",
    who: ["Company directors and shareholders", "Self-employed people and partners", "Landlords and property investors", "Individuals with more complex tax affairs", "Businesses registered, or registering, for VAT"],
    help: [
      ["Corporation tax", "Company tax returns prepared accurately, with reliefs and allowances properly considered."],
      ["Self Assessment", "Personal tax returns completed and filed, with payments on account explained."],
      ["Tax planning", "Advice on structuring income, profits and investments efficiently and within the rules."],
      ["VAT advice", "Registration, schemes and the VAT treatment of specific transactions."],
      ["Capital gains tax", "Calculations and reporting when you sell property, shares or business assets."],
      ["HMRC enquiries", "Support and representation if HMRC asks questions about your returns."],
    ],
    faqs: [
      ["When should I talk to you about tax planning?", "As early as possible, ideally before a transaction or the end of your tax year, when there is still time to act."],
      ["Can you deal with HMRC for me?", "Yes. Once you authorise us as your agent, we can correspond with HMRC on your behalf."],
      ["What do I need to provide for my tax return?", "It depends on your circumstances. Our Self Assessment checklist in the Resources section is a good starting point."],
      ["Do you advise on Making Tax Digital?", "Yes. We can explain how Making Tax Digital applies to you and help you get the right software in place."],
    ],
    downloads: ["self-assessment-checklist", "new-client-documents"],
  },
  {
    key: "business", slug: "business-support", name: "Business Support", icon: "growth", image: "city-skyline-dusk",
    seoTitle: "Business Advisory & Support in London | Phoenix Accountancy",
    seoDesc: "Business support from Phoenix Accountancy: company formation, cash-flow forecasting, business plans, funding preparation and ongoing financial guidance for growing businesses.",
    short: "Guidance on starting, funding and growing your business, from people who know your numbers.",
    lead: "Practical support to start, organise and grow your business, built on a clear view of your numbers.",
    who: ["New businesses deciding how to set up", "Owners planning growth or investment", "Businesses preparing to raise finance", "Teams that need part-time finance leadership", "Owners planning a sale or succession"],
    help: [
      ["Company formation", "Advice on the right structure, then registration and the first steps after incorporation."],
      ["Cash-flow forecasting", "Forecasts that show what is coming in and going out, so you can plan ahead."],
      ["Business plans", "Clear, credible plans with financial projections for lenders, investors or your own use."],
      ["Funding preparation", "Getting your figures and documents ready before you approach lenders or investors."],
      ["Financial guidance", "Regular reviews of performance, pricing and costs, with clear actions."],
      ["Company secretarial", "Confirmation statements, registers and Companies House filings kept in order."],
    ],
    faqs: [
      ["Should I be a sole trader or a limited company?", "It depends on your income, plans and personal circumstances. We'll compare the options with you before you decide."],
      ["Can you help me prepare for a meeting with my bank?", "Yes. We can prepare forecasts and supporting figures, and go through them with you beforehand."],
      ["Do you work with businesses outside London?", "Yes. Much of our work can be done remotely, using secure document sharing and video calls. [Confirm.]"],
    ],
    downloads: ["starting-a-company-checklist", "cash-flow-template-guide"],
  },
];

// ---------------------------------------------------------------------------
// Team (Find the Right Team + About). Only publish approved names, photos and biographies.
// ---------------------------------------------------------------------------
export const team = [
  { name: "Manish Shah", role: "Director", services: ["accounting", "tax", "business", "unsure"], bio: "[Approved biography to be supplied.]", email: "[email to be confirmed]", phoneRef: true },
  { name: "[Name]", role: "[Accounts Manager]", services: ["accounting"], bio: "[Approved biography to be supplied.]", email: "[email to be confirmed]" },
  { name: "[Name]", role: "[Tax Manager]", services: ["tax"], bio: "[Approved biography to be supplied.]", email: "[email to be confirmed]" },
];

// ---------------------------------------------------------------------------
// Downloads (guides & checklists). Files live in src/static/assets/docs/.
// ---------------------------------------------------------------------------
export const downloads = [
  { key: "year-end-checklist", title: "Year-end accounts checklist", topic: "Accounting", desc: "What to gather before your company's year end.", file: "assets/docs/year-end-accounts-checklist.pdf",
    items: ["Bank statements for every business account, covering the full year", "Sales invoices and records of money owed to you at the year end", "Purchase invoices and bills you still owe at the year end", "Details of any assets bought or sold, with invoices", "Loan and finance agreements, with year-end balances", "Payroll summaries and pension contributions", "Stock and work-in-progress valuations, if relevant", "Details of any director's loan account transactions"] },
  { key: "self-assessment-checklist", title: "Self Assessment documents checklist", topic: "Tax", desc: "The information we usually need to complete your tax return.", file: "assets/docs/self-assessment-checklist.pdf",
    items: ["Your Unique Taxpayer Reference (UTR) and National Insurance number", "P60 or P45 from any employment, and P11D for benefits", "Self-employment income and expenses for the tax year", "Rental income and property expenses", "Bank and building society interest, and dividend vouchers", "Pension contributions and Gift Aid donations", "Details of any assets sold, with purchase and sale costs", "Any letters received from HMRC during the year"] },
  { key: "starting-a-company-checklist", title: "Starting a limited company", topic: "Business", desc: "Key steps and decisions when you incorporate.", file: "assets/docs/starting-a-limited-company.pdf",
    items: ["Choose a company name and check it is available", "Decide on directors, shareholders and share structure", "Agree a registered office address", "Register the company with Companies House", "Open a business bank account in the company's name", "Register for Corporation Tax, and for VAT and PAYE if needed", "Set up a bookkeeping system from day one", "Note your first filing and payment deadlines"] },
  { key: "cash-flow-template-guide", title: "Cash-flow forecasting: a short guide", topic: "Business", desc: "How to build and use a simple 12-month forecast.", file: "assets/docs/cash-flow-forecasting-guide.pdf",
    items: ["Start with your opening bank balance", "List expected receipts month by month, using realistic timing", "List all regular and one-off payments, including tax", "Calculate the monthly net movement and closing balance", "Highlight months where the balance falls below your comfort level", "Review and update the forecast against actual figures each month"] },
  { key: "new-client-documents", title: "New client: what we need from you", topic: "Getting started", desc: "Identity and business documents for onboarding.", file: "assets/docs/new-client-documents.pdf",
    items: ["Photo identification for each director or individual client", "Proof of address dated within the last three months", "Company registration number and registered office details", "Your previous accountant's contact details, if applicable", "Recent accounts and tax returns", "Access details for your accounting software, if you use one"] },
];

// ---------------------------------------------------------------------------
// Insights (original drafts — review before publishing) and case studies (placeholders).
// ---------------------------------------------------------------------------
export const topics = ["Accounting", "Tax", "Business"];
export const articles = [
  { slug: "preparing-for-your-year-end", title: "Preparing for your company year end", topic: "Accounting", date: "2026-11-18", read: 4, image: "ledger-desk",
    excerpt: "A little preparation before your year end makes the accounts quicker, cheaper and more useful. Here's where to start.",
    body: `<p>Your company's year end is more than a date on a calendar. It's the point at which your accounts are drawn up, and the decisions you make in the weeks before it can affect both your figures and your tax.</p><h2>Get your records in order</h2><p>Reconcile your bank accounts, chase outstanding invoices and make sure purchase invoices are recorded. The cleaner your records, the faster your accounts can be prepared.</p><h2>Review assets and stock</h2><p>Note any equipment bought or sold during the year, and agree how stock or work in progress will be valued. These figures feed directly into your profit.</p><h2>Talk to us before, not after</h2><p>Timing can matter. A conversation before the year end gives us the chance to consider reliefs, the timing of expenditure and how profits are drawn.</p><p>Our year-end checklist, in the Resources section, lists the documents we usually need.</p>` },
  { slug: "self-assessment-without-the-last-minute-rush", title: "Self Assessment without the last-minute rush", topic: "Tax", date: "2026-11-04", read: 3, image: "tax-forms",
    excerpt: "The Self Assessment deadline arrives every year. A simple routine means you're never filing in a hurry.",
    body: `<p>Many people leave their tax return until January. Starting earlier gives you time to find missing information, understand what you owe and plan for the payment.</p><h2>Gather information as you go</h2><p>Keep a folder, physical or digital, for P60s, interest statements, dividend vouchers and receipts. When the tax year ends, most of what you need is already in one place.</p><h2>Understand payments on account</h2><p>If your tax bill is above a certain level, HMRC may ask for advance payments towards next year's bill. Knowing this early helps you plan your cash.</p><h2>Let us check the detail</h2><p>We review your figures, claim the reliefs you're entitled to and file on your behalf, then explain what's due and when.</p>` },
  { slug: "why-cash-flow-matters-more-than-profit", title: "Why cash flow can matter more than profit", topic: "Business", date: "2026-10-21", read: 4, image: "city-skyline-dusk",
    excerpt: "Profitable businesses can still run short of cash. A forecast shows the gaps before they appear.",
    body: `<p>Profit tells you whether your business makes money over a period. Cash flow tells you whether you can pay your bills on a given day. The two are often very different.</p><h2>Where the gap comes from</h2><p>Customers pay late, stock is bought in advance, and tax and loan repayments fall due on fixed dates. Each can leave a profitable business short of cash for a while.</p><h2>A simple forecast helps</h2><p>A 12-month forecast of money in and out highlights difficult months early, while there's still time to act: by chasing debts, timing purchases or arranging finance.</p><p>Our short cash-flow guide in the Resources section explains how to build one.</p>` },
  { slug: "choosing-a-business-structure", title: "Sole trader or limited company?", topic: "Business", date: "2026-10-07", read: 5, image: "street-night",
    excerpt: "The right structure depends on your income, plans and appetite for administration. The main points to weigh up.",
    body: `<p>Choosing how to set up your business affects your tax, your paperwork and your personal liability. There is no single right answer, but there are clear questions to ask.</p><h2>Liability</h2><p>A limited company is a separate legal entity, which generally protects your personal assets. As a sole trader, you and the business are legally the same.</p><h2>Tax and administration</h2><p>Companies pay Corporation Tax and must file accounts and confirmation statements. Sole traders pay Income Tax through Self Assessment, with simpler reporting.</p><h2>Plans for the future</h2><p>If you expect to take on investors, grow quickly or sell the business, a company structure may be better suited.</p><p>We'll compare the options with figures based on your situation before you decide.</p>` },
];

export const caseStudies = [
  { slug: "case-study-1", title: "[Approved case study title]", sector: "[Sector]", service: "Accounting", image: "ledger-desk" },
  { slug: "case-study-2", title: "[Approved case study title]", sector: "[Sector]", service: "Tax Advisory", image: "tax-forms" },
  { slug: "case-study-3", title: "[Approved case study title]", sector: "[Sector]", service: "Business Support", image: "city-skyline-dusk" },
];

export const generalFaqs = [
  { group: "Working with us", items: [
    ["How do I become a client?", "Book a consultation and we'll talk through what you need. If we're a good fit, we'll confirm the scope and fees in an engagement letter before we start."],
    ["What will you need from me to get started?", "Identity documents, details of your business and your previous accountant's contact details. Our new client checklist sets this out."],
    ["Can we meet in person?", "Yes. We're happy to meet in person or by video call, whichever suits you. [Confirm meeting arrangements.]"],
  ]},
  { group: "Documents and security", items: [
    ["How do I share confidential documents?", "Please use the client portal. It's the secure way to send us statements, identity documents and records."],
    ["Do you keep my information confidential?", "Yes. We treat client information as strictly confidential and handle it in line with data protection law. See our Privacy Policy."],
  ]},
  { group: "Fees", items: [
    ["How are your fees set?", "We agree fees in advance once we understand the work involved. [Confirm Phoenix's fee approach.]"],
  ]},
];
