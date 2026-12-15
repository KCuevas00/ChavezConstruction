# Chavez Construction Inc — Website

Multi-page architectural website built for **Chavez Construction Inc** (`General Contractor · Commercial & Residential`, `(630) 946-9022`), modeled after the layout, pacing, and interactive motion patterns of `redstartconstruction.com` with colors derived from the Chavez Construction Inc logo.

## Where to Replace Placeholder Content & Images

1. **Business Details, Contact Info, Services, Portfolio, Team & FAQs:**
   - Open [`js/data.js`](js/data.js) and edit `CHAVEZ_DATA.business`, `services`, `serviceAreas`, `projects`, `team`, `testimonials`, and `faqs`.
   - To hook up live form submissions (e.g., Formspree, Web3Forms, or a custom endpoint), set `CHAVEZ_DATA.business.formEndpoint`.

2. **Images & Photography (`images/`):**
   - Replace placeholder files in [`images/`](images/) keeping the same filenames, or update paths inside `js/data.js` and HTML pages:
     - `hero-kitchen.jpg` — Homepage main hero & whole-home showcase
     - `service-design.jpg`, `service-build.jpg`, `service-live.jpg` — Homepage Services interactive tabs
     - `process-discovery.jpg`, `process-design.jpg` — Process steps & design consultation
     - `portfolio-commercial.jpg`, `portfolio-bathroom.jpg`, `portfolio-basement.jpg`, `portfolio-exterior.jpg` — Portfolio & case studies
     - `banner-porch.jpg` — Full-bleed mid-page CTA banner
     - `featured-development.jpg` — Custom & multi-unit developments hero/split
     - `testimonial-dining.jpg` — Client testimonial spotlight
     - `team-group.jpg` — Our Team page banner
     - `chavez-logo-banner.jpg` — Cropped copy of your original uploaded logo graphic

## Local Preview

Serve the folder locally using any static web server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.
