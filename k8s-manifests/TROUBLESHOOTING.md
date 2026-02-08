# Troubleshooting Guide for Kubernetes Deployment

## Common Issues and Solutions

### 1. Minikube not starting due to virtualization issues
**Problem:** `VT-X/AMD-v not enabled`
**Solution:**
- Enable virtualization in BIOS settings
- Or use Docker Desktop with Kubernetes enabled
- Or use kind (Kubernetes in Docker) as an alternative

### 2. ImagePullBackOff
**Problem:** Pods stuck in "ImagePullBackOff" state
**Solution:**
- Ensure images are built locally: `docker build -t <image-name> .`
- For Minikube: `minikube image load <image-name>`
- For kind: Images are automatically available in the cluster

### 3. Database connection issues
**Problem:** Backend can't connect to PostgreSQL
**Solution:**
- Check if PostgreSQL pod is running: `kubectl get pods -n todo-app`
- Check logs: `kubectl logs deployment/postgres -n todo-app`
- Verify environment variables and service names match

### 4. Services not accessible
**Problem:** Can't access the application
**Solution:**
- Check service status: `kubectl get svc -n todo-app`
- For LoadBalancer services on local clusters, use: `minikube service <service-name> --url`
- For kind, use port forwarding: `kubectl port-forward`

### 5. Secret decoding issues
**Problem:** Invalid secret values
**Solution:**
- Encode values correctly: `echo -n 'value' | base64`
- Decode to verify: `echo '<base64-value>' | base64 -d`

## Useful Commands

### Check deployment status:
```bash
kubectl get pods -n todo-app
kubectl get svc -n todo-app
kubectl get deployments -n todo-app
```

### View logs:
```bash
kubectl logs deployment/postgres -n todo-app
kubectl logs deployment/backend -n todo-app
kubectl logs deployment/frontend -n todo-app
```

### Port forward for local access:
```bash
kubectl port-forward service/frontend-service -n todo-app 3000:3000
kubectl port-forward service/backend-service -n todo-app 8000:3000
```

### Delete and redeploy:
```bash
kubectl delete namespace todo-app
# Then rerun deployment script
```

### Get service access URL:
```bash
minikube service frontend-service -n todo-app --url
```