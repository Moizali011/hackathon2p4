---
id: "002"
title: "Helm Chart Creation"
stage: "general"
date_iso: "2026-02-02"
model: "claude-opus-4-5-20251101"
feature: "none"
branch: "master"
user: "HC"
command: "manual creation of Dockerfiles and Helm chart"
labels: ["helm", "kubernetes", "docker", "deployment"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml: |
  - "frontend/Dockerfile"
  - "backend/Dockerfile"
  - "k8s/Chart.yaml"
  - "k8s/values.yaml"
  - "k8s/templates/frontend-deployment.yaml"
  - "k8s/templates/frontend-service.yaml"
  - "k8s/templates/backend-deployment.yaml"
  - "k8s/templates/backend-service.yaml"
  - "k8s/templates/database-deployment.yaml"
  - "k8s/templates/NOTES.txt"
tests_yaml: |
  - "No specific tests created yet, but the foundation is laid for testing"
---

# Helm Chart Creation

## Prompt

Create Dockerfiles for:
  1) Frontend
  2) Backend
- Create Helm chart structure:
  - Chart.yaml
  - values.yaml
  - templates/deployment.yaml
  - templates/service.yaml
- Frontend:
  - Port: 3000
  - Replicas: 2
- Backend:
  - Port: 8000
  - Replicas: 1
- Frontend exposed via NodePort.
- Backend exposed via ClusterIP.
- Image names:
  - todo-frontend:latest
  - todo-backend:latest

## Response

Successfully created Dockerfiles for both frontend and backend applications, along with a complete Helm chart structure for Kubernetes deployment. The implementation includes:

1. Frontend Dockerfile configured to build and run the Next.js application on port 3000
2. Backend Dockerfile configured to run the Node.js application on port 8000
3. Complete Helm chart with:
   - Chart.yaml defining the chart metadata
   - values.yaml with configurable parameters for both frontend and backend
   - Separate deployment and service templates for frontend (NodePort) and backend (ClusterIP)
   - Database deployment with PostgreSQL
   - NOTES.txt with installation instructions

The Helm chart is parameterized to allow easy customization of replica counts, image names, ports, and resource allocations. Both applications are configured with appropriate resource limits and requests, and the frontend is set to run with 2 replicas while the backend runs with 1 replica as specified.