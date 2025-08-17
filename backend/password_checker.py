import re
from fastapi import FastAPI
from pydantic import BaseModel
import random
import string

app = FastAPI()

class PasswordRequest(BaseModel):
    password: str

def get_strength_score(password):
    score = 0
    suggestions = []

    if len(password) >= 8:
        score += 25
    else:
        suggestions.append("Use at least 8 characters.")

    if re.search(r"[A-Z]", password):
        score += 20
    else:
        suggestions.append("Include uppercase letters.")

    if re.search(r"[a-z]", password):
        score += 20
    else:
        suggestions.append("Include lowercase letters.")

    if re.search(r"\d", password):
        score += 15
    else:
        suggestions.append("Include numbers.")

    if re.search(r"[!@#$%^&*(),.?\":{}|<>]", password):
        score += 20
    else:
        suggestions.append("Include special characters.")

    return score, suggestions

def generate_strong_password(length=12):
    characters = string.ascii_letters + string.digits + string.punctuation
    return ''.join(random.choice(characters) for _ in range(length))

@app.post("/check-password")
def check_password(request: PasswordRequest):
    score, suggestions = get_strength_score(request.password)
    return {
        "password_strength": f"{score}%",
        "suggestions": suggestions,
        "example_password": generate_strong_password()
    }
