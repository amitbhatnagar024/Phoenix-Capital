# Phoenix Accountancy: website

Static, multi-page website for **www.phoenix-accountancy.co.uk**. Plain HTML, CSS and a small script with no frameworks. It can be hosted on GitHub Pages, Netlify, Cloudflare Pages, Hostinger or any web server.

```
dist/            ← the built website (upload its contents to your host)
src/config.mjs   ← ALL editable content: contacts, integrations, services, team, guides, articles
src/pages.mjs    ← page layouts and copy
src/layout.mjs   ← header, footer, cookie banner, SEO tags, schema, icons
src/static/      ← CSS, JS, fonts, logo, icons, guide PDFs
build.mjs        ← `node build.mjs` (live)  ·  `PREVIEW=1 node build.mjs` (preview copy)
tools/           ← render_assets.py (guide PDFs + share image), fetch_photos.py (self-host photos), shoot.py
brand-source/    ← supplied logo SVG and design reference
```

The included `dist/` is a **preview build**. It shows a "Preview" bar, switches the forms off, labels unconfirmed details "to confirm", and blocks search engines. For launch, run `node build.mjs` without PREVIEW.

## Before launch
1. **Logo.** This uses the supplied `Phoenix-Capital.svg`. `phoenix-logo-dark-bg.svg` is the same artwork with only the black tagline turned ivory, so it can be read on the dark background. `phoenix-mark.svg` (the ribbon "e" and dot) is used for the favicon and small emblems.
2. **Contact details.** The phone and email were taken from the design image. Confirm them in `site.phone` / `site.email` and set `verified: true`. Also add the office address and opening hours.
3. **Integrations** (in `src/config.mjs`):
   - `portalUrl`: your approved client portal. "Access Your Documents" then opens it directly.
   - `bookingUrl`: your online booking calendar, if you use one. It then appears above the request form.
   - `forms.consultation` / `forms.referral`: a form handler or CRM endpoint that accepts a POST and returns 200, for example Formspree, Microsoft Forms via Power Automate, or your CRM's web-to-lead endpoint. A hidden `website` field is a spam trap, so discard any submission where it's filled.
4. **Approved content to supply:** team photos and biographies, the practice introduction, credentials (professional body, AML supervisor, PII, ICO number), case studies (approved and anonymised), and wording for the Privacy Policy, Cookie Policy, Website Terms and Complaints pages. Anything in [square brackets] is a placeholder.
5. **Review the drafts:** the four Insights articles, the service-page copy and FAQs, the five guide PDFs (re-run `python3 tools/render_assets.py` after editing `downloads` in config), and the VAT calculator, which uses the UK rates of 20%, 5% and 0%.
6. **Photos.** These are free Unsplash photos, loaded from Unsplash's servers. For launch, run `python3 tools/fetch_photos.py` on a machine with internet access to host them yourself, then remove the Unsplash line from the Cookie Policy.

## Not included yet (add when ready)
- Careers, Events or Press pages: add them once there's content to publish.
- Newsletter sign-up: needs an approved mailing platform and wording.
- Postcode lookup in Find the Right Team: needs defined service areas and contacts.

## Originality
MT Finance was used only as a reference for the general *types* of pages, such as service pages, referrals, booking, resources and a calculator. No text, layouts, graphics, icons, photos or feature names were taken from it. The visual design follows the client's own design reference, and all copy is original.
