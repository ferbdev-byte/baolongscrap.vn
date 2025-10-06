# PowerShell script to start dev server
# Usage: .\start-dev-server.ps1

Write-Host "🚀 Starting Bao Long Scrap Development Server..." -ForegroundColor Green
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan

# Check if .env.local exists
if (-Not (Test-Path ".env.local")) {
    Write-Host "⚠️  Warning: .env.local not found!" -ForegroundColor Yellow
    Write-Host "   Please copy .env.example to .env.local first" -ForegroundColor Yellow
    Write-Host "" 
}

# Check if node_modules exists
if (-Not (Test-Path "node_modules")) {
    Write-Host "📦 node_modules not found. Running npm install..." -ForegroundColor Yellow
    npm install
    Write-Host ""
}

# Kill any existing process on port 3000
Write-Host "🔍 Checking port 3000..." -ForegroundColor Cyan
$processId = (Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue).OwningProcess
if ($processId) {
    Write-Host "⚠️  Port 3000 is in use by process $processId. Killing it..." -ForegroundColor Yellow
    Stop-Process -Id $processId -Force
    Start-Sleep -Seconds 2
}

Write-Host "✨ Starting Next.js dev server..." -ForegroundColor Green
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""

# Start dev server
npm run dev

# This line will only execute if npm run dev exits
Write-Host ""
Write-Host "❌ Dev server stopped!" -ForegroundColor Red
