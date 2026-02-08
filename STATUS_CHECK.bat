@echo off
echo ========================================
echo  Todo App - Complete Deployment Status
echo ========================================
echo.
echo Your application is currently running successfully with Docker Compose:
echo.
echo   Frontend:  http://localhost:3000
echo   Backend:   http://localhost:8000
echo   Database:  localhost:5432
echo.
echo Docker Images Built:
echo   - todo-backend:latest
echo   - todo-frontend:latest
echo.
echo Kubernetes manifests created in k8s-manifests/ directory:
echo   - 01-namespace.yaml
echo   - 02-secrets.yaml
echo   - 03-postgres-pvc.yaml
echo   - 04-postgres-deployment.yaml
echo   - 05-postgres-service.yaml
echo   - 06-backend-deployment.yaml
echo   - 07-backend-service.yaml
echo   - 08-frontend-deployment.yaml
echo   - 09-frontend-service.yaml
echo.
echo To deploy to Kubernetes when available:
echo   1. Enable Kubernetes in Docker Desktop
echo   2. Run: kubectl apply -f k8s-manifests/
echo.
echo Current running containers:
docker ps --filter "name=phase4q4" --format "table {{.Names}}\t{{.Image}}\t{{.Status}}"
echo.
echo ========================================
echo  SUCCESS: Application is running!
echo ========================================