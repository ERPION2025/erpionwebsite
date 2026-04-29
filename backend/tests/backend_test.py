"""ERPion Technologies Backend API Tests.

Covers:
- Root service identity (now ERPion Technologies)
- CMS Content endpoints: GET all, GET section, PUT (auth), POST reset (auth)
- Leads: create + admin list (auth)
- Chat: send + history
"""
import os
import uuid
import copy
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')
if not BASE_URL:
    try:
        with open('/app/frontend/.env') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    BASE_URL = line.split('=', 1)[1].strip().rstrip('/')
                    break
    except Exception:
        pass

ADMIN_PASSWORD = "erpion_admin_2026"
ADMIN_HEADER = {"X-Admin-Password": ADMIN_PASSWORD}

EXPECTED_SECTIONS = [
    "brand", "hero", "services", "modules", "industries",
    "methodology", "testimonials", "pricing_tiers", "contact", "stats",
]


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Root ----------
class TestRoot:
    def test_root_status(self, session):
        r = session.get(f"{BASE_URL}/api/", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data.get("service") == "ERPion Technologies", data
        assert data.get("status") == "online"


# ---------- Content / CMS ----------
class TestContent:
    def test_get_all_content_has_all_sections(self, session):
        r = session.get(f"{BASE_URL}/api/content", timeout=30)
        assert r.status_code == 200, r.text
        data = r.json()
        for sec in EXPECTED_SECTIONS:
            assert sec in data, f"Missing section: {sec}"
        # Brand sanity
        assert data["brand"].get("name") == "ERPion Technologies"
        # 8 modules
        assert isinstance(data["modules"], list)
        assert len(data["modules"]) == 8
        module_ids = [m["id"] for m in data["modules"]]
        for mid in ["manufacturing", "scm", "p2p", "accounts", "hr", "logistics", "operations", "afs"]:
            assert mid in module_ids
        # 7 services
        assert len(data["services"]) == 7
        # 4 industries
        industry_ids = [i["id"] for i in data["industries"]]
        for iid in ["logistics", "construction", "ecommerce", "manufacturing-iot-ai"]:
            assert iid in industry_ids
        # contact
        assert "info@erpion.in" in data["contact"]["emails"]
        assert "sales@erpion.in" in data["contact"]["emails"]
        assert any("9770417301" in p for p in data["contact"]["phones"])

    def test_get_brand_section(self, session):
        r = session.get(f"{BASE_URL}/api/content/brand", timeout=15)
        assert r.status_code == 200
        body = r.json()
        assert body["section"] == "brand"
        assert body["data"]["name"] == "ERPion Technologies"

    def test_get_unknown_section_404(self, session):
        r = session.get(f"{BASE_URL}/api/content/does_not_exist", timeout=15)
        assert r.status_code == 404

    def test_put_brand_unauthorized(self, session):
        payload = {"section": "brand", "data": {"name": "HACK"}}
        r = session.put(f"{BASE_URL}/api/content/brand", json=payload, timeout=15)
        assert r.status_code == 401

    def test_put_brand_wrong_password(self, session):
        payload = {"section": "brand", "data": {"name": "HACK"}}
        r = session.put(
            f"{BASE_URL}/api/content/brand",
            json=payload,
            headers={"X-Admin-Password": "nope"},
            timeout=15,
        )
        assert r.status_code == 401

    def test_put_brand_authorized_persists_then_reset(self, session):
        # Get current brand
        cur = session.get(f"{BASE_URL}/api/content/brand", timeout=15).json()["data"]
        new_brand = copy.deepcopy(cur)
        marker = f"ERPion Technologies TEST_{uuid.uuid4().hex[:6]}"
        new_brand["name"] = marker

        # PUT save
        r = session.put(
            f"{BASE_URL}/api/content/brand",
            json={"section": "brand", "data": new_brand},
            headers=ADMIN_HEADER,
            timeout=15,
        )
        assert r.status_code == 200, r.text
        body = r.json()
        assert body["ok"] is True
        assert body["data"]["name"] == marker

        # GET to verify persistence
        r2 = session.get(f"{BASE_URL}/api/content/brand", timeout=15)
        assert r2.status_code == 200
        assert r2.json()["data"]["name"] == marker

        # Reset
        r3 = session.post(
            f"{BASE_URL}/api/content/brand/reset",
            headers=ADMIN_HEADER,
            timeout=15,
        )
        assert r3.status_code == 200, r3.text
        assert r3.json()["data"]["name"] == "ERPion Technologies"

        # Verify reset persisted
        r4 = session.get(f"{BASE_URL}/api/content/brand", timeout=15)
        assert r4.json()["data"]["name"] == "ERPion Technologies"

    def test_reset_unauthorized(self, session):
        r = session.post(f"{BASE_URL}/api/content/brand/reset", timeout=15)
        assert r.status_code == 401


# ---------- Leads ----------
class TestLeads:
    created_email = f"TEST_lead_{uuid.uuid4().hex[:8]}@example.com"

    def test_create_lead(self, session):
        payload = {
            "name": "TEST Lead User",
            "email": TestLeads.created_email,
            "company": "TestCorp",
            "phone": "9999999999",
            "category": "manufacturing",
            "country": "India",
            "message": "Need a demo",
            "source": "demo",
        }
        r = session.post(f"{BASE_URL}/api/leads", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["email"] == payload["email"]
        assert data["country"] == "India"
        assert data["source"] == "demo"
        assert "id" in data

    def test_list_leads_unauthorized(self, session):
        r = session.get(f"{BASE_URL}/api/leads", timeout=15)
        assert r.status_code == 401

    def test_list_leads_admin_authorized(self, session):
        r = session.get(f"{BASE_URL}/api/leads", headers=ADMIN_HEADER, timeout=15)
        assert r.status_code == 200
        leads = r.json()
        assert isinstance(leads, list)
        emails = [l.get("email") for l in leads]
        assert TestLeads.created_email in emails


# ---------- Chat ----------
class TestChat:
    session_id = f"test-session-{uuid.uuid4().hex[:8]}"

    def test_chat_post(self, session):
        payload = {
            "session_id": TestChat.session_id,
            "message": "I run a steel factory using ERPNext and need module advice.",
            "category": "manufacturing",
        }
        r = session.post(f"{BASE_URL}/api/chat", json=payload, timeout=60)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data.get("session_id") == TestChat.session_id
        reply = data.get("reply", "")
        assert isinstance(reply, str) and len(reply) > 0
        # Soft check: reply should mention something about ERPion / ERPNext context
        # (not strict — Claude may phrase variably)
        lower = reply.lower()
        assert ("erpion" in lower) or ("erpnext" in lower) or ("module" in lower)

    def test_chat_history(self, session):
        r = session.get(f"{BASE_URL}/api/chat/{TestChat.session_id}", timeout=15)
        assert r.status_code == 200
        msgs = r.json()
        assert len(msgs) >= 2
        roles = [m["role"] for m in msgs]
        assert "user" in roles and "assistant" in roles
