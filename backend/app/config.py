import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent

# Database
DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{BASE_DIR}/events.db")

# Security
SECRET_KEY = os.getenv("SECRET_KEY", "event-management-super-secret-key-32-chars-long-offline-system")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days

# File Storage
UPLOAD_DIR = BASE_DIR / "uploads"
CERTIFICATE_DIR = BASE_DIR / "certificates"
RAG_DOCS_DIR = BASE_DIR / "uploads" / "rag_docs"

# Create directories if missing
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
CERTIFICATE_DIR.mkdir(parents=True, exist_ok=True)
RAG_DOCS_DIR.mkdir(parents=True, exist_ok=True)

# Ollama AI Configuration
OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
DEFAULT_OLLAMA_MODEL = os.getenv("DEFAULT_OLLAMA_MODEL", "llama3")
