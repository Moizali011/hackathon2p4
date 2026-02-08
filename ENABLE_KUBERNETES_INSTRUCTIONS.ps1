Write-Host "=========================================" -ForegroundColor Green
Write-Host "ENABLING KUBERNETES IN DOCKER DESKTOP" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Green

Write-Host ""
Write-Host "1. Please open Docker Desktop application" -ForegroundColor Yellow
Write-Host "2. Go to Settings (click the gear icon)" -ForegroundColor Yellow
Write-Host "3. Navigate to 'General' tab" -ForegroundColor Yellow
Write-Host "4. Check the box 'Enable Kubernetes'" -ForegroundColor Yellow
Write-Host "5. Click 'Apply & Restart'" -ForegroundColor Yellow
Write-Host "6. Wait for Docker Desktop to restart completely" -ForegroundColor Yellow
Write-Host ""

Write-Host "After enabling Kubernetes, open a new PowerShell/CMD window and run:" -ForegroundColor Cyan
Write-Host "kubectl cluster-info" -ForegroundColor White
Write-Host ""
Write-Host "You should see output showing the Kubernetes cluster information." -ForegroundColor Cyan
Write-Host ""
Write-Host "Then you can deploy your application with:" -ForegroundColor Cyan
Write-Host "kubectl apply -f k8s-manifests/" -ForegroundColor White
Write-Host ""
Write-Host "If you still get validation errors, try:" -ForegroundColor Cyan
Write-Host "kubectl apply -f k8s-manifests/ --validate=false" -ForegroundColor White
Write-Host ""
Write-Host "Your application will be deployed to Kubernetes!" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Green