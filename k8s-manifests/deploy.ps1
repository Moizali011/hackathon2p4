# PowerShell deployment script for Todo App to Kubernetes

Write-Host "Starting deployment of Todo App to Kubernetes..." -ForegroundColor Green

# Apply all manifests in order
Write-Host "Creating namespace..." -ForegroundColor Yellow
kubectl apply -f 01-namespace.yaml

Write-Host "Applying secrets..." -ForegroundColor Yellow
kubectl apply -f 02-secrets.yaml

Write-Host "Creating PVC for PostgreSQL..." -ForegroundColor Yellow
kubectl apply -f 03-postgres-pvc.yaml

Write-Host "Deploying PostgreSQL..." -ForegroundColor Yellow
kubectl apply -f 04-postgres-deployment.yaml

Write-Host "Creating PostgreSQL service..." -ForegroundColor Yellow
kubectl apply -f 05-postgres-service.yaml

Write-Host "Deploying backend..." -ForegroundColor Yellow
kubectl apply -f 06-backend-deployment.yaml

Write-Host "Creating backend service..." -ForegroundColor Yellow
kubectl apply -f 07-backend-service.yaml

Write-Host "Deploying frontend..." -ForegroundColor Yellow
kubectl apply -f 08-frontend-deployment.yaml

Write-Host "Creating frontend service..." -ForegroundColor Yellow
kubectl apply -f 09-frontend-service.yaml

Write-Host "Waiting for deployments to be ready..." -ForegroundColor Yellow
kubectl rollout status deployment/postgres -n todo-app --timeout=300s
kubectl rollout status deployment/backend -n todo-app --timeout=300s
kubectl rollout status deployment/frontend -n todo-app --timeout=300s

Write-Host "All deployments are ready!" -ForegroundColor Green

Write-Host "Services:" -ForegroundColor Cyan
kubectl get svc -n todo-app

Write-Host ""
Write-Host "Pods:" -ForegroundColor Cyan
kubectl get pods -n todo-app

Write-Host ""
Write-Host "Deployment completed successfully!" -ForegroundColor Green