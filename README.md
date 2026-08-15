# 🚀 Enterprise AI-Powered Offline Event Management System (Ollama + RAG)

An enterprise-grade, modern Event Management Platform operating **100% offline** powered by local **Ollama LLMs (Llama3, Mistral, DeepSeek, Phi3)** and **Retrieval-Augmented Generation (RAG)**. Zero external API dependencies (no OpenAI, Gemini, Firebase, etc.).

---

## 🌐 Live Demo & Local Access Information

| Deployment / Address | Access Purpose | Link |
| :--- | :--- | :--- |
| 🚀 **Live Netlify Demo** | Production Static Showcase | [https://shiny-cascaron-fee217.netlify.app/#events](https://shiny-cascaron-fee217.netlify.app/#events) |
| 💻 **Local App UI & API** | Local Full-Stack Application | `http://localhost:8000` (Port `8000`) |
| 📚 **Interactive Swagger API Docs** | OpenAPI Explorer & Endpoints | `http://localhost:8000/docs` (Port `8000`) |

---

## ⚡ Single Line Run Commands

### 🍏 macOS / Linux (Terminal)
Run this single line in your terminal from the project root directory:

```bash
python3 -m venv venv && source venv/bin/activate && pip install -r backend/requirements.txt && cd frontend && npm install && npm run build && cd .. && (lsof -ti:8000 | xargs kill -9 2>/dev/null || true) && echo -e "\n==========================================================\n  🎉 Website Running Successfully on Port 8000!\n  🌐 Access Web Application: http://localhost:8000\n  🔑 Default Admin Login   : admin@event.org / admin123\n==========================================================\n" && ./venv/bin/uvicorn backend.app.main:app --reload
```

*Or execute the included shell script:*
```bash
chmod +x start.sh && ./start.sh
```
*(You can also use `./run.sh`)*

---

### 🪟 Windows (PowerShell)
Run this single line in Windows PowerShell (Run as Administrator or Bypass Execution Policy if required) from the project root directory:

```powershell
powershell -ExecutionPolicy Bypass -Command "python -m venv venv; .\venv\Scripts\Activate.ps1; pip install -r backend/requirements.txt; Set-Location frontend; npm install; npm run build; Set-Location ..; Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }; Write-Host '`n==========================================================`n  🎉 Website Running Successfully on Port 8000!`n  🌐 Access Web Application: http://localhost:8000`n  🔑 Default Admin Login   : admin@event.org / admin123`n==========================================================`n' -ForegroundColor Green; .\venv\Scripts\uvicorn.exe backend.app.main:app --reload"
```

*Or execute the included PowerShell script:*
```powershell
.\run.ps1
```

---

## 🔐 Default Login Credentials

| Role | Email | Password | Access Rights |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@event.org` | `admin123` | Full System Access, Roles & Audit Logs |
| **Event Organizer** | `organizer@event.org` | `organizer123` | Event CRUD, Venue Booking, Registrations |
| **Student / Guest** | `student@event.org` | `student123` | Event Browse, Ticket Registration, AI Assistant |

---

## 🌟 Key Features

1. **100% Offline Local AI & RAG**:
   - Native integration with local Ollama (`http://localhost:11434`).
   - Supports **Llama 3**, **Mistral**, **DeepSeek**, **Phi-3**, and **Nomic Embeddings**.
   - Instant switching of AI models without restarting application.
   - Built-in intelligent offline fallback generator ensures zero connection crashes if Ollama is not actively running.

2. **RAG Knowledge Base & Document Ingestion**:
   - Upload PDF, DOCX, TXT, MD, CSV files.
   - Sentence chunking and local vector storage with ChromaDB/TF-IDF similarity.
   - Ask natural language questions like *"What is our college event policy?"* or *"Summarize volunteer handbook"*.

3. **Smart Registrations & Attendance**:
   - QR code ticket generation & verification.
   - Offline MediaPipe Face AI recognition check-in simulation.
   - Bulk CSV email imports & automatic waitlist promotions.

4. **Digital Certificates Engine**:
   - Custom template canvas with recipient name, event title, digital signature, and QR validation.
   - Instant high-resolution PDF download using `jspdf` and `html2canvas`.

5. **Venue & Seating Layout**:
   - Interactive grid floor plan layout with seat selection (Available, Occupied, VIP).
   - Equipment inventory tracking & conflict detection calendar.

6. **Predictive Analytics & AI Budgeting**:
   - Turnout rate predictions, required volunteer shifts, and risk assessment.
   - Income & expense budget breakdowns with AI optimization recommendations.

7. **Modern UI/UX**:
   - Glassmorphism design system supporting **Light Mode**, **Dark Mode**, and **System Theme**.
   - Floating AI Assistant widget & `Cmd+K` / `Ctrl+K` Global Command Palette.
