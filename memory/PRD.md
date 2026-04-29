# ERPion Technologies — Product Requirements Document

## Problem statement
Public-facing website for **ERPion Technologies Pvt Ltd** (ERPNext / Frappe Cloud implementation partner offering custom modules, data migration, hosting, training, process re-engineering, bookkeeping, and AI-workflow integrations). The site must be visually distinctive, AI-augmented, and fully content-managed by the client through an admin panel — without redeploys.

## Core requirements
- Interactive home with category-morphing hero (8 ERPNext modules)
- Service pillars showcase (7 services), Industries showcase (4 verticals)
- 5-step Implementation methodology
- AI Business Consultant chatbot (Claude Sonnet 4.5)
- Lead capture + Admin dashboard
- **Full CMS**: every visible content section editable from `/admin` (no code changes needed)

## Architecture
- **Backend**: FastAPI + Motor (MongoDB)
  - `/api/content` (GET all sections, public)
  - `/api/content/{section}` (GET one, PUT save admin-only, POST reset admin-only)
  - `/api/leads` (POST public, GET admin-only)
  - `/api/chat` + `/api/chat/{session_id}`
  - `site_content` collection auto-seeds defaults from scraped ERPion site
- **Frontend**: React 19 + react-router-dom v7 + framer-motion + shadcn/ui + tailwind
  - `useContent()` hook with in-memory cache + optimistic updates
  - `CategoryContext` reads modules from CMS
- **AI**: emergentintegrations LlmChat → anthropic claude-sonnet-4-5-20250929
- **Auth**: Admin-only header `X-Admin-Password: erpion_admin_2026`

## Editable CMS sections (from /admin)
brand, hero, services (list), modules (list, 8 ERPNext), industries (list), methodology (5 steps), testimonials (list), pricing_tiers (3 tiers), contact, stats.
Each list editor supports add/edit/reorder/delete + Reset Default.

## What's implemented (Feb 2026)
**Iteration 1 (NexusERP MVP)**
- Dark Command Console aesthetic (Cabinet Grotesk + IBM Plex Sans/Mono)
- 8-vertical morphing hero with custom SVG animations per category
- AI Console Terminal (Claude Sonnet 4.5)
- Lead capture + admin password-gated leads table
- 8 routes

**Iteration 2 (ERPion rebrand + full CMS)**
- Rebrand everywhere (name, mark, contact, taglines)
- Backend `/api/content/*` endpoints with auto-seed from scraped ERPion site
- New sections: Services pillars (7), Industries (4), Methodology (5 steps), Stats (CMS), Pricing tiers (CMS)
- Tabbed admin CMS at `/admin` with editors for all 10 sections
- 2 new routes: `/services`, `/industries`
- Real contact info: info@erpion.in, sales@erpion.in, +91 9770417301, Mumbai
- Both prior bugs fixed (admin error visibility, SVG cx warning)
- Tests: backend 100%, frontend 100%

## P0/P1/P2 backlog
- P1: Stream Claude tokens live in chatbot
- P1: Email/Slack webhook on new lead capture
- P1: Image upload field for testimonials/services (object storage)
- P1: Drag-to-reorder lists in admin (currently ↑/↓ buttons)
- P2: SEO meta editor in CMS
- P2: Multi-language content (Hindi, French)
- P2: Self-serve playground with sample ERPNext data
- P2: ROI calculator widget per industry

## Personas
- Operator (CFO/COO seeking ERPNext consolidation)
- Sector lead (Plant head, SCM dir, HR head)
- ERPion content owner (sales/marketing — uses CMS daily)
- Procurement IT buyer (running RFP)

## Next tasks
- Wire smart enhancement: Slack/email notification on new lead capture
- Add image upload for testimonials & services via object storage
