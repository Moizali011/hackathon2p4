#!/bin/bash

# Deployment script for Todo App to Kubernetes

echo "Starting deployment of Todo App to Kubernetes..."

# Apply all manifests in order
echo "Creating namespace..."
kubectl apply -f 01-namespace.yaml

echo "Applying secrets..."
kubectl apply -f 02-secrets.yaml

echo "Creating PVC for PostgreSQL..."
kubectl apply -f 03-postgres-pvc.yaml

echo "Deploying PostgreSQL..."
kubectl apply -f 04-postgres-deployment.yaml

echo "Creating PostgreSQL service..."
kubectl apply -f 05-postgres-service.yaml

echo "Deploying backend..."
kubectl apply -f 06-backend-deployment.yaml

echo "Creating backend service..."
kubectl apply -f 07-backend-service.yaml

echo "Deploying frontend..."
kubectl apply -f 08-frontend-deployment.yaml

echo "Creating frontend service..."
kubectl apply -f 09-frontend-service.yaml

echo "Waiting for deployments to be ready..."
kubectl rollout status deployment/postgres -n todo-app --timeout=300s
kubectl rollout status deployment/backend -n todo-app --timeout=300s
kubectl rollout status deployment/frontend -n todo-app --timeout=300s

echo "All deployments are ready!"

echo "Services:"
kubectl get svc -n todo-app

echo "Pods:"
kubectl get pods -n todo-app

echo "Deployment completed successfully!"