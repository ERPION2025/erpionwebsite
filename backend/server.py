from fastapi import FastAPI, APIRouter, HTTPException, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Any, Dict
import uuid
from datetime import datetime, timezone

from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY', '')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'erpion_admin_2026')

app = FastAPI(title="ERPion Technologies API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------

class Lead(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    category: Optional[str] = None
    country: Optional[str] = None
    message: Optional[str] = None
    source: str = "contact"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    category: Optional[str] = None
    country: Optional[str] = None
    message: Optional[str] = None
    source: str = "contact"


class ChatRequest(BaseModel):
    session_id: str
    message: str
    category: Optional[str] = None


class ChatResponse(BaseModel):
    session_id: str
    reply: str


class ChatMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    role: str
    content: str
    category: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContentSection(BaseModel):
    section: str
    data: Any


# ---------- Default Content ----------

DEFAULT_CONTENT: Dict[str, Any] = {
    "brand": {
        "name": "ERPion Technologies",
        "legal_name": "ERPion Technologies Pvt Ltd",
        "short": "ERPion",
        "mark": "ER",
        "tagline_short": "ERP, AI & Custom Apps — One Platform.",
    },
    "hero": {
        "kicker": "ERP • CLOUD • AI WORKFLOWS",
        "title_line_1": "One Platform.",
        "title_line_2": "Every Process.",
        "tagline": "Your Growth, Powered by ERPion.",
        "subtitle": "Automate operations, cut costs, and scale faster with ERP, AI agents, and custom business apps — all in one place.",
        "cta_primary": "Get Started Today",
        "cta_secondary": "Schedule Demo",
        "badges": [
            "Industry-Specific Solutions",
            "Seamless Data Migration",
            "Proven Cost & Time Savings",
            "24/7 Support",
        ],
    },
    "services": [
        {
            "id": "erp-modules",
            "code": "SVC-01",
            "title": "Custom-Built ERP Modules",
            "summary": "Custom ERP modules tailored to your industry — e-commerce syncs, manufacturing, construction, logistics — for streamlined workflows, scalability and cost savings.",
            "bullets": [
                "Industry-Specific ERP Solutions",
                "Extend existing functionality",
                "Custom Workflows & Approvals",
                "Marketplace & API Integrations",
            ],
            "accent": "#f59e0b",
        },
        {
            "id": "data-migration",
            "code": "SVC-02",
            "title": "Seamless Data Migration",
            "summary": "Move financials, operations and customer data from legacy systems into ERP — with full accuracy, compliance and zero business disruption.",
            "bullets": [
                "Secure Financial & Operational records",
                "Zero downtime migrations",
                "Compliance & audit-ready",
                "Tested go-live processes",
            ],
            "accent": "#34d399",
        },
        {
            "id": "training-support",
            "code": "SVC-03",
            "title": "Endless Training & 24/7 Support",
            "summary": "Empower your team with hands-on ERP training and round-the-clock expert support across Accounting, Operations and IT.",
            "bullets": [
                "Hands-on ERP training",
                "Documentation, playbooks & process guides",
                "24/7 expert support",
                "Dedicated channels per function",
            ],
            "accent": "#22d3ee",
        },
        {
            "id": "hosting-maintenance",
            "code": "SVC-04",
            "title": "Hosting, Monitoring & Maintenance",
            "summary": "Reliable, scalable cloud hosting for ERP with real-time monitoring, automated backups and continuous updates.",
            "bullets": [
                "High Availability (HA) setup",
                "Performance optimization",
                "Containerized deployments",
                "Cost-optimized cloud",
            ],
            "accent": "#3b82f6",
        },
        {
            "id": "process-reengineering",
            "code": "SVC-05",
            "title": "Business Process Re-engineering",
            "summary": "Simplify operational complexity with dedicated consultants who map, standardize and re-design your workflows for ERP-readiness.",
            "bullets": [
                "Process Mapping & Standardization",
                "Bottleneck Identification",
                "Scalable Workflow Design",
                "ERP Readiness Assessment",
            ],
            "accent": "#ef4444",
        },
        {
            "id": "bookkeeping",
            "code": "SVC-06",
            "title": "Bookkeeping & Accounting",
            "summary": "Clarity, compliance and confidence in your numbers — so you can focus on growing the business, not chasing entries.",
            "bullets": [
                "Real-time visibility of cash flow",
                "Compliance handled end-to-end",
                "More time to focus on growth",
                "Cost-effective vs. full-time hire",
            ],
            "accent": "#ec4899",
        },
        {
            "id": "ai-workflows",
            "code": "SVC-07",
            "title": "AI Workflows & Custom Integrations",
            "summary": "Embed AI agents (Claude, GPT, Gemini) directly into your ERP, OMS or IMS workflows — auto-classifying invoices, drafting RFQs, predicting demand and more.",
            "bullets": [
                "AI-powered approvals & RPA",
                "Marketplace & courier integrations",
                "Custom REST/GraphQL APIs",
                "End-to-end workflow automation",
            ],
            "accent": "#a78bfa",
        },
    ],
    "modules": [
        {"id": "manufacturing", "code": "MFG-01", "name": "Manufacturing", "accent": "#c47e51",
         "tagline": "Forge throughput. Eliminate downtime.",
         "description": "ERP Manufacturing — production planning, BOM, MRP, shop floor control, OEE telemetry and predictive maintenance.",
         "metrics": [{"label": "OEE LIFT", "value": "+27%"}, {"label": "DOWNTIME", "value": "-41%"}, {"label": "WIP TURNS", "value": "3.8x"}],
         "features": ["Production Planning", "MRP / BOM", "Shop Floor Control", "Quality & SPC", "Preventive Maintenance"],
         "visual": "manufacturing"},
        {"id": "scm", "code": "SCM-02", "name": "Supply Chain", "accent": "#6b8e6b",
         "tagline": "Sense demand. Move inventory like a fluid.",
         "description": "Demand sensing, multi-echelon optimization and supplier collaboration — built on ERP Stock & Buying.",
         "metrics": [{"label": "STOCKOUTS", "value": "-62%"}, {"label": "FORECAST", "value": "94.1%"}, {"label": "LEAD TIME", "value": "-19d"}],
         "features": ["Demand Planning", "Supplier Collab", "Inventory Optimization", "Warehouse Mgmt", "Distribution"],
         "visual": "scm"},
        {"id": "p2p", "code": "P2P-03", "name": "Procure-to-Pay", "accent": "#d0826b",
         "tagline": "Source faster. Pay smarter.",
         "description": "Automate sourcing, PO, GRN and three-way match. Vendor portal + AP automation kills invoice exceptions.",
         "metrics": [{"label": "PO CYCLE", "value": "-58%"}, {"label": "INVOICE AUTO", "value": "92%"}, {"label": "EARLY-PAY", "value": "1.2% ↑"}],
         "features": ["Sourcing & RFQ", "Purchase Orders", "GRN", "3-Way Match", "Vendor Portal"],
         "visual": "p2p"},
        {"id": "accounts", "code": "FIN-04", "name": "Accounts & Finance", "accent": "#5d8a8f",
         "tagline": "Close in days, not weeks.",
         "description": "ERP multi-entity GL, AP/AR, taxation and live cashflow dashboards. Audit-ready every minute.",
         "metrics": [{"label": "MONTH-CLOSE", "value": "3.2d"}, {"label": "TAX RECON", "value": "100%"}, {"label": "DSO", "value": "-22d"}],
         "features": ["General Ledger", "AP / AR", "GST / Tax", "Multi-entity Consolidation", "Cashflow"],
         "visual": "accounts"},
        {"id": "hr", "code": "HCM-05", "name": "Human Resources", "accent": "#b87a8a",
         "tagline": "Hire, grow, retain — at scale.",
         "description": "ERP HR & Payroll — recruitment, onboarding, payroll, attendance and continuous performance for distributed workforces.",
         "metrics": [{"label": "TIME-TO-HIRE", "value": "-44%"}, {"label": "ATTRITION", "value": "-18%"}, {"label": "PAYROLL ERR", "value": "0.04%"}],
         "features": ["Recruitment", "Onboarding", "Payroll", "Performance", "Learning"],
         "visual": "hr"},
        {"id": "logistics", "code": "LOG-06", "name": "Logistics", "accent": "#7a93b3",
         "tagline": "Every mile, every minute, accounted for.",
         "description": "Fleet, dispatch, route optimization and last-mile tracking — connected to courier APIs (Shiprocket, Delhivery, Bluedart).",
         "metrics": [{"label": "ON-TIME", "value": "98.4%"}, {"label": "FUEL", "value": "-13%"}, {"label": "MILES/JOB", "value": "-21%"}],
         "features": ["Fleet Mgmt", "Route Optimization", "Dispatch", "Last-Mile", "Live Tracking"],
         "visual": "logistics"},
        {"id": "operations", "code": "OPS-07", "name": "Operations", "accent": "#b56b6b",
         "tagline": "One command center. Every KPI.",
         "description": "Operational control tower with exception alerts, SLA monitoring and project orchestration across business units.",
         "metrics": [{"label": "SLA HIT", "value": "99.1%"}, {"label": "INCIDENTS", "value": "-37%"}, {"label": "MTTR", "value": "11m"}],
         "features": ["KPI Dashboards", "SLA Monitoring", "Project Mgmt", "Process Automation", "Alerts"],
         "visual": "operations"},
        {"id": "after-sales", "code": "ASM-08", "name": "After Sales / CRM", "accent": "#9e85a8",
         "tagline": "Every ticket. Every return. Every renewal.",
         "description": "Complete after-sales CRM — customer queries, order processing, returns/RMA, inventory adjustments, ticketing and renewals. One queue. One source of truth.",
         "metrics": [{"label": "TICKETS RESOLVED", "value": "98%"}, {"label": "FIRST-CONTACT", "value": "84%"}, {"label": "NPS", "value": "+62"}],
         "features": ["Customer Query Handling", "Order Processing", "Returns / RMA", "Inventory Adjustments", "Ticket Management", "Renewals"],
         "visual": "after-sales"},
    ],
    "industries": [
        {
            "id": "logistics",
            "title": "Logistics & Supply Chain",
            "summary": "Efficiency is everything. Stop juggling courier dashboards, high return rates and manual route planning. ERPion unifies it all.",
            "outcomes": ["Multi-courier orchestration", "Return-rate analytics", "Route & cost optimization"],
            "accent": "#3b82f6",
        },
        {
            "id": "construction",
            "title": "Construction & Real Estate",
            "summary": "Manage multiple projects, contractors, vendors, budgets, timelines and compliance from a single ERP spine — no more spreadsheet chaos.",
            "outcomes": ["Project & cost control", "Vendor & subcontractor mgmt", "RERA / compliance ready"],
            "accent": "#f59e0b",
        },
        {
            "id": "ecommerce",
            "title": "E-commerce & Retail",
            "summary": "One dashboard for marketplaces, payment gateways, shipping partners and customer support — faster decisions, fewer errors, lower cost.",
            "outcomes": ["Marketplace sync (Amazon, Flipkart, Shopify)", "Inventory across channels", "Returns & RTO control"],
            "accent": "#34d399",
        },
        {
            "id": "manufacturing-iot-ai",
            "title": "Manufacturing — IoT + AI",
            "summary": "Connect production planning, inventory, quality and supply chain — augmented with IoT telemetry and AI for predictive scheduling.",
            "outcomes": ["IoT machine telemetry", "AI demand forecasting", "Predictive maintenance"],
            "accent": "#ef4444",
        },
    ],
    "integrations": {
        "title": "Integrated with the tools you already run.",
        "subtitle": "We've built native connectors and live integrations with ZOHO, Unicommerce, Eshipz and 40+ third-party platforms — so your data, orders and tickets stay in sync without manual exports.",
        "items": [
            {"id": "zoho", "name": "ZOHO", "category": "CRM / Books / Inventory", "summary": "Full ZOHO environment integration — CRM, Books, Inventory and Desk.", "accent": "#ef4444"},
            {"id": "unicommerce", "name": "Unicommerce", "category": "Order & Inventory", "summary": "Multi-marketplace order orchestration & inventory sync.", "accent": "#34d399"},
            {"id": "eshipz", "name": "Eshipz", "category": "Shipping Aggregator", "summary": "Multi-courier shipping engine with rate calc + tracking.", "accent": "#3b82f6"},
            {"id": "marketplaces", "name": "Marketplaces", "category": "Amazon / Flipkart / Shopify", "summary": "Two-way listing, inventory & order sync across channels.", "accent": "#f59e0b"},
            {"id": "couriers", "name": "Couriers", "category": "Shiprocket / Delhivery / Bluedart", "summary": "Last-mile courier APIs with live tracking & RTO control.", "accent": "#22d3ee"},
            {"id": "payments", "name": "Payments", "category": "Razorpay / Stripe / PayU", "summary": "Multi-gateway payments with auto-reconciliation.", "accent": "#a78bfa"},
            {"id": "tax", "name": "Tax & Compliance", "category": "GST / e-Invoice / e-Way", "summary": "Auto e-invoice and e-way bill generation.", "accent": "#ec4899"},
            {"id": "custom-apis", "name": "Custom APIs", "category": "REST / GraphQL / Webhooks", "summary": "Anything else? We'll build the connector.", "accent": "#fda4af"},
        ],
    },
    "methodology": [
        {"step": 1, "title": "Plan & Prepare", "summary": "Discovery, pre-planning, structured kickoff to align goals & expectations."},
        {"step": 2, "title": "Design & Strategize", "summary": "Business analysis, fit-gap study and high-level system design."},
        {"step": 3, "title": "Configure & Migrate", "summary": "Tailored workflows, system configuration and secure data migration."},
        {"step": 4, "title": "Training & Test", "summary": "Hands-on training, functional testing and user readiness."},
        {"step": 5, "title": "Go Live & Scale", "summary": "Deployment, continuous support and long-term optimization."},
    ],
    "testimonials": [
        {"id": "t1", "quote": "ERPion migrated our 11-system stack to ERP in 7 months. Month-end close went from 14 days to 3.", "name": "Aarti Mehrotra", "role": "CFO, Polaris Industries"},
        {"id": "t2", "quote": "Their AI workflows auto-classify 92% of our vendor invoices. We don't open the legacy system anymore.", "name": "Lukas Bauer", "role": "VP Operations, Hangar Forge"},
        {"id": "t3", "quote": "Stockouts dropped 62% in our first peak season. ERPion's demand sensing paid for the deal.", "name": "Priya Raghavan", "role": "Head of SCM, Northbloom Retail"},
    ],
    "pricing_tiers": [
        {"id": "starter", "code": "TIER-01", "name": "Starter", "price": "₹49,000", "period": "/mo",
         "blurb": "Cloud-hosted ERP + 1 service pillar. Unlimited user licenses included.",
         "features": ["ERP Standard build", "1 service pillar", "Unlimited user licenses", "Email support", "99.5% SLA"],
         "cta": "Start with Starter", "highlight": False},
        {"id": "growth", "code": "TIER-02", "name": "Growth", "price": "₹1,49,000", "period": "/mo",
         "blurb": "Multi-module ERP + OMS/IMS + 3 services + AI workflows. Unlimited users.",
         "features": ["Up to 4 ERP modules", "OMS / IMS add-ons", "3 service pillars", "AI workflow agents", "99.9% SLA", "Dedicated CSM"],
         "cta": "Choose Growth", "highlight": True},
        {"id": "enterprise", "code": "TIER-03", "name": "Enterprise", "price": "Custom", "period": "",
         "blurb": "Full ERP + every service + private cloud / on-prem. Unlimited users.",
         "features": ["All 8 modules", "All service pillars", "Private cloud / on-prem", "99.998% SLA", "24x7 NOC"],
         "cta": "Talk to Sales", "highlight": False},
    ],
    "contact": {
        "address_lines": [
            "Ground, 2nd & 3rd Floor",
            "Tejaswini Housing Society, Plot no 41 & 42",
            "Tejaswini Ln 2, next to Medipoint Hospital",
            "Opposite Bank of Baroda ATM, Shambhu Vihar Society",
            "Aundh Gaon, Aundh, Pune, Maharashtra 411067",
        ],
        "phones": ["+91 8855919424"],
        "emails": ["info@erpion.in", "sales@erpion.in"],
        "hours": ["Monday – Saturday: 9:00 AM – 7:00 PM (IST)", "Sunday: Closed"],
    },
    "stats": [
        {"value": "412", "label": "ENTERPRISE CLIENTS"},
        {"value": "37", "label": "COUNTRIES DEPLOYED"},
        {"value": "99.998%", "label": "UPTIME — 4 YR ROLLING"},
        {"value": "₹1.4B+", "label": "TX PROCESSED / MONTH"},
    ],
}


async def get_section(name: str) -> Any:
    doc = await db.site_content.find_one({"section": name}, {"_id": 0})
    if doc:
        return doc.get("data")
    default = DEFAULT_CONTENT.get(name)
    if default is not None:
        await db.site_content.insert_one({
            "section": name, "data": default,
            "updated_at": datetime.now(timezone.utc).isoformat(),
        })
    return default


async def set_section(name: str, data: Any):
    await db.site_content.update_one(
        {"section": name},
        {"$set": {"section": name, "data": data, "updated_at": datetime.now(timezone.utc).isoformat()}},
        upsert=True,
    )


def system_prompt(category: Optional[str]) -> str:
    base = (
        "You are NEXUS, the AI Software Consultant for ERPion Technologies Pvt Ltd. "
        "We deliver custom software for businesses — ERP (cloud-hosted, unlimited user licenses), "
        "OMS (Order Management Systems), IMS (Inventory Management Systems), CRM, after-sales support platforms, "
        "AI workflow agents, and bespoke business apps. We also offer native integrations with ZOHO, Unicommerce, "
        "Eshipz, marketplaces (Amazon, Flipkart, Shopify), couriers (Shiprocket, Delhivery, Bluedart) and "
        "custom REST/GraphQL APIs. "
        "Your job: in 3-6 short crisp lines, listen to the user's business problem and recommend the right "
        "category of software (ERP / OMS / IMS / CRM / Custom AI workflow / Integration). "
        "If they need ERP, recommend our ERP modules. If their problem is lighter (just orders, just inventory, "
        "just customer support, just a marketplace integration), recommend OMS / IMS / CRM / Integration instead "
        "— do NOT push ERP when it isn't needed. End with a one-line CTA inviting them to book a demo "
        "(info@erpion.in or +91 8855919424). Use short bullet dashes, no markdown headings."
    )
    cat_map = {
        "manufacturing": "ERP Manufacturing — production, BOM, MRP, shop floor, OEE.",
        "scm": "ERP Stock & Buying — demand planning, inventory, supplier collab.",
        "p2p": "ERP Procurement — sourcing, PO, GRN, three-way match, vendor portal.",
        "accounts": "ERP Accounts — GL, AP, AR, GST, multi-entity, cashflow.",
        "hr": "ERP HR & Payroll — recruitment, onboarding, payroll, performance.",
        "logistics": "ERP Logistics + courier APIs — fleet, route, last-mile, tracking.",
        "operations": "ERP Operations & Projects — KPIs, SLAs, automation, alerts.",
        "after-sales": "After-Sales / CRM — query handling, order processing, returns, tickets, renewals.",
    }
    if category and category in cat_map:
        base += f" The user is currently focused on: {cat_map[category]}"
    return base


# ---------- Routes ----------

@api_router.get("/")
async def root():
    return {"service": "ERPion Technologies", "status": "online"}


@api_router.get("/content")
async def get_all_content():
    out: Dict[str, Any] = {}
    for key in DEFAULT_CONTENT.keys():
        out[key] = await get_section(key)
    return out


@api_router.get("/content/{section}")
async def get_one_section(section: str):
    if section not in DEFAULT_CONTENT:
        raise HTTPException(status_code=404, detail="Unknown section")
    return {"section": section, "data": await get_section(section)}


@api_router.put("/content/{section}")
async def update_section(section: str, payload: ContentSection, x_admin_password: Optional[str] = Header(default=None)):
    if x_admin_password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")
    if section not in DEFAULT_CONTENT:
        raise HTTPException(status_code=404, detail="Unknown section")
    await set_section(section, payload.data)
    return {"section": section, "data": payload.data, "ok": True}


@api_router.post("/content/{section}/reset")
async def reset_section(section: str, x_admin_password: Optional[str] = Header(default=None)):
    if x_admin_password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")
    if section not in DEFAULT_CONTENT:
        raise HTTPException(status_code=404, detail="Unknown section")
    await set_section(section, DEFAULT_CONTENT[section])
    return {"section": section, "data": DEFAULT_CONTENT[section], "ok": True, "reset": True}


@api_router.post("/leads", response_model=Lead)
async def create_lead(payload: LeadCreate):
    lead = Lead(**payload.model_dump())
    doc = lead.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.leads.insert_one(doc)
    return lead


@api_router.get("/leads", response_model=List[Lead])
async def list_leads(x_admin_password: Optional[str] = Header(default=None)):
    if x_admin_password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")
    docs = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for d in docs:
        if isinstance(d.get('created_at'), str):
            try:
                d['created_at'] = datetime.fromisoformat(d['created_at'])
            except ValueError:
                pass
    return docs


@api_router.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="LLM key not configured")

    session_id = req.session_id or str(uuid.uuid4())

    user_msg = ChatMessage(session_id=session_id, role="user", content=req.message, category=req.category)
    udoc = user_msg.model_dump()
    udoc['created_at'] = udoc['created_at'].isoformat()
    await db.chat_messages.insert_one(udoc)

    llm = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=session_id,
        system_message=system_prompt(req.category),
    ).with_model("anthropic", "claude-sonnet-4-5-20250929")

    try:
        reply_text = await llm.send_message(UserMessage(text=req.message))
    except Exception as e:
        logger.exception("LLM error")
        raise HTTPException(status_code=502, detail=f"LLM error: {e}")

    bot_msg = ChatMessage(session_id=session_id, role="assistant", content=reply_text, category=req.category)
    bdoc = bot_msg.model_dump()
    bdoc['created_at'] = bdoc['created_at'].isoformat()
    await db.chat_messages.insert_one(bdoc)

    return ChatResponse(session_id=session_id, reply=reply_text)


@api_router.get("/chat/{session_id}", response_model=List[ChatMessage])
async def get_chat_history(session_id: str):
    docs = await db.chat_messages.find({"session_id": session_id}, {"_id": 0}).sort("created_at", 1).to_list(1000)
    for d in docs:
        if isinstance(d.get('created_at'), str):
            try:
                d['created_at'] = datetime.fromisoformat(d['created_at'])
            except ValueError:
                pass
    return docs


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
