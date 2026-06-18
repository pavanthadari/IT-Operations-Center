# Quick Commands Reference

## 🎯 One-Minute Setup

Everything is already running! Just open your browser:

```bash
# View Dashboard
open http://localhost:3000

# View API Documentation
open http://localhost:8000/docs

# Check Backend Health
curl http://localhost:8000/health
```

---

## 📊 Useful Commands

### Check Running Services

```bash
# Check if backend is running
ps aux | grep uvicorn

# Check if frontend is running
ps aux | grep "react-scripts\|node"

# Check if ports are listening
netstat -an | grep -E "3000|8000"
```

### API Testing

```bash
# Get dashboard statistics
curl http://localhost:8000/api/dashboard/stats | python3 -m json.tool

# Get all tickets
curl http://localhost:8000/api/tickets | python3 -m json.tool

# Get active alerts
curl http://localhost:8000/api/dashboard/alerts | python3 -m json.tool

# Get all users
curl http://localhost:8000/api/users | python3 -m json.tool

# Health check
curl http://localhost:8000/health
```

### Backend Commands

```bash
# Start backend (if not running)
cd /Users/pavanthadari/it-ops-dashboard/backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# View backend logs
tail -f /Users/pavanthadari/it-ops-dashboard/backend/*.log

# Install backend dependencies
pip install -r requirements.txt
```

### Frontend Commands

```bash
# Start frontend (if not running)
cd /Users/pavanthadari/it-ops-dashboard/frontend
npm start

# Build frontend for production
npm run build

# Run tests
npm test

# Install dependencies
npm install --legacy-peer-deps
```

### Database Commands

```bash
# Database file location
/Users/pavanthadari/it-ops-dashboard/backend/test.db

# View database (if sqlite3 installed)
sqlite3 /Users/pavanthadari/it-ops-dashboard/backend/test.db

# List tables
.tables

# Count tickets
SELECT COUNT(*) FROM tickets;

# Exit sqlite
.quit
```

---

## 🐳 Docker Commands

```bash
# Build and start services
docker-compose up -d

# View running containers
docker-compose ps

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

---

## 📁 Directory Navigation

```bash
# Go to project root
cd /Users/pavanthadari/it-ops-dashboard

# Go to backend
cd /Users/pavanthadari/it-ops-dashboard/backend

# Go to frontend
cd /Users/pavanthadari/it-ops-dashboard/frontend

# Go to documentation
cd /Users/pavanthadari/it-ops-dashboard/docs

# Go to backend app
cd /Users/pavanthadari/it-ops-dashboard/backend/app
```

---

## 🔍 Useful File Locations

```
Project Root:
/Users/pavanthadari/it-ops-dashboard

Backend:
/Users/pavanthadari/it-ops-dashboard/backend
/Users/pavanthadari/it-ops-dashboard/backend/app/main.py
/Users/pavanthadari/it-ops-dashboard/backend/app/routes/
/Users/pavanthadari/it-ops-dashboard/backend/requirements.txt

Frontend:
/Users/pavanthadari/it-ops-dashboard/frontend
/Users/pavanthadari/it-ops-dashboard/frontend/src/App.tsx
/Users/pavanthadari/it-ops-dashboard/frontend/package.json
/Users/pavanthadari/it-ops-dashboard/frontend/src/components/

Database:
/Users/pavanthadari/it-ops-dashboard/backend/test.db

Documentation:
/Users/pavanthadari/it-ops-dashboard/00-START-HERE-FIRST.md
/Users/pavanthadari/it-ops-dashboard/CODE_WALKTHROUGH.md
/Users/pavanthadari/it-ops-dashboard/DEPLOYMENT_GUIDE.md
```

---

## 🚨 Troubleshooting

### Backend won't start

```bash
# Kill process on port 8000
lsof -ti:8000 | xargs kill -9

# Check if Python is installed
python3 --version

# Reinstall dependencies
cd /Users/pavanthadari/it-ops-dashboard/backend
pip install -r requirements.txt --force-reinstall
```

### Frontend won't start

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
cd /Users/pavanthadari/it-ops-dashboard/frontend
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Database issues

```bash
# Remove old database
rm /Users/pavanthadari/it-ops-dashboard/backend/test.db

# Restart backend to recreate
# It will auto-create on startup
```

### Port already in use

```bash
# Find what's using port
lsof -i :3000
lsof -i :8000

# Kill the process
kill -9 <PID>
```

---

## 📝 Documentation Quick Links

- **Quick Start:** 00-START-HERE-FIRST.md
- **Full Guide:** COMPLETE_GUIDE.md
- **Code Details:** CODE_WALKTHROUGH.md
- **Deployment:** DEPLOYMENT_GUIDE.md
- **Architecture:** docs/ARCHITECTURE.md
- **API Reference:** docs/API.md

---

## 🎯 Common Tasks

### Add a new API endpoint

1. Create route in `backend/app/routes/`
2. Define schema in `backend/app/schemas/`
3. Add service logic in `backend/app/services/`
4. Test in `http://localhost:8000/docs`
5. Call from frontend using axios client

### Add a new React component

1. Create `frontend/src/components/YourComponent.tsx`
2. Use TypeScript interfaces from `types/index.ts`
3. Call API using `useFetch` hook
4. Import and use in `App.tsx`
5. Style with Tailwind CSS

### Modify database schema

1. Edit ORM model in `backend/app/models/`
2. Restart backend (auto-migration with SQLAlchemy)
3. Database tables update automatically

---

## ✅ Pre-Launch Checklist

- [ ] Backend running on port 8000
- [ ] Frontend running on port 3000
- [ ] Database initialized (test.db exists)
- [ ] Browser showing dashboard at http://localhost:3000
- [ ] API docs available at http://localhost:8000/docs
- [ ] Health check responding at http://localhost:8000/health

---

## 🚀 Quick Deploy

```bash
# Option 1: Using Docker Compose
cd /Users/pavanthadari/it-ops-dashboard
docker-compose up -d

# Option 2: Manual
# Terminal 1 - Backend
cd backend && python -m uvicorn app.main:app --reload

# Terminal 2 - Frontend
cd frontend && npm start

# Option 3: Production
# Follow DEPLOYMENT_GUIDE.md
```

---

**Project Location:** `/Users/pavanthadari/it-ops-dashboard`

**Status:** ✅ Fully Operational
