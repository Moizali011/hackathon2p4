# Todo Chatbot Deployment Documentation

## Directory Structure

```
├── backend/
│   ├── Dockerfile                   # Containerization instructions for backend
│   ├── requirements.txt             # Python dependencies for backend
│   ├── main.py                      # FastAPI application entry point
│   ├── models/                      # SQLModel database models
│   ├── schemas/                     # Pydantic schemas for API requests/responses
│   ├── database/                    # Database connection and session management
│   ├── auth/                        # Authentication and JWT utilities
│   ├── api/                         # API route definitions
│   ├── core/                        # Core application configurations
│   └── utils/                       # Utility functions
├── frontend/
│   ├── Dockerfile                   # Containerization instructions for frontend
│   ├── package.json                 # Node.js dependencies for frontend
│   ├── app/                         # Next.js App Router pages
│   ├── components/                  # Reusable components
│   └── ...
├── k8s/                             # Helm chart for Kubernetes deployment
│   ├── Chart.yaml                   # Helm chart metadata
│   ├── values.yaml                  # Default configuration values
│   └── templates/                   # Kubernetes manifest templates
│       ├── frontend-deployment.yaml # Frontend deployment configuration
│       ├── frontend-service.yaml    # Frontend service configuration (NodePort)
│       ├── backend-deployment.yaml  # Backend deployment configuration
│       ├── backend-service.yaml     # Backend service configuration (ClusterIP)
│       ├── database-deployment.yaml # Database deployment and service
│       └── NOTES.txt                # Helm installation notes
├── docker-compose.yml               # Local development environment
└── .env.example                     # Example environment variables
```

## File Descriptions

### Backend Files

**Dockerfile** (`backend/Dockerfile`)
- Defines how to containerize the Python FastAPI backend application
- Uses Python 3.11 slim image as base
- Installs system dependencies (gcc) and Python packages from requirements.txt
- Copies source code and exposes port 8000
- Starts the application using uvicorn server

**requirements.txt** (`backend/requirements.txt`)
- Lists all Python dependencies for the backend application
- Includes FastAPI, Uvicorn, SQLModel, database drivers, authentication libraries, etc.
- Specifies exact versions for reproducible builds

### Frontend Files

**Dockerfile** (`frontend/Dockerfile`)
- Defines how to containerize the Next.js frontend application
- Uses Node 18 Alpine image as base
- Installs dependencies, builds the application, and starts it
- Exposes port 3000 for the frontend

### Helm Chart Files

**Chart.yaml** (`k8s/Chart.yaml`)
- Contains metadata about the Helm chart
- Defines chart name, version, description, and type
- Includes appVersion for the application

**values.yaml** (`k8s/values.yaml`)
- Contains default configuration values for the entire application
- Configures replica counts, image repositories and tags
- Sets up service types and ports for frontend and backend
- Defines resource limits and requests
- Contains database configuration parameters

**Frontend Deployment** (`k8s/templates/frontend-deployment.yaml`)
- Defines how the frontend application should be deployed
- Sets up 2 replicas for high availability
- Configures the container image and resource requirements
- Defines container port mapping

**Frontend Service** (`k8s/templates/frontend-service.yaml`)
- Exposes the frontend application using NodePort service type
- Makes the frontend accessible from outside the cluster
- Maps external port to internal port 3000

**Backend Deployment** (`k8s/templates/backend-deployment.yaml`)
- Defines how the backend API should be deployed
- Sets up 1 replica for the backend
- Configures the container image and environment variables
- Sets up database connection parameters
- Defines container port mapping

**Backend Service** (`k8s/templates/backend-service.yaml`)
- Exposes the backend API using ClusterIP service type
- Makes the backend accessible within the cluster
- Maps port 8000 for internal communication

**Database Deployment** (`k8s/templates/database-deployment.yaml`)
- Sets up PostgreSQL database as part of the application
- Configures database credentials and storage
- Creates persistent volume for data persistence
- Exposes database on port 5432

**NOTES.txt** (`k8s/templates/NOTES.txt`)
- Provides installation instructions and tips after Helm installation
- Shows how to access the deployed services
- Contains commands for verifying the deployment

### Additional Files

**docker-compose.yml** (`docker-compose.yml`)
- Defines multi-container application for local development
- Orchestrates frontend, backend, and database services
- Sets up networking and environment variables
- Mounts volumes for development convenience

**.env.example** (`.env.example`)
- Provides example environment variables for configuration
- Lists required variables for database connection, JWT secrets, etc.
- Serves as template for creating actual .env file

## How Each File is Used

### During Development
1. Developers use `docker-compose.yml` to run the full application locally
2. Each service (frontend, backend, database) runs in its own container
3. Code changes are reflected immediately in development mode

### During Deployment
1. Dockerfiles are used to build container images for each service
2. Images are pushed to a container registry
3. Helm chart (`k8s/`) is used to deploy the application to Kubernetes
4. Values in `values.yaml` can be overridden for different environments
5. Kubernetes creates deployments and services as defined in the templates

### Configuration Management
- Environment-specific configurations are managed through Helm values
- Secrets are handled separately from configuration values
- Resource requirements can be adjusted based on load requirements
- Service types can be changed based on network requirements