# MERN E-Commerce Starter

This is a minimal **MERN stack e-commerce starter project** with Docker and docker-compose.

## Features
- React frontend (with product listing)
- Node.js + Express backend (with MongoDB)
- MongoDB (as docker service)
- Docker Compose setup for local development
- GitHub Actions basic CI workflow

## Run Locally (Docker)
```bash
docker-compose up --build
```

- Frontend → http://localhost:3000
- Backend API → http://localhost:5000/api/products
- Seed products → http://localhost:5000/api/products/seed

## Deployment
- Docker images can be pushed to any registry (ECR, Docker Hub).
- Can be deployed on Kubernetes (EKS) using Helm charts.

## License
MIT License
