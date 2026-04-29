# NexusERP — Product Requirements Document

## Problem statement
Build an interactive ERP marketing website with AI chatbot. The site must morph its visual identity (color, animations) based on the visitor's selected business category (Manufacturing, SCM, P2P, Accounts, HR, Logistics, Operations, AFS), producing a "50% conversion at first sight" effect that no competitor offers.

## Core requirements
- Interactive home with category-morphing hero (color, animation, metrics)
- AI Business Consultant chatbot (Claude Sonnet 4.5 via Emergent Universal Key)
- Module detail pages per category
- Pricing (3 tiers), Case studies, Contact, Demo request forms
- Lead capture stored in MongoDB + admin view (`/admin`)
- Distinctive "Command Console" dark aesthetic (Cabinet Grotesk + IBM Plex Sans/Mono)

## Architecture
- **Backend**: FastAPI + Motor (MongoDB), `/api/leads`, `/api/chat`, `/api/chat/{session_id}`
- **Frontend**: React 19 + react-router-dom v7 + framer-motion + shadcn/ui + tailwind
- **AI**: emergentintegrations LlmChat → anthropic claude-sonnet-4-5-20250929
- **Auth**: Admin-only header `X-Admin-Password`

## What's implemented (Feb 2026)
- Dynamic CategoryContext drives CSS variables and per-category SVG animations (gears, network, pipeline, ledger, people, routes, console, fabric)
- Morphing hero with AnimatePresence color/typography swap on category change
- AI Console Terminal (Raycast-style) with suggestions + Claude streaming reply
- Lead form (contact + demo) → MongoDB; admin password-gated leads dashboard
- 8 routes: /, /modules, /modules/:id, /pricing, /case-studies, /contact, /demo, /admin
- Stats band, Modules grid, Testimonials, CTA strip, footer

## P0/P1/P2 backlog
- P1: Per-category sound design / haptic ripple
- P1: Live "agent typing" tokens streaming for chatbot
- P1: ROI calculator widget
- P2: Multilingual (Hindi, German, French)
- P2: Self-serve playground with sample data
- P2: Webhook → Slack/email when new lead arrives

## Personas
- Operator (mid-market COO/CFO seeking ERP consolidation)
- Sector lead (Plant head / SCM director / HR head evaluating modules)
- Procurement IT buyer (running RFP)

## Next tasks
- Run testing agent (backend + frontend)
- Wire smart enhancement: notify admin email/Slack on new lead capture
