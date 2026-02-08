# PowerShell script to enable Kubernetes in Docker Desktop and deploy the application
Write-Host "Checking Docker status..." -ForegroundColor Green
$dockerPs = docker ps
Write-Host $dockerPs

Write-Host "`nYour application is currently running with Docker Compose:" -ForegroundColor Yellow
Write-Host "  Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "  Backend:  http://localhost:8000" -ForegroundColor Cyan
Write-Host "  Database: localhost:5432" -ForegroundColor Cyan

Write-Host "`nTo enable Kubernetes in Docker Desktop:" -ForegroundColor Green
Write-Host "  1. Open Docker Desktop" -ForegroundColor White
Write-Host "  2. Go to Settings > General" -ForegroundColor White
Write-Host "  3. Check 'Enable Kubernetes'" -ForegroundColor White
Write-Host "  4. Click 'Apply & Restart'" -ForegroundColor White

Write-Host "`nOnce Kubernetes is enabled, deploy with:" -ForegroundColor Green
Write-Host "  kubectl apply -f k8s-manifests/" -ForegroundColor White

Write-Host "`nKubernetes manifests are ready in the k8s-manifests directory!" -ForegroundColor Magenta