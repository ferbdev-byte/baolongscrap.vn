# Test Contact API
Write-Host "🧪 Testing Contact API..." -ForegroundColor Cyan
Write-Host ""

$body = @{
    name = "Nguyễn Văn Test"
    email = "test@example.com"
    phone = "0123456789"
    service = "Thu mua phế liệu"
    message = "Test message - $(Get-Date -Format 'dd/MM/yyyy HH:mm:ss')"
} | ConvertTo-Json

Write-Host "📤 Sending data..." -ForegroundColor Yellow
Write-Host $body
Write-Host ""

try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/contact" -Method POST -Body $body -ContentType "application/json" -UseBasicParsing
    
    Write-Host "✅ SUCCESS!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Status Code:" $response.StatusCode -ForegroundColor Cyan
    Write-Host "Response:" -ForegroundColor Cyan
    $response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 3
    Write-Host ""
    Write-Host "📧 Check email: baolongscrap@gmail.com" -ForegroundColor Yellow
    Write-Host "💾 Check Supabase: https://supabase.com/dashboard/project/qyoojspfuwbjsebmqciv/editor" -ForegroundColor Yellow
    
} catch {
    Write-Host "❌ ERROR!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Error Message:" $_.Exception.Message -ForegroundColor Red
    
    if ($_.Exception.Response) {
        $statusCode = $_.Exception.Response.StatusCode.value__
        Write-Host "Status Code:" $statusCode -ForegroundColor Red
        
        $reader = [System.IO.StreamReader]::new($_.Exception.Response.GetResponseStream())
        $errorBody = $reader.ReadToEnd()
        Write-Host "Response:" -ForegroundColor Red
        Write-Host $errorBody
    }
    
    Write-Host ""
    Write-Host "⚠️  Make sure server is running on http://localhost:3000" -ForegroundColor Yellow
    Write-Host "   Run in another terminal: npm start" -ForegroundColor Yellow
}
