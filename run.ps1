# Single Line Runner Script for Windows PowerShell
Write-Host "🚀 Launching AI-Powered Offline Event Management System (Ollama + RAG)..." -ForegroundColor Cyan

if (-not (Test-Path "venv")) {
    python -m venv venv
}

.\venv\Scripts\Activate.ps1
pip install -q -r backend/requirements.txt

Set-Location frontend
if (-not (Test-Path "node_modules")) {
    npm install
}
npm run build
Set-Location ..

# Auto-free port 8000 if occupied
$portProcess = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess
if ($portProcess) {
    Stop-Process -Id $portProcess -Force -ErrorAction SilentlyContinue
}

Write-Host ""
Write-Host "==========================================================" -ForegroundColor Green
Write-Host "  🎉 Website Running Successfully on Port 8000!" -ForegroundColor Green
Write-Host "  🌐 Access Web Application: http://localhost:8000" -ForegroundColor Yellow
Write-Host "  🔑 Default Admin Login   : admin@event.org / admin123" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Green
Write-Host ""

.\venv\Scripts\uvicorn.exe backend.app.main:app --host 0.0.0.0 --port 8000 --reload
