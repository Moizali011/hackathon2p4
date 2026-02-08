Write-Host "DOCKER DESKTOP KUBERNETES STATUS CHECK" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan

Write-Host "`nChecking if Kubernetes is properly enabled in Docker Desktop..." -ForegroundColor Yellow

try {
    # Try to get cluster info
    $clusterInfo = kubectl cluster-info 2>&1

    if ($clusterInfo -match "is running") {
        Write-Host "✅ Kubernetes is properly enabled and running!" -ForegroundColor Green
        Write-Host "Deploying your application now..." -ForegroundColor Green

        # Apply the manifests
        Write-Host "`nApplying Kubernetes manifests..." -ForegroundColor Yellow
        kubectl apply -f k8s-manifests/ --validate=false

        Write-Host "`nChecking deployment status..." -ForegroundColor Yellow
        Start-Sleep -Seconds 5
        kubectl get pods -n todo-app

        Write-Host "`n🎉 SUCCESS: Application deployed to Kubernetes!" -ForegroundColor Green
    } else {
        Write-Host "❌ Kubernetes is not properly enabled in Docker Desktop." -ForegroundColor Red
        Write-Host "Even though Docker Desktop is running, Kubernetes is not enabled." -ForegroundColor Red
        Write-Host "" -ForegroundColor Red
        Write-Host "Please follow these EXACT steps:" -ForegroundColor Yellow
        Write-Host "1. Right-click Docker Desktop icon in system tray" -ForegroundColor White
        Write-Host "2. Select 'Quit Docker Desktop'" -ForegroundColor White
        Write-Host "3. Reopen Docker Desktop application" -ForegroundColor White
        Write-Host "4. Click Docker icon in system tray -> Settings -> General" -ForegroundColor White
        Write-Host "5. CHECK the 'Enable Kubernetes' box" -ForegroundColor White
        Write-Host "6. Click 'Apply & Restart'" -ForegroundColor White
        Write-Host "7. WAIT for complete restart (several minutes)" -ForegroundColor White
        Write-Host "8. Run this script again" -ForegroundColor White
    }
} catch {
    Write-Host "❌ Kubernetes is not accessible." -ForegroundColor Red
    Write-Host "Current kubectl context: $(kubectl config current-context 2>$null)" -ForegroundColor Red
    Write-Host "" -ForegroundColor Red
    Write-Host "IMPORTANT: Kubernetes must be ENABLED in Docker Desktop Settings." -ForegroundColor Red
    Write-Host "The 'Enable Kubernetes' checkbox must be CHECKED." -ForegroundColor Red
}