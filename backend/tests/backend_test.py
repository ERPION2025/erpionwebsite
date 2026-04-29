"""ERPion Technologies Backend API Tests — Iteration 3.

Covers:
- Root identity
- CMS Content endpoints: GET all, GET section, PUT (auth), POST reset (auth)
- Iteration 3 specific:
  * Modules: 8 with 'after-sales' (ASM-08 'After Sales / CRM'), no 'afs'
  * Integrations: new section with 8 items including ZOHO, Unicommerce, Eshipz
  * Contact: new Pune address + +91 8855919424
  * Hero kicker: NO '//' prefix
- Leads: create + admin list (auth) + new country field
- Chat: OMS-not-ERP scope check + history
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
    "integrations",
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
        assert data["brand"].get("name") == "ERPion Technologies"

    def test_modules_iteration3(self, session):
        r = session.get(f"{BASE_URL}/api/content/modules", timeout=15)
        assert r.status_code == 200
        modules = r.json()["data"]
        assert isinstance(modules, list)
        assert len(modules) == 8
        ids = [m["id"] for m in modules]
        codes = [m["code"] for m in modules]
        names = [m["name"] for m in modules]
        # New: after-sales (ASM-08) replaces 'afs'
        assert "after-sales" in ids, f"Missing after-sales: {ids}"
        assert "afs" not in ids, f"Old 'afs' should be gone: {ids}"
        assert "ASM-08" in codes
        assert "After Sales / CRM" in names

    def test_integrations_section(self, session):
        r = session.get(f"{BASE_URL}/api/content/integrations", timeout=15)
        assert r.status_code == 200
        body = r.json()
        assert body["section"] == "integrations"
        d = body["data"]
        assert "title" in d and isinstance(d["title"], str) and len(d["title"]) > 0
        assert "subtitle" in d and isinstance(d["subtitle"], str) and len(d["subtitle"]) > 0
        assert "items" in d and isinstance(d["items"], list)
        assert len(d["items"]) == 8, f"Expected 8 items, got {len(d['items'])}"
        ids = [i["id"] for i in d["items"]]
        names_lower = [i["name"].lower() for i in d["items"]]
        # Must include ZOHO, Unicommerce, Eshipz
        assert any("zoho" in n for n in names_lower), names_lower
        assert any("unicommerce" in n for n in names_lower), names_lower
        assert any("eshipz" in n for n in names_lower), names_lower
        # Each item has required fields
        for it in d["items"]:
            assert "id" in it and "name" in it
            assert "category" in it or "summary" in it

    def test_contact_iteration3(self, session):
        r = session.get(f"{BASE_URL}/api/content/contact", timeout=15)
        assert r.status_code == 200
        d = r.json()["data"]
        # New phone
        assert any("8855919424" in p for p in d["phones"]), d["phones"]
        # Old phone must NOT appear
        assert not any("9770417301" in p for p in d["phones"]), d["phones"]
        # Address starts with 'Ground, 2nd & 3rd Floor'
        assert d["address_lines"][0].startswith("Ground, 2nd & 3rd Floor"), d["address_lines"]
        joined = " ".join(d["address_lines"])
        assert "Tejaswini" in joined
        assert "Aundh" in joined
        assert "411067" in joined

    def test_hero_kicker_no_double_slash_prefix(self, session):
        r = session.get(f"{BASE_URL}/api/content/hero", timeout=15)
        assert r.status_code == 200
        d = r.json()["data"]
        kicker = d.get("kicker", "")
        assert isinstance(kicker, str)
        assert not kicker.lstrip().startswith("//"), f"kicker has '//' prefix: {kicker!r}"

    def test_get_unknown_section_404(self, session):
        r = session.get(f"{BASE_URL}/api/content/does_not_exist", timeout=15)
        assert r.status_code == 404

    def test_put_brand_unauthorized(self, session):
        payload = {"section": "brand", "data": {"name": "HACK"}}
        r = session.put(f"{BASE_URL}/api/content/brand", json=payload, timeout=15)
        assert r.status_code == 401

    def test_put_integrations_persists_then_reset(self, session):
        # Get current integrations
        cur = session.get(f"{BASE_URL}/api/content/integrations", timeout=15).json()["data"]
        new_data = copy.deepcopy(cur)
        marker = f"TEST_TITLE_{uuid.uuid4().hex[:6]}"
        new_data["title"] = marker

        r = session.put(
            f"{BASE_URL}/api/content/integrations",
            json={"section": "integrations", "data": new_data},
            headers=ADMIN_HEADER,
            timeout=15,
        )
        assert r.status_code == 200, r.text
        assert r.json()["data"]["title"] == marker

        # Verify persistence
        r2 = session.get(f"{BASE_URL}/api/content/integrations", timeout=15)
        assert r2.json()["data"]["title"] == marker

        # Reset
        r3 = session.post(
            f"{BASE_URL}/api/content/integrations/reset",
            headers=ADMIN_HEADER,
            timeout=15,
        )
        assert r3.status_code == 200, r3.text
        assert r3.json()["data"]["title"] != marker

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

    def test_chat_oms_scope(self, session):
        """When user wants only OMS, chat must NOT push a full ERP."""
        payload = {
            "session_id": TestChat.session_id,
            "message": "we just need an order management system, not a full erp",
        }
        r = session.post(f"{BASE_URL}/api/chat", json=payload, timeout=60)
        assert r.status_code == 200, r.text
        data = r.json()
        reply = data.get("reply", "")
        assert isinstance(reply, str) and len(reply) > 0
        lower = reply.lower()
        # Soft check: reply should mention OMS / order management
        assert ("oms" in lower) or ("order management" in lower), f"Reply missing OMS reference: {reply[:300]}"
        # Should NOT push a full ERP (heuristic: shouldn't recommend 'full erp' / 'entire erp')
        assert "full erp" not in lower or "not" in lower or "don't need" in lower or "without" in lower, (
            f"Reply seems to push full ERP: {reply[:400]}"
        )

    def test_chat_history(self, session):
        r = session.get(f"{BASE_URL}/api/chat/{TestChat.session_id}", timeout=15)
        assert r.status_code == 200
        msgs = r.json()
        assert len(msgs) >= 2
        roles = [m["role"] for m in msgs]
        assert "user" in roles and "assistant" in roles
