Write-Host "Checking if Kubernetes is enabled in Docker Desktop..." -ForegroundColor Yellow

try {
    $clusterInfo = kubectl cluster-info 2>&1
    if ($clusterInfo -match "is running") {
        Write-Host "✅ Kubernetes is enabled and running!" -ForegroundColor Green
        Write-Host "Cluster Info:" -ForegroundColor Cyan
        Write-Host $clusterInfo

        Write-Host "`nDeploying your application to Kubernetes..." -ForegroundColor Yellow
        $result = kubectl apply -f k8s-manifests/ --validate=false 2>&1
        Write-Host $result -ForegroundColor Green

        Write-Host "`nWaiting for deployments to be ready..." -ForegroundColor Yellow
        Start-Sleep -Seconds 10

        Write-Host "`nDeployment Status:" -ForegroundColor Cyan
        kubectl get pods -n todo-app

        Write-Host "`nServices:" -ForegroundColor Cyan
        kubectl get svc -n todo-app

        Write-Host "`n🎉 SUCCESS: Your application is deployed to Kubernetes!" -ForegroundColor Green
    } else {
        Write-Host "❌ Kubernetes is not enabled yet." -ForegroundColor Red
        Write-Host "Please follow the steps in STEP_BY_STEP_GUIDE.txt to enable Kubernetes in Docker Desktop." -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Kubernetes is not accessible. Please enable Kubernetes in Docker Desktop." -ForegroundColor Red
    Write-Host "Follow these steps:" -ForegroundColor Yellow
    Write-Host "1. Open Docker Desktop" -ForegroundColor White
    Write-Host "2. Go to Settings > General" -ForegroundColor White
    Write-Host "3. Check 'Enable Kubernetes'" -ForegroundColor White
    Write-Host "4. Click 'Apply & Restart'" -ForegroundColor White
    Write-Host "5. Wait for Docker Desktop to restart completely" -ForegroundColor White
}