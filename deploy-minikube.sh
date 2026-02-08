#!/bin/bash

# Script to deploy the application to Minikube with "minikube" in container names

echo "Starting deployment to Minikube..."

# Check if minikube is running
if ! minikube status &> /dev/null; then
    echo "Starting Minikube..."
    minikube start
fi

# Enable ingress addon if needed
minikube addons enable ingress

# Navigate to the k8s directory
cd k8s

# Build Docker images in minikube context
eval $(minikube docker-env)
echo "Building backend image..."
docker build ../backend -t todo-backend:latest
echo "Building frontend image..."
docker build ../frontend -t todo-frontend:latest

# Deploy to minikube using helm
echo "Deploying to Minikube..."
helm upgrade --install todo-chatbot . --set backend.image.tag=latest --set frontend.image.tag=latest

echo "Waiting for pods to be ready..."
kubectl wait --for=condition=ready pod -l app=todo-backend --timeout=180s
kubectl wait --for=condition=ready pod -l app=todo-frontend --timeout=180s
kubectl wait --for=condition=ready pod -l app=todo-postgres --timeout=180s

echo "Deployment completed!"
echo "Services:"
kubectl get svc

echo ""
echo "Pods:"
kubectl get pods

echo ""
echo "Minikube IP: $(minikube ip)"
echo "Frontend should be accessible at: http://$(minikube ip):30000 (NodePort)"