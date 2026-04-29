"""NexusERP Backend API Tests - covers root, leads, admin auth, and chat endpoints."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')
if not BASE_URL:
    # Fallback: read frontend/.env
    try:
        with open('/app/frontend/.env') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    BASE_URL = line.split('=', 1)[1].strip().rstrip('/')
                    break
    except Exception:
        pass

ADMIN_PASSWORD = "nexus_admin_2026"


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
        assert data.get("service") == "NexusERP"
        assert data.get("status") == "online"


# ---------- Leads ----------
class TestLeads:
    created_lead_id = None
    created_email = f"TEST_lead_{uuid.uuid4().hex[:8]}@example.com"

    def test_create_lead(self, session):
        payload = {
            "name": "TEST Lead User",
            "email": TestLeads.created_email,
            "company": "TestCorp",
            "phone": "9999999999",
            "category": "manufacturing",
            "message": "Need a demo",
            "source": "demo",
        }
        r = session.post(f"{BASE_URL}/api/leads", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["email"] == payload["email"]
        assert data["name"] == payload["name"]
        assert data["source"] == "demo"
        assert "id" in data
        TestLeads.created_lead_id = data["id"]

    def test_list_leads_unauthorized(self, session):
        r = session.get(f"{BASE_URL}/api/leads", timeout=15)
        assert r.status_code == 401

    def test_list_leads_wrong_password(self, session):
        r = session.get(f"{BASE_URL}/api/leads", headers={"X-Admin-Password": "wrong"}, timeout=15)
        assert r.status_code == 401

    def test_list_leads_admin_authorized(self, session):
        r = session.get(
            f"{BASE_URL}/api/leads",
            headers={"X-Admin-Password": ADMIN_PASSWORD},
            timeout=15,
        )
        assert r.status_code == 200
        leads = r.json()
        assert isinstance(leads, list)
        emails = [l.get("email") for l in leads]
        assert TestLeads.created_email in emails, "Created lead not found in admin list"


# ---------- Chat ----------
class TestChat:
    session_id = f"test-session-{uuid.uuid4().hex[:8]}"

    def test_chat_post(self, session):
        payload = {
            "session_id": TestChat.session_id,
            "message": "I run a steel factory and need help selecting modules.",
            "category": "manufacturing",
        }
        r = session.post(f"{BASE_URL}/api/chat", json=payload, timeout=60)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data.get("session_id") == TestChat.session_id
        assert isinstance(data.get("reply"), str)
        assert len(data["reply"]) > 0

    def test_chat_history(self, session):
        r = session.get(f"{BASE_URL}/api/chat/{TestChat.session_id}", timeout=15)
        assert r.status_code == 200
        msgs = r.json()
        assert isinstance(msgs, list)
        assert len(msgs) >= 2
        roles = [m["role"] for m in msgs]
        assert "user" in roles
        assert "assistant" in roles
