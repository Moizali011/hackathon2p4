# Complete Docker and Kubernetes Deployment Guide

## Overview
This guide provides a complete solution to deploy your Todo Chatbot application to Kubernetes using Docker images and manifests. The application consists of a Next.js frontend, FastAPI backend, and PostgreSQL database.

## Current Status
Your application is currently running successfully with Docker Compose:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- Database: localhost:5432

## Kubernetes Deployment Files

The following Kubernetes manifests have been created in the `k8s-manifests/` directory:

1. `01-namespace.yaml` - Creates the todo-app namespace
2. `02-secrets.yaml` - Contains database credentials and JWT secret
3. `03-postgres-pvc.yaml` - Persistent volume claim for PostgreSQL
4. `04-postgres-deployment.yaml` - PostgreSQL deployment
5. `05-postgres-service.yaml` - PostgreSQL service
6. `06-backend-deployment.yaml` - FastAPI backend deployment
7. `07-backend-service.yaml` - Backend service
8. `08-frontend-deployment.yaml` - Next.js frontend deployment
9. `09-frontend-service.yaml` - Frontend service (LoadBalancer type)

## Deployment Steps

### Prerequisites
1. Docker and kubectl installed
2. Docker images built: `todo-backend:latest` and `todo-frontend:latest`
3. Kubernetes cluster running (Minikube, kind, or Docker Desktop with Kubernetes)

### Step 1: Build Docker Images
```bash
# From the project root directory
docker build ./backend -t todo-backend:latest
docker build ./frontend -t todo-frontend:latest
```

### Step 2: Choose Your Kubernetes Platform

#### Option A: Docker Desktop with Kubernetes
1. Enable Kubernetes in Docker Desktop settings
2. Run the deployment script

#### Option B: Minikube
```bash
# Start Minikube (ensure virtualization is enabled in BIOS)
minikube start

# Set Docker environment to Minikube
eval $(minikube docker-env)  # Linux/Mac
# or
minikube docker-env | Invoke-Expression  # Windows PowerShell

# Build images in Minikube context
docker build ./backend -t todo-backend:latest
docker build ./frontend -t todo-frontend:latest
```

#### Option C: kind (Kubernetes in Docker) - Recommended for Windows
```bash
# Install kind (if not installed)
# On Windows with Chocolatey: choco install kind
# Or download from: https://kind.sigs.k8s.io/docs/user/quick-start/#installation

# Create a kind cluster
kind create cluster --name todo-cluster

# Build and load images into kind
docker build ./backend -t todo-backend:latest
docker build ./frontend -t todo-frontend:latest
kind load docker-image todo-backend:latest --name todo-cluster
kind load docker-image todo-frontend:latest --name todo-cluster
```

### Step 3: Deploy to Kubernetes
```bash
# Navigate to the manifests directory
cd k8s-manifests

# Run the deployment script (Linux/Mac)
chmod +x deploy.sh
./deploy.sh

# Or run the PowerShell script (Windows)
powershell -ExecutionPolicy Bypass -File deploy.ps1
```

### Step 4: Verify Deployment
```bash
# Check pods status
kubectl get pods -n todo-app

# Check services
kubectl get svc -n todo-app

# Check deployment status
kubectl get deployments -n todo-app
```

### Step 5: Access the Application
```bash
# Get the frontend service URL
kubectl get svc frontend-service -n todo-app

# If using Minikube
minikube service frontend-service -n todo-app

# If using kind, port forward
kubectl port-forward service/frontend-service -n todo-app 3000:3000
```

## Alternative: Direct Manifest Application
Instead of using the script, you can apply manifests individually:
```bash
kubectl apply -f 01-namespace.yaml
kubectl apply -f 02-secrets.yaml
kubectl apply -f 03-postgres-pvc.yaml
kubectl apply -f 04-postgres-deployment.yaml
kubectl apply -f 05-postgres-service.yaml
kubectl wait --for=condition=ready pod -l app=postgres -n todo-app --timeout=300s
kubectl apply -f 06-backend-deployment.yaml
kubectl apply -f 07-backend-service.yaml
kubectl wait --for=condition=ready pod -l app=backend -n todo-app --timeout=300s
kubectl apply -f 08-frontend-deployment.yaml
kubectl apply -f 09-frontend-service.yaml
kubectl wait --for=condition=ready pod -l app=frontend -n todo-app --timeout=300s
```

## Troubleshooting
Refer to `TROUBLESHOOTING.md` for common issues and solutions.

## Clean Up
To remove the deployment:
```bash
kubectl delete namespace todo-app
```

## Additional Notes
- The deployment uses a LoadBalancer service for the frontend which will work with cloud providers
- For local development, you may want to change the frontend service type to NodePort
- Database persistence is ensured through the PersistentVolumeClaim
- Secrets are stored in base64 encoded format (not encrypted, suitable for development only)