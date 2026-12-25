# NEXAARTH — Technology, Software & Digital Solutions

Official web platform for **NEXAARTH**, built with React, TypeScript, Tailwind CSS, Motion, and an Express backend for real contact enquiry validation, storage, and SEO endpoints.

## Project Structure

- `index.html` — Entry HTML with SEO metadata, OpenGraph/Twitter tags, JSON-LD `Organization` schema, and Google Fonts (`Manrope`, `DM Sans`, `Noto Sans Devanagari`).
- `server.ts` — Express server serving the Vite app in development, compiled static assets in production, `POST /api/enquiries`, `GET /api/health`, `GET /robots.txt`, and `GET /sitemap.xml`.
- `src/config/siteConfig.ts` — Brand identity, editable contact/social placeholders, asset paths, navigation, principles, values, and approach timelines.
- `src/config/servicesData.ts` — All 9 service categories with `published` toggles (7 active at launch, 2 ready to toggle on), full 7-part service guides, and Problems We Solve data.
- `src/config/productsData.ts` — Honest Products & Innovation roadmap tracks (`Coming Soon`, `In Development`, `Exploring`).
- `src/config/insightsData.ts` — Searchable foundational guides attributed to NEXAARTH Editorial.
- `src/components/` — `NexaarthLogo`, `Layout` (header, mobile drawer, footer), `RouterContext`, `ResilientImage`, and `ServiceIcon`.
- `src/pages/` — `HomePage`, `ServicesPage`, `ServiceDetailPage`, `ProductsPage`, `ApproachPage`, `AboutPage`, `InsightsPage`, `InsightDetailPage`, `ContactPage`, and `LegalPage`.

## Installation & Development

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000`.

## Build & Production Deployment

```bash
npm run lint
npm run build
NODE_ENV=production npm start
```

Submitted contact enquiries are validated server-side (including honeypot spam mitigation, rate limiting, and explicit consent checks) and stored in `data/enquiries.json` with unique tracking IDs (`NX-YYYYMMDD-XXXX`).

## Content Editing Guide

1. **Update Brand Contact Details & Social Links**: Edit `SITE_CONFIG.contact` and `SITE_CONFIG.socialLinks` in `src/config/siteConfig.ts`.
2. **Publish or Pause Services**: Toggle `published: true` or `published: false` and update `availabilityLabel` for any of the 9 categories in `src/config/servicesData.ts`.
3. **Add New Digital Products**: Append or update entries in `PRODUCT_INITIATIVES` inside `src/config/productsData.ts`.
4. **Publish New Insights**: Add article objects to `INSIGHTS_ARTICLES` inside `src/config/insightsData.ts` and add the matching slug to `SITEMAP_PATHS` in `server.ts`.

## Maintenance Checklist

- Back up `data/enquiries.json` regularly (or connect `appendEnquiry` in `server.ts` to your preferred CRM/webhook/database as enquiry volume grows).
- Run `npm run lint` and `npm run build` before deploying content or code updates.
- Review `Privacy Policy` and `Terms and Conditions` in `src/pages/LegalPage.tsx` with legal counsel prior to public commercial launch.
