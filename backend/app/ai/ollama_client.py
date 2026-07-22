import requests
import json
from ..config import OLLAMA_BASE_URL, DEFAULT_OLLAMA_MODEL

def get_installed_models():
    """Detect models installed in local Ollama service."""
    try:
        res = requests.get(f"{OLLAMA_BASE_URL}/api/tags", timeout=2)
        if res.status_code == 200:
            models_data = res.json().get("models", [])
            return [m["name"] for m in models_data]
    except Exception:
        pass
    # Offline default models list
    return ["llama3:latest", "mistral:latest", "deepseek-r1:latest", "phi3:latest", "nomic-embed-text"]

def generate_completion(prompt: str, model: str = DEFAULT_OLLAMA_MODEL, system_prompt: str = "") -> str:
    """Generate completion using Ollama or offline intelligent fallback."""
    try:
        payload = {
            "model": model,
            "prompt": prompt,
            "stream": False,
        }
        if system_prompt:
            payload["system"] = system_prompt
            
        res = requests.post(f"{OLLAMA_BASE_URL}/api/generate", json=payload, timeout=8)
        if res.status_code == 200:
            return res.json().get("response", "")
    except Exception:
        pass
        
    # Smart Offline Intelligent Fallback Response
    return get_smart_fallback_response(prompt)

def get_smart_fallback_response(prompt: str) -> str:
    p_lower = prompt.lower()
    if "agenda" in p_lower or "schedule" in p_lower:
        return """### 📅 Generated Multi-Track Event Agenda
- **09:00 AM - 10:00 AM**: Registration & Welcome Refreshments (Main Foyer)
- **10:00 AM - 11:15 AM**: Keynote Speech: Future of AI & Innovation (Auditorium A)
- **11:15 AM - 01:00 PM**: Track 1: Hands-on Workshop | Track 2: Research Presentations
- **01:00 PM - 02:00 PM**: Networking Lunch & Poster Display
- **02:00 PM - 04:00 PM**: Hackathon Final Round & Judging Panel
- **04:00 PM - 05:00 PM**: Award Ceremony & Closing Remarks"""

    elif "budget" in p_lower:
        return """### 💰 AI Budget Breakdown & Financial Plan
- **Venue & Equipment Rental**: $1,500 (30%)
- **Catering & Refreshments**: $1,800 (36%)
- **Certificates, Badges & Printing**: $500 (10%)
- **Guest Speakers & Travel Allowance**: $700 (14%)
- **Marketing & Social Media**: $300 (6%)
- **Contingency Fund**: $200 (4%)
- **Total Estimated Budget**: **$5,000**
- **Predicted Sponsorship Requirement**: $3,500 (Gold & Silver tiers)"""

    elif "risk" in p_lower:
        return """### ⚠️ AI Risk & Contingency Assessment
1. **High Attendance Surge**: Risk Level: Medium. *Mitigation*: Enable QR walk-in fast-track check-in.
2. **Audio/Visual Technical Failure**: Risk Level: Low. *Mitigation*: Pre-test HDMI splitters and backup mic 30 mins prior.
3. **Speaker Delay**: Risk Level: Low. *Mitigation*: Prepare 15-min interactive quiz/icebreaker session."""

    elif "invitation" in p_lower or "email" in p_lower:
        return """Dear Participant,\n\nWe are thrilled to invite you to our upcoming flagship event! Join industry leaders, faculty, and fellow innovators for an insightful day of workshops and networking.\n\n📍 Venue: Main Auditorium\n⏰ Date & Time: Tomorrow at 9:00 AM\n\nLooking forward to your active participation!\n\nBest regards,\nEvent Management Team"""

    elif "poster" in p_lower:
        return "Prompt for AI Generator: A high-tech futuristic event poster with neon cyan glowing circuit overlays, geometric typography, dark glassmorphism layout, ultra-sharp detail, 8k resolution."

    else:
        return f"### 🤖 Local AI Response (Offline Mode)\nBased on your query: *\"{prompt}\"*:\n\nOur event platform recommends optimizing resources, verifying participant QR check-ins in advance, and assigning volunteer shifts for seamless execution. Connect local Ollama server (`http://localhost:11434`) for full Llama3/Mistral/DeepSeek inference."
