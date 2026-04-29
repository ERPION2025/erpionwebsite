# ERPion Technologies — Product Requirements Document

## Problem statement
Public-facing website for **ERPion Technologies Pvt Ltd** — ERP / AI / Custom software (cloud-hosted, unlimited user licenses) with native integrations to ZOHO, Unicommerce, Eshipz and 40+ third parties. Site must be visually distinctive, AI-augmented, and fully content-managed by the client through an admin panel — without redeploys.

## Core requirements
- Interactive home with category-morphing hero (8 ERP modules, including new After-Sales / CRM)
- Service pillars (7), Industries (4), Integrations (8), 5-step Methodology
- AI Software Consultant chatbot (NEXUS, Claude Sonnet 4.5) — recommends ERP / OMS / IMS / CRM / Integration / AI workflow based on actual need; does NOT push ERP when not needed
- Floating animated NEXUS button → dedicated `/nexus` page
- Lead capture + Admin dashboard
- **Full CMS**: every visible content section editable from `/admin` (no code changes needed)

## Brand & contact
- Name: **ERPion Technologies Pvt Ltd** (mark "ER")
- Phone: **+91 8855919424**
- Emails: info@erpion.in, sales@erpion.in
- Address: Ground, 2nd & 3rd Floor, Tejaswini Housing Society, Plot no 41 & 42, Tejaswini Ln 2, next to Medipoint Hospital, Opposite Bank of Baroda ATM, Shambhu Vihar Society, Aundh Gaon, Aundh, Pune, Maharashtra 411067

## Architecture
- **Backend**: FastAPI + Motor (MongoDB)
  - `/api/content` (GET all sections, public)
  - `/api/content/{section}` (GET / PUT / POST reset, admin-only)
  - `/api/leads` (POST public, GET admin-only — `X-Admin-Password: erpion_admin_2026`)
  - `/api/chat`, `/api/chat/{session_id}` (Claude Sonnet 4.5)
- **Frontend**: React 19 + react-router-dom v7 + framer-motion + shadcn/ui + tailwind
- **AI**: emergentintegrations LlmChat → anthropic claude-sonnet-4-5-20250929. NEXUS scope = ERP / OMS / IMS / CRM / Integrations / AI workflows.

## Editable CMS sections (from /admin)
brand, hero, services (7), modules (8 ERP), industries (4), integrations (8 — ZOHO/Unicommerce/Eshipz/Marketplaces/Couriers/Payments/Tax/Custom APIs), methodology (5 steps), testimonials, pricing_tiers (3), contact, stats. List editors support add/edit/reorder/delete + Reset Default.

## Routes
`/` · `/services` · `/industries` · `/modules` · `/modules/:id` · `/pricing` · `/case-studies` · `/contact` · `/demo` · `/nexus` · `/admin`

## What's implemented
**Iteration 1** — NexusERP MVP (initial Command Console site with 8 morphing modules, Claude chatbot, leads admin)
**Iteration 2** — Rebrand to ERPion + full CMS (10 sections, all editable)
**Iteration 3** — ERPNext→ERP / Frappe→Cloud everywhere; "//" kicker prefixes removed; new Pune address + +91 8855919424; Integrations section (ZOHO + Unicommerce + Eshipz + 5 more); AFS module replaced with **After Sales / CRM** (ASM-08); embedded chat moved to dedicated `/nexus` page; floating animated NEXUS button on every other page; NEXUS prompt expanded to ERP/OMS/IMS/CRM/Integrations/AI workflows.
**Iteration 4** — Fix-pass: ModulePage now waits for CMS load before redirect (fixes /modules/after-sales empty bug); 6 remaining ERPNext leftover strings cleaned; Admin Modules tab renamed; "// CONTACT.FORM" stripped; tests 100/100.

## Admin credentials
- URL: `/admin`
- Password: `erpion_admin_2026`
- Tabs: Leads · Brand · Hero · Services · ERP Modules · Industries · Integrations · Methodology · Testimonials · Pricing · Contact · Stats

## P0/P1/P2 backlog
- P1: Slack/email webhook on new lead capture
- P1: Image upload for testimonials & services (object storage)
- P1: Stream Claude tokens live in chatbot
- P1: Drag-to-reorder in admin lists (currently ↑/↓ buttons)
- P2: SEO meta editor in CMS, multi-language content, ROI calculator widget per industry, sticky promo banner CMS section

## Personas
- Operator (CFO/COO seeking ERP / OMS / IMS consolidation)
- Sector lead (Plant head, SCM dir, HR head)
- ERPion content owner (sales/marketing — uses CMS daily)
- Procurement IT buyer (running RFP)

## Next tasks
- Slack/email notification on lead capture
- Image upload via object storage for testimonials/services
