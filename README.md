# Back 2 Well-Being: website template, "Serenity"

A calm, luxury-spa direction built on the clinic's existing identity: ivory and charcoal with the B2W gold, an elegant serif with Lato, a centred logo and generous white space.

Live preview: https://apb05.github.io/b2w-serenity/

This is a static design template (HTML, CSS and a small vanilla JavaScript file) for Back 2 Well-Being, 312 Northfield Avenue, Ealing, London W5 4UB.
It's one of several design directions. Content, prices and practitioners come from the clinic's current website and its JaneApp booking site (December 2026).

## Pages
Home, Treatments overview, Osteopathy, Physiotherapy, Massage Therapy (with lymphatic drainage, Reiki and scar therapy), Reflexology, Aesthetics, About and Team, Prices and Offers, Blog and Health Tips (three starter articles), Contact and Location, Privacy policy, Cookie policy, 404.

## Features
- Booking buttons deep-link to JaneApp: by treatment, by practitioner and by individual price-list item. Gift cards link to JaneApp gift cards.
- Click-to-call links and a sticky Call/Book bar on mobile.
- Cookie consent banner (accept or reject) suitable for UK GDPR and PECR. Analytics and Google Maps load only after consent.
- Booking and call click tracking events, sent once GA4 is configured (set `GA_ID` in `site.js`).
- Structured data: MedicalClinic, MedicalTherapy with prices, FAQPage, BreadcrumbList, BlogPosting. Also sitemap.xml and robots.txt.
- Self-hosted fonts, no frameworks, CSS inlined per page.

## Before launch (to be confirmed by the clinic)
- Opening hours, parking, step-free access and walking time from Northfields station (highlighted in yellow on the site).
- A Google reviews widget for the live reviews section.
- Professional photography: JaneApp only has 200×260 px practitioner photos, and there are no clinic photos.
- The vector logo file. The wordmark is currently set in type.
- Approval of the privacy and cookie policy text.
- Removing `noindex` (in `build.py`, `NOINDEX = False`) and updating the canonical URLs once the site moves to back2well-being.com.

The site is generated from `build.py`, `data.py` and `themes.py` in the template source folder; this repository contains the built output.
