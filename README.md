# Phoenix Capital: lending website (dark-gold design)

Static, multi-page website for **phoenix-capital.uk**: short-term, business-purpose property lending.

```
dist/                ← built site (the GitHub `main` branch holds this)
src/config.mjs       ← site settings: contacts, form endpoints, navigation, photos
src/lending-data.mjs ← lending content: products & criteria, compliance wording, transactions, team, articles
src/pages.mjs        ← page layouts and copy · src/legal-content.json ← legal page wording
src/layout.mjs       ← header, footer (compliance text), cookie banner, SEO, schema, icons
build.mjs            ← `node build.mjs` (live) · `PREVIEW=1 node build.mjs` (preview)
tools/               ← render_assets.py (criteria sheet PDF + share image), fetch_photos.py, shoot.py
brand-source/        ← supplied logo SVG and redemption statement template (not published)
```

## Pages
Home · Lending overview · 6 product pages · Brokers (registration form, contacts, criteria sheet) · About · Insights (5 articles, category filter) · Submit an Enquiry · **Redemption Statements** (request form + safe-payment guidance) · Privacy, Cookie, Terms, Complaints, Important Information · Sitemap · 404.

## Compliance built in
- The business-purpose / not-FCA-regulated statement is in every footer and directly under each enquiry form.
- The risk warning is on product, lending and enquiry pages and in the footer.
- The enquiry form has a required business-purpose checkbox with the exact wording.
- The footer shows the legal line, the AML registration placeholder and the ICO placeholder. Nothing states or implies FCA authorisation.
- The redemption page never publishes bank details. It tells borrowers to confirm payment details by phone.

## Before launch (search for `[` brackets and `verified: false`)
1. **Lending company name.** The website says Phoenix Capital is a trading name of *Phoenix Accountancy Service Ltd* (company 08778431), but the redemption statement template names *Phoenix Capital (U.K.) Limited*. Make these consistent everywhere: `compliance.legalLine` in lending-data.mjs, loan documents, statements and the Land Registry charge.
2. **Contacts:** the phone 020 7993 2737 comes from the redemption template; confirm it and the email addresses.
3. **Lending figures and criteria** (all placeholders), procuration fee terms, team, story, funding approach, transactions and testimonials (genuine and consented only).
4. **Form endpoints:** `site.forms` (enquiry, broker, redemption).
5. **Legal pages:** the Privacy Policy has full standard wording with [bracketed] items. The other legal pages need solicitor wording.
6. **Photos:** free Unsplash photos, loaded from Unsplash. Self-host them with `python3 tools/fetch_photos.py`, then remove the Unsplash lines from the Cookie and Privacy policies.
7. Build without PREVIEW for launch.

## Broker portal (Odoo)
Set `odoo` in `src/config.mjs` to the Odoo.sh address (e.g. `https://portal.phoenix-capital.uk`) and rebuild.
- "Broker login" (header, mobile menu, Brokers page) then goes straight to `<odoo>/web/login?redirect=/my`.
- The broker registration form posts to `<odoo>/phoenix/broker-register` (receiving route provided by the
  Phoenix Odoo module, which must allow this website's origin). It sends `form_type=broker_registration`.
Until then, Broker login points to the "Broker portal" section on the Brokers page and the form stays in demo mode.
