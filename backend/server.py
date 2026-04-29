from fastapi import FastAPI, APIRouter, HTTPException, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY', '')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'nexus_admin_2026')

app = FastAPI(title="NexusERP API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------

class Lead(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    category: Optional[str] = None
    message: Optional[str] = None
    source: str = "contact"  # contact | demo | chatbot
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    category: Optional[str] = None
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
    role: str  # user | assistant
    content: str
    category: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ---------- Helpers ----------

CATEGORY_CONTEXT = {
    "manufacturing": "Manufacturing — production planning, BOM, MRP, shop floor control, OEE, quality, machine maintenance.",
    "scm": "Supply Chain Management — demand planning, supplier collaboration, inventory optimization, warehouse, distribution.",
    "p2p": "Procure-to-Pay — sourcing, RFQ, purchase orders, GRN, vendor invoicing, three-way match, payments.",
    "accounts": "Accounts & Finance — GL, AP, AR, multi-entity consolidation, taxation, financial reporting, cashflow.",
    "hr": "Human Resources — recruitment, onboarding, payroll, attendance, performance, learning, employee self-service.",
    "logistics": "Logistics — fleet management, route optimization, dispatch, last-mile delivery, freight, tracking.",
    "operations": "Operations — KPIs, project management, process automation, command center dashboards, exception alerts.",
    "afs": "Apparel, Footwear & Soft goods — style master, size/color matrix, seasonal planning, costing, retail allocation.",
}


def system_prompt(category: Optional[str]) -> str:
    base = (
        "You are NEXUS, the AI Business Consultant for NexusERP — a modular ERP suite covering "
        "Manufacturing, SCM, P2P, Accounts, HR, Logistics, Operations and AFS. "
        "Your job: in 3-6 short crisp lines, recommend the right NexusERP modules and concrete next steps "
        "for the user's described business need. Use a confident, technical, executive tone. "
        "Always end with a one-line CTA inviting them to book a demo. Avoid markdown headings; use short bullet dashes."
    )
    if category and category in CATEGORY_CONTEXT:
        base += f" The user is currently focused on: {CATEGORY_CONTEXT[category]}"
    return base


# ---------- Routes ----------

@api_router.get("/")
async def root():
    return {"service": "NexusERP", "status": "online"}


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

    # Persist user message
    user_msg = ChatMessage(session_id=session_id, role="user", content=req.message, category=req.category)
    udoc = user_msg.model_dump()
    udoc['created_at'] = udoc['created_at'].isoformat()
    await db.chat_messages.insert_one(udoc)

    # Build chat (history is server-managed by emergentintegrations using session_id)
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

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
