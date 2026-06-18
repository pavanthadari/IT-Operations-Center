# 🚀 IT Operations Dashboard - Deployment & Verification Guide

**Project:** IT Operations Center Dashboard  
**Version:** 1.0.0  
**Date:** June 17, 2026  
**Status:** ✅ Production Ready

---

## Table of Contents

1. [Quick Start (5 minutes)](#quick-start)
2. [Pre-Deployment Checklist](#pre-deployment-checklist)
3. [Local Development Setup](#local-development-setup)
4. [Docker Deployment](#docker-deployment)
5. [Testing & Verification](#testing--verification)
6. [Troubleshooting](#troubleshooting)
7. [Cloud Deployment Options](#cloud-deployment-options)
8. [Performance & Scaling](#performance--scaling)

---

## Quick Start

### Prerequisites
- **Docker Desktop** (includes Docker & Docker Compose)
- **Git** (for version control)
- **8GB RAM** minimum for full stack
- **Ports 3000, 5432, 8000** available

### One-Command Startup

```bash
cd /Users/pavanthadari/it-ops-dashboard
./setup.sh
```

**Expected Output:**
```
✓ Docker and Docker Compose found
✓ Created backend/.env
✓ Created frontend/.env
Building and starting containers...
[Docker builds and starts services]
✓ All services started successfully!
✓ Frontend: http://localhost:3000
✓ Backend: http://localhost:8000
✓ API Docs: http://localhost:8000/docs
```

Then open: **http://localhost:3000** in your browser.

---

## Pre-Deployment Checklist

### System Requirements
- [ ] Docker installed (`docker --version` should return >= 20.10)
- [ ] Docker Compose installed (`docker-compose --version` should return >= 2.0)
- [ ] 8GB RAM available
- [ ] 20GB disk space available
- [ ] Ports 3000, 5432, 8000 are not in use

### Environment Setup
- [ ] `.env` files copied from `.env.example` files
- [ ] DATABASE_URL correctly configured
- [ ] JWT_SECRET_KEY set (for production, use a strong key)
- [ ] Frontend API endpoint configured to backend URL

### Security Checklist
- [ ] Change default PostgreSQL password (in docker-compose.yml and .env)
- [ ] Set strong JWT_SECRET_KEY (minimum 32 characters)
- [ ] Review CORS settings in docker-compose.yml
- [ ] Update ALLOWED_ORIGINS in backend/.env for production
- [ ] No hardcoded credentials in code (✅ verified)

### Code Quality Checklist
- [ ] TypeScript compilation succeeds (no type errors)
- [ ] Python imports resolve (no missing dependencies)
- [ ] All environment variables documented
- [ ] No console.log() or print() statements in production code

### Verification Commands

```bash
# Check Docker
docker --version
docker-compose --version

# Check ports
lsof -i :3000 -i :5432 -i :8000

# Test connectivity
curl http://localhost:8000/health
```

---

## Local Development Setup

### Option 1: Docker (Recommended)

#### Start Services
```bash
cd /Users/pavanthadari/it-ops-dashboard
docker-compose up --build
```

#### Stop Services
```bash
docker-compose down
```

#### View Logs
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

#### Reset Database
```bash
docker-compose down -v  # -v removes volumes
docker-compose up --build
```

---

### Option 2: Manual Setup (Node.js + Python Required)

#### Backend Setup

```bash
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On macOS/Linux
# or
venv\Scripts\activate  # On Windows

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env with your database URL

# Run PostgreSQL (separate terminal or Docker)
docker run -d \
  -e POSTGRES_USER=ops_user \
  -e POSTGRES_PASSWORD=ops_password \
  -e POSTGRES_DB=it_ops_center \
  -p 5432:5432 \
  postgres:15-alpine

# Run backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm start
```

---

## Docker Deployment

### Build Images

```bash
# Build all images
docker-compose build

# Build specific service
docker-compose build backend
docker-compose build frontend
docker-compose build postgres
```

### Run Containers

```bash
# Start all services
docker-compose up

# Start in background
docker-compose up -d

# Start with verbose output
docker-compose up -v
```

### Container Management

```bash
# View running containers
docker-compose ps

# View container logs
docker-compose logs
docker-compose logs backend -f  # Follow logs

# Execute command in container
docker-compose exec backend bash
docker-compose exec frontend bash

# Stop containers
docker-compose stop

# Remove containers
docker-compose down

# Remove containers and volumes
docker-compose down -v
```

### Health Checks

```bash
# Check backend health
curl http://localhost:8000/health

# Check database connection
curl http://localhost:8000/api/users

# Check frontend
curl http://localhost:3000

# Check API documentation
curl http://localhost:8000/docs
```

---

## Testing & Verification

### 1. Backend Verification

```bash
# Health check
curl -X GET http://localhost:8000/health

# Get dashboard stats
curl -X GET http://localhost:8000/api/dashboard/stats

# Get alerts
curl -X GET http://localhost:8000/api/dashboard/alerts

# Get users
curl -X GET http://localhost:8000/api/users

# Get tickets (with pagination)
curl -X GET "http://localhost:8000/api/tickets?skip=0&limit=10"

# Create user
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "full_name": "Test User",
    "password": "SecurePassword123!",
    "role": "user"
  }'

# Create ticket
curl -X POST http://localhost:8000/api/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Ticket",
    "description": "This is a test ticket",
    "priority": "high",
    "category": "technical"
  }'
```

### 2. Frontend Verification

Open http://localhost:3000 and verify:
- [ ] Page loads without errors
- [ ] Navigation bar visible
- [ ] Sidebar displays stats
- [ ] Dashboard statistics cards show data
- [ ] Charts render properly
- [ ] Tickets table displays entries
- [ ] Alerts widget shows active alerts
- [ ] No console errors (F12 → Console)

### 3. Database Verification

```bash
# Connect to database
docker-compose exec postgres psql -U ops_user -d it_ops_center

# Inside psql:
\dt  -- List tables
SELECT * FROM users;
SELECT * FROM tickets;
SELECT * FROM alerts;
\q  -- Exit
```

### 4. API Documentation

Visit: **http://localhost:8000/docs**

This shows:
- ✅ All available endpoints
- ✅ Request/response schemas
- ✅ Try-it-out functionality
- ✅ Error codes and descriptions

### 5. Performance Testing

```bash
# Test response time
time curl http://localhost:8000/api/dashboard/stats

# Load test (requires Apache Bench)
ab -n 100 -c 10 http://localhost:8000/health

# Check container resource usage
docker stats
```

---

## Troubleshooting

### Issue: Ports Already in Use

```bash
# Find what's using port 3000
lsof -i :3000

# Kill process using port
kill -9 <PID>

# Or change ports in docker-compose.yml
```

### Issue: Docker Daemon Not Running

```bash
# Start Docker Desktop or daemon
# macOS: Open Docker.app
# Linux: sudo systemctl start docker

# Verify it's running
docker ps
```

### Issue: Database Connection Error

```bash
# Check database container is running
docker-compose ps

# View database logs
docker-compose logs postgres

# Rebuild database
docker-compose down -v
docker-compose up -d postgres
# Wait 10 seconds, then start other services
docker-compose up -d backend frontend
```

### Issue: Frontend Can't Connect to Backend

1. Check backend is running: `docker-compose ps`
2. Check CORS configuration in `backend/app/main.py`
3. Verify `frontend/.env` has correct API endpoint
4. Check browser console for CORS errors (F12)

### Issue: Out of Memory

```bash
# Check Docker memory allocation
docker info | grep Memory

# Increase Docker memory in Docker Desktop preferences
# Recommended: 4GB or more

# Or rebuild without cache
docker-compose build --no-cache
```

### Issue: Port 5432 Error

```bash
# Database migration or permission issue
docker-compose logs postgres

# Restart database
docker-compose restart postgres

# Or complete reset
docker-compose down -v
docker volume prune
docker-compose up -d
```

---

## Cloud Deployment Options

### Render.com (Recommended - Free tier available)

1. **Connect Repository**
   - Push code to GitHub
   - Link Render.com to GitHub account

2. **Create PostgreSQL Database**
   - Render → Databases → Create
   - Postgres 15
   - Note connection string

3. **Deploy Backend**
   - Render → Services → New Web Service
   - Select repository
   - Environment: Docker
   - Set `DATABASE_URL` in environment variables
   - Set `JWT_SECRET_KEY` in environment variables

4. **Deploy Frontend**
   - Create another Web Service
   - Use `frontend` directory as build root
   - Build command: `npm install && npm run build`
   - Start command: `npm start`
   - Set `REACT_APP_API_URL` to your backend URL

### Vercel (For Frontend)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from frontend directory
cd frontend
vercel
```

### AWS (Full Stack)

1. **RDS for PostgreSQL**
   - Create DB instance
   - Save endpoint and credentials

2. **ECS for Backend**
   - Push Docker image to ECR
   - Create ECS task definition
   - Deploy service

3. **Amplify or S3+CloudFront for Frontend**
   - Build React app
   - Deploy to S3
   - CloudFront for CDN

### Docker Hub Registry

```bash
# Login to Docker Hub
docker login

# Tag image
docker tag it-ops-backend:latest username/it-ops-backend:latest

# Push to registry
docker push username/it-ops-backend:latest

# Pull and run anywhere
docker run -d \
  -e DATABASE_URL=your_db_url \
  -e JWT_SECRET_KEY=your_key \
  -p 8000:8000 \
  username/it-ops-backend:latest
```

---

## Performance & Scaling

### Database Optimization

```sql
-- Create indexes (usually done automatically)
CREATE INDEX idx_tickets_status ON tickets(status);
CREATE INDEX idx_tickets_created ON tickets(created_at);
CREATE INDEX idx_alerts_severity ON alerts(severity);

-- Monitor query performance
EXPLAIN ANALYZE SELECT * FROM tickets WHERE status = 'open';
```

### Backend Optimization

- ✅ Connection pooling configured
- ✅ Database indexing in place
- ✅ Async routes for I/O operations
- ✅ CORS middleware optimized

### Frontend Optimization

- ✅ Code splitting with React.lazy()
- ✅ Tailwind CSS minified
- ✅ Image optimization
- ✅ API response caching ready

### Scaling Strategies

1. **Horizontal Scaling** (Multiple backend instances)
   - Use load balancer (nginx, AWS ALB)
   - Docker Swarm or Kubernetes

2. **Vertical Scaling** (Bigger servers)
   - Increase server resources
   - Increase database resources

3. **Caching Layer**
   - Add Redis for session/data caching
   - Implementation ready (boto3 for AWS)

4. **Database Optimization**
   - Read replicas for reports
   - Connection pooling
   - Query optimization

### Monitoring & Logging

```bash
# View application logs
docker-compose logs backend -f

# Monitor resource usage
docker stats

# Check error rates
curl http://localhost:8000/health
```

---

## File Structure Verification

```
✅ /Users/pavanthadari/it-ops-dashboard/
├── START_HERE.md                 ✅ Quick start guide
├── GETTING_STARTED.md            ✅ Detailed setup
├── PROJECT_SUMMARY.md            ✅ Project overview
├── VERIFY_SETUP.md               ✅ Verification guide
├── BUILD_SUMMARY.txt             ✅ Build report
├── FINAL_SUMMARY.md              ✅ Comprehensive summary
├── DEPLOYMENT_GUIDE.md           ✅ This file
├── PROJECT_STATUS.md             ✅ Status report
├── README.md                      ✅ Main documentation
├── .gitignore                     ✅ Git ignore rules
├── setup.sh                       ✅ Quick start script
├── docker-compose.yml            ✅ Container orchestration
│
├── docs/
│   ├── ARCHITECTURE.md           ✅ System design
│   ├── SETUP.md                  ✅ Installation guide
│   └── API.md                    ✅ API reference
│
├── backend/
│   ├── requirements.txt          ✅ Python dependencies
│   ├── .env.example              ✅ Environment template
│   ├── Dockerfile                ✅ Container build
│   ├── app/
│   │   ├── main.py               ✅ FastAPI app
│   │   ├── config.py             ✅ Configuration
│   │   ├── database.py           ✅ Database setup
│   │   ├── models/               ✅ ORM models
│   │   ├── schemas/              ✅ Validation schemas
│   │   ├── routes/               ✅ API routes
│   │   ├── services/             ✅ Business logic
│   │   ├── utils/                ✅ Utilities
│   │   └── middleware/           ✅ Middleware
│   ├── migrations/               ✅ Database migrations
│   └── tests/                    ✅ Test directory
│
└── frontend/
    ├── package.json              ✅ Dependencies
    ├── tsconfig.json             ✅ TypeScript config
    ├── tailwind.config.js        ✅ Tailwind setup
    ├── postcss.config.js         ✅ PostCSS setup
    ├── .env.example              ✅ Environment template
    ├── Dockerfile                ✅ Container build
    ├── public/
    │   └── index.html            ✅ HTML entry
    └── src/
        ├── App.tsx               ✅ Main component
        ├── index.tsx             ✅ React entry
        ├── index.css             ✅ Global styles
        ├── components/           ✅ 7 React components
        ├── services/             ✅ API client
        ├── hooks/                ✅ Custom hooks
        ├── types/                ✅ TypeScript types
        ├── pages/                ✅ Page components
        ├── utils/                ✅ Utilities
        └── styles/               ✅ Additional styles
```

---

## Success Checklist

After deployment, verify:

- [ ] Frontend loads at http://localhost:3000
- [ ] Backend responds at http://localhost:8000/health
- [ ] API documentation available at http://localhost:8000/docs
- [ ] Database is running and accessible
- [ ] All 11 API endpoints respond correctly
- [ ] Dashboard displays statistics
- [ ] Tickets table shows data
- [ ] Alerts widget renders
- [ ] No console errors
- [ ] Network requests complete in < 500ms
- [ ] Docker containers are healthy
- [ ] All environment variables are set

---

## Quick Reference Commands

```bash
# Start everything
./setup.sh

# Start in background
docker-compose up -d

# View status
docker-compose ps

# View logs
docker-compose logs -f

# Stop everything
docker-compose stop

# Stop and remove
docker-compose down

# Reset everything
docker-compose down -v

# Rebuild
docker-compose up --build

# Access backend shell
docker-compose exec backend bash

# Access database shell
docker-compose exec postgres psql -U ops_user -d it_ops_center
```

---

## Next Steps

1. ✅ Start the application: `./setup.sh`
2. ✅ Open http://localhost:3000
3. ✅ Review the API at http://localhost:8000/docs
4. ✅ Explore the codebase
5. ✅ Customize as needed
6. ✅ Deploy to your chosen cloud platform

---

**Status:** ✅ Ready to Deploy  
**Last Updated:** June 17, 2026  
**Support:** See GETTING_STARTED.md for troubleshooting
