# PowerShell script to deploy the application to Minikube with "minikube" in container names

Write-Host "Starting deployment to Minikube..." -ForegroundColor Green

# Check if minikube is running
try {
    $status = minikube status 2>$null
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Starting Minikube..." -ForegroundColor Yellow
        minikube start
    }
}
catch {
    Write-Host "Starting Minikube..." -ForegroundColor Yellow
    minikube start
}

# Enable ingress addon if needed
minikube addons enable ingress

# Navigate to the k8s directory
Set-Location k8s

# Build Docker images in minikube context
Write-Host "Setting Docker environment to Minikube..." -ForegroundColor Yellow
& minikube docker-env | Invoke-Expression

Write-Host "Building backend image..." -ForegroundColor Yellow
docker build ../backend -t todo-backend:latest

Write-Host "Building frontend image..." -ForegroundColor Yellow
docker build ../frontend -t todo-frontend:latest

# Deploy to minikube using helm
Write-Host "Deploying to Minikube..." -ForegroundColor Yellow
helm upgrade --install todo-chatbot . --set backend.image.tag=latest --set frontend.image.tag=latest

Write-Host "Waiting for pods to be ready..." -ForegroundColor Yellow
kubectl wait --for=condition=ready pod -l app=todo-backend --timeout=180s
kubectl wait --for=condition=ready pod -l app=todo-frontend --timeout=180s
kubectl wait --for=condition=ready pod -l app=todo-postgres --timeout=180s

Write-Host "Deployment completed!" -ForegroundColor Green
Write-Host "Services:" -ForegroundColor Cyan
kubectl get svc

Write-Host "`nPods:" -ForegroundColor Cyan
kubectl get pods

Write-Host "`nMinikube IP:" -ForegroundColor Cyan
$minikubeIP = $(minikube ip)
Write-Host $minikubeIP

Write-Host "Frontend should be accessible at: http://$minikubeIP`:30000 (NodePort)" -ForegroundColor Cyan