from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from pydantic import BaseModel, EmailStr
from cryptography.fernet import Fernet
from jose import jwt, JWTError
from datetime import datetime, timedelta
import re
import bcrypt
import tldextract
import requests

# ------------------------------
# ✅ App & CORS
# ------------------------------
app = FastAPI(title="Cybersecurity Assistant API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "*",  # keep while developing; tighten in prod
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------------
# ✅ Auth Setup (demo in-memory)
# ------------------------------
SECRET_KEY = "myultrasecretkey"
ALGORITHM = "HS256"
TOKEN_EXPIRE_MINUTES = 60
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")  # docs hint; we use /login below

users_db = {}  # {username: {email, password_hash}}

def create_access_token(data: dict):
    expire = datetime.utcnow() + timedelta(minutes=TOKEN_EXPIRE_MINUTES)
    to_encode = {**data, "exp": expire}
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

# ------------------------------
# ✅ Models
# ------------------------------
class RegisterRequest(BaseModel):
    username: str
    email: EmailStr
    password: str

class LoginRequest(BaseModel):
    username: str
    password: str

class PasswordRequest(BaseModel):
    password: str

class MessageRequest(BaseModel):
    message: str
    key: str

class URLRequest(BaseModel):
    url: str

class EmailRequest(BaseModel):
    email: str

# ------------------------------
# ✅ Health
# ------------------------------
@app.get("/health")
def health():
    return {"ok": True, "time": datetime.utcnow().isoformat()}

# ------------------------------
# ✅ Register & Login
# ------------------------------
@app.post("/register")
def register_user(req: RegisterRequest):
    if req.username in users_db:
        return {"success": False, "message": "❌ Username already exists."}

    hashed_pw = bcrypt.hashpw(req.password.encode(), bcrypt.gensalt())
    users_db[req.username] = {"email": req.email, "password": hashed_pw}
    return {"success": True, "message": "✅ Registration successful!"}

@app.post("/login")
def login_user(req: LoginRequest):
    user = users_db.get(req.username)
    if not user or not bcrypt.checkpw(req.password.encode(), user["password"]):
        return {"success": False, "message": "❌ Invalid username or password."}

    token = create_access_token({"sub": req.username})
    return {"success": True, "message": "✅ Login successful!", "access_token": token, "token_type": "bearer"}

@app.get("/protected")
def protected_route(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username = payload.get("sub")
        if not username:
            raise HTTPException(status_code=401, detail="❌ Invalid token")
        return {"message": f"🔐 Hello {username}, this is protected data!"}
    except JWTError:
        raise HTTPException(status_code=401, detail="❌ Invalid token")

# ------------------------------
# ✅ Password Strength Checker
# ------------------------------
def get_strength_score(password: str):
    score = 0
    suggestions = []

    if len(password) >= 8: score += 1
    else: suggestions.append("Use at least 8 characters.")
    if re.search(r"[A-Z]", password): score += 1
    else: suggestions.append("Include uppercase letters.")
    if re.search(r"[a-z]", password): score += 1
    else: suggestions.append("Include lowercase letters.")
    if re.search(r"\d", password): score += 1
    else: suggestions.append("Include numbers.")
    if re.search(r"[!@#$%^&*]", password): score += 1
    else: suggestions.append("Include special characters (!@#$...).")

    return score * 20, suggestions

def generate_strong_password():
    # simple example; you can replace with a generator
    return "S@fePass123!"

@app.post("/check-password")
def check_password(request: PasswordRequest):
    score, suggestions = get_strength_score(request.password)
    return {
        "password_strength": f"{score}%",
        "suggestions": suggestions,
        "example_password": generate_strong_password()
    }

# ------------------------------
# ✅ Encryption & Decryption
# ------------------------------
@app.post("/encrypt")
def encrypt_message(request: MessageRequest):
    try:
        fernet = Fernet(request.key.encode())
        encrypted = fernet.encrypt(request.message.encode()).decode()
        return {"encrypted_message": encrypted}
    except Exception as e:
        return {"error": str(e)}

@app.post("/decrypt")
def decrypt_message(request: MessageRequest):
    try:
        fernet = Fernet(request.key.encode())
        decrypted = fernet.decrypt(request.message.encode()).decode()
        return {"decrypted_message": decrypted}
    except Exception as e:
        return {"error": str(e)}

@app.get("/generate-key")
def generate_key():
    return {"key": Fernet.generate_key().decode()}

# ------------------------------
# ✅ Phishing URL Checker
# ------------------------------
phishing_keywords = ["login", "verify", "update", "bank", "secure", "account", "paypal", "signin", "webscr", "confirm"]

def is_suspicious(url_parts, full_url: str):
    return {
        "is_ip_address": bool(re.match(r"^\d{1,3}(\.\d{1,3}){3}", full_url)),
        "long_domain": len(url_parts.domain) > 30,
        "weird_tld": url_parts.suffix not in ["com", "org", "net", "edu", "gov"],
        "misleading_keywords": any(keyword in full_url.lower() for keyword in phishing_keywords)
    }

@app.post("/check-url")
def check_url(request: URLRequest):
    url = request.url.strip()
    if not url.startswith("http"):
        url = "http://" + url

    url_parts = tldextract.extract(url)
    domain = f"{url_parts.domain}.{url_parts.suffix}".strip(".")
    subdomain = url_parts.subdomain or "None"

    try:
        ip_info = requests.get(f"https://ipinfo.io/{domain}/json", timeout=4).json()
        ip = ip_info.get("ip", "N/A")
        country = ip_info.get("country", "Unknown")
    except Exception:
        ip, country = "N/A", "Unknown"

    signs = is_suspicious(url_parts, url)
    if signs["long_domain"]:
        risk = "🚨 High Risk – Likely Malicious"
    elif signs["weird_tld"] or signs["misleading_keywords"] or signs["is_ip_address"]:
        risk = "⚠️ Medium Risk – Suspicious Signs"
    else:
        risk = "✅ Low Risk – Looks Safe"

    return {
        "status": risk,
        "registered_domain": domain or "Unknown",
        "subdomain": subdomain,
        "tld": url_parts.suffix or "Unknown",
        "ip_address": ip,
        "hosting_country": country,
        "risk_keywords_found": [kw for kw in phishing_keywords if kw in request.url.lower()],
        "suspicious_signs": signs
    }

# ------------------------------
# ✅ Dark Web Email Leak Checker (demo data)
# ------------------------------
leak_database = {
    "example@gmail.com": ["LinkedIn 2012", "Adobe 2013"],
    "user123@yahoo.com": ["MySpace 2008"]
}

@app.post("/check-leak")
def check_leak(request: EmailRequest):
    email = request.email.lower()
    if not re.match(r"[^@]+@[^@]+\.[^@]+", email):
        return {
            "breached": False,
            "known": False,
            "message": "❌ Invalid email format.",
            "breaches": []
        }

    if email in leak_database:
        breaches = leak_database[email]
        if breaches:
            return {
                "breached": True,
                "known": True,
                "message": f"🚨 {len(breaches)} breach(es) found!",
                "breaches": breaches
            }
        else:
            return {
                "breached": False,
                "known": True,
                "message": "✅ No breaches found.",
                "breaches": []
            }
    return {
        "breached": False,
        "known": False,
        "message": "❓ Email not found in leak database.",
        "breaches": []
    }

# ------------------------------
# ✅ Suspicious Activity Monitor (for real-time UI)
# ------------------------------
@app.get("/suspicious-activities")
def suspicious_activities():
    now = datetime.utcnow().isoformat()
    # Replace with real signals later (failed logins, scan results, etc.)
    data = [
        {
            "id": 1,
            "title": "Multiple Login Failures",
            "description": "5 failed login attempts detected from 203.0.113.8",
            "severity": "High",
            "timestamp": now,
        },
        {
            "id": 2,
            "title": "Unusual Traffic Pattern",
            "description": "Traffic spike detected to /login endpoint",
            "severity": "Medium",
            "timestamp": now,
        },
        {
            "id": 3,
            "title": "Suspicious URL Checked",
            "description": "URL containing 'verify-account' scanned by user",
            "severity": "Low",
            "timestamp": now,
        },
    ]
    return {"items": data, "count": len(data), "generated_at": now}
