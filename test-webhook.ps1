# Test script for webhook verification
# This bypasses ngrok's browser warning by using curl with the skip header

$ngrokUrl = "https://engrossedly-spiracular-genia.ngrok-free.dev"
$token = "myapplocal"  # Replace with your actual WEBHOOK_VERIFY_TOKEN from .env
$challenge = "12345"

Write-Host "Testing webhook via ngrok (bypassing browser warning)..." -ForegroundColor Cyan
Write-Host "URL: $ngrokUrl/webhook?hub.mode=subscribe&hub.verify_token=$token&hub.challenge=$challenge" -ForegroundColor Gray
Write-Host ""

$response = curl.exe -H "ngrok-skip-browser-warning: true" -s "$ngrokUrl/webhook?hub.mode=subscribe&hub.verify_token=$token&hub.challenge=$challenge"

if ($response -eq $challenge) {
    Write-Host "✅ SUCCESS! Webhook endpoint is working correctly." -ForegroundColor Green
    Write-Host "Response: $response" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your backend should show logs like:" -ForegroundColor Yellow
    Write-Host "  ➡️  GET /webhook?hub.mode=..." -ForegroundColor Gray
    Write-Host "  🔍 Webhook verification request:" -ForegroundColor Gray
} else {
    Write-Host "❌ FAILED! Expected '$challenge' but got: $response" -ForegroundColor Red
}

