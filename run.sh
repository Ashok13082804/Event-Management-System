#!/bin/bash

# Single Line Runner Script for macOS / Linux
echo "🚀 Launching AI-Powered Offline Event Management System (Ollama + RAG)..."

if [ ! -d "venv" ]; then
    python3 -m venv venv
fi

source venv/bin/activate
pip install -q -r backend/requirements.txt

cd frontend
if [ ! -d "node_modules" ]; then
    npm install
fi
npm run build
cd ..

# Auto-free port 8000 if occupied by prior background process
lsof -ti:8000 | xargs kill -9 2>/dev/null || true

echo ""
echo "=========================================================="
echo "  🎉 Website Running Successfully on Port 8000!"
echo "  🌐 Access Web Application: http://localhost:8000"
echo "  🔑 Default Admin Login   : admin@event.org / admin123"
echo "=========================================================="
echo ""

./venv/bin/uvicorn backend.app.main:app --host 0.0.0.0 --port 8000 --reload
