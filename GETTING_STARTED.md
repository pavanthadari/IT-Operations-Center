# 🚀 Getting Started - IT Operations Center

## Welcome! 👋

You've successfully set up the **IT Operations Center** - a professional, full-stack IT management dashboard. This guide will get you up and running in minutes.

---

## ⚡ Quick Start (5 minutes)

### Prerequisites
- Docker & Docker Compose installed
- Git (for cloning)

### Step 1: Navigate to Project
```bash
cd it-ops-dashboard
```

### Step 2: Run Setup Script
```bash
./setup.sh
```

The script will:
- ✅ Check Docker installation
- ✅ Create environment files
- ✅ Build and start containers
- ✅ Verify all services are running

### Step 3: Access the Application
Open your browser:
- **Dashboard**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs

---

## 🎯 What You Get

### Frontend Dashboard (http://localhost:3000)
- 📊 Real-time KPI statistics
- 🎫 Support ticket management
- 📈 Analytics and charts
- 👥 User management
- 🚨 Active alerts display

### Backend API (http://localhost:8000)
- 📝 RESTful endpoints for tickets, users, and metrics
- 📚 Auto-generated Swagger documentation
- 🔐 JWT authentication ready
- 🗄️ PostgreSQL database
- 🏥 Health check endpoint

---

## 📁 Project Structure

```
it-ops-dashboard/
├── backend/          → FastAPI application
├── frontend/         → React TypeScript app
├── docs/             → Complete documentation
├── docker-compose.yml → Multi-container setup
└── setup.sh          → Quick start script
```

**Key Files:**
- `PROJECT_SUMMARY.md` - Complete overview
- `docs/SETUP.md` - Detailed setup instructions
- `docs/ARCHITECTURE.md` - System design
- `docs/API.md` - API reference

---

## 🔧 Manual Setup (Without Docker)

### Backend Setup

```bash
# 1. Navigate to backend
cd backend

# 2. Create virtual environment
python3 -m venv venv
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Create .env file
cp .env.example .env

# 5. Start server (requires PostgreSQL running)
python -m uvicorn app.main:app --reload
```

Backend runs on: `http://localhost:8000`

### Frontend Setup

```bash
# 1. Navigate to frontend
cd frontend

# 2. Install dependencies
npm install

# 3. Create .env file
cp .env.example .env

# 4. Start development server
npm start
```

Frontend runs on: `http://localhost:3000`

---

## 🗄️ Database Setup (Manual)

### Option A: Local PostgreSQL

**macOS:**
```bash
brew install postgresql@15
brew services start postgresql@15
createdb it_ops_center
```

**Linux:**
```bash
sudo apt-get install postgresql
sudo -u postgres createdb it_ops_center
```

### Option B: Docker PostgreSQL

```bash
docker run --name it-ops-postgres \
  -e POSTGRES_DB=it_ops_center \
  -e POSTGRES_USER=ops_user \
  -e POSTGRES_PASSWORD=ops_password \
  -p 5432:5432 \
  -d postgres:15-alpine
```

---

## 📡 API Quick Reference

### Dashboard Stats
```bash
curl http://localhost:8000/api/dashboard/stats
```

### Create a Ticket
```bash
curl -X POST http://localhost:8000/api/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Network Issue",
    "description": "VPN not working",
    "priority": "high",
    "category": "network"
  }'
```

### Get All Tickets
```bash
curl http://localhost:8000/api/tickets?limit=10
```

### View Interactive Docs
Open: http://localhost:8000/docs

---

## 🎨 Frontend Features

### Dashboard Components
- **KPI Cards** - Open tickets, resolution time, SLA compliance
- **Charts** - Resolution trends, tickets by category
- **Tickets Table** - Sortable, filterable ticket list
- **Alerts Widget** - Active system alerts
- **Navigation** - Sidebar and top navbar

### Built With
- React 18 + TypeScript
- Tailwind CSS (responsive design)
- Recharts (data visualization)
- Lucide Icons (beautiful icons)
- Axios (API client)

---

## 🔌 Backend Features

### FastAPI Routes
```
/api/dashboard/stats    → GET dashboard statistics
/api/dashboard/alerts   → GET active alerts
/api/tickets            → GET, POST tickets (CRUD)
/api/users              → GET, POST users (CRUD)
/health                 → GET health status
/docs                   → Swagger documentation
```

### Database Models
- **Ticket** - Support tickets with SLA tracking
- **User** - User accounts with roles
- **Alert** - System alerts and notifications
- **SystemMetric** - Performance metrics
- **AuditLog** - Change audit trail

---

## 🔒 Security

- ✅ JWT authentication ready
- ✅ Password hashing (bcrypt)
- ✅ CORS configured
- ✅ SQL injection protected (SQLAlchemy ORM)
- ✅ Input validation (Pydantic)
- ✅ Environment variables for secrets

---

## 🛑 Common Issues & Solutions

### "Port 8000 already in use"
```bash
# Find process
lsof -i :8000
# Kill it
kill -9 <PID>
```

### "Port 3000 already in use"
```bash
lsof -i :3000
kill -9 <PID>
```

### "Cannot connect to database"
- Ensure PostgreSQL is running
- Check `DATABASE_URL` in `backend/.env`
- Verify credentials match

### "Frontend cannot reach backend"
- Ensure backend is running on port 8000
- Check `REACT_APP_API_URL` in `frontend/.env`
- Check browser console for CORS errors

### "Docker permission denied"
```bash
# Add user to docker group (macOS/Linux)
sudo usermod -aG docker $USER
newgrp docker
```

---

## 📚 Documentation

### Read These First
1. **PROJECT_SUMMARY.md** - Overview of what was built
2. **docs/SETUP.md** - Detailed setup for any scenario
3. **docs/API.md** - All API endpoints and examples
4. **docs/ARCHITECTURE.md** - System design and flow

---

## 💡 Next Steps

### To Customize Dashboard
Edit: `frontend/src/App.tsx`

### To Add API Endpoints
Edit: `backend/app/routes/*.py`

### To Modify Database
Edit: `backend/app/models/__init__.py`

### To Add Components
Create: `frontend/src/components/*.tsx`

---

## 🚢 Deployment Options

### Free Tier Services

**Frontend (Vercel)**
- Connect GitHub repo
- Auto-deploys on push
- Free tier available

**Backend (Render.com)**
- Create Web Service
- Connect GitHub repo
- Connect PostgreSQL database
- Free tier available

**Database (Render.com PostgreSQL)**
- Fully managed PostgreSQL
- Free tier available

### Enterprise Options
- AWS (ECS, Lambda, EC2)
- Azure (App Service, Container Instances)
- GCP (Cloud Run, Compute Engine)
- Heroku (Heroku Postgres)

---

## 🎓 Learning Path

1. **Week 1** - Explore dashboard, understand data flow
2. **Week 2** - Modify components, customize UI
3. **Week 3** - Add new API endpoints, expand features
4. **Week 4** - Deploy to production

---

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/my-feature`
2. Make changes
3. Test thoroughly
4. Push and create pull request

---

## 📞 Support & Resources

### Documentation
- 📖 `docs/SETUP.md` - Setup troubleshooting
- 🏗️ `docs/ARCHITECTURE.md` - Technical design
- 🔌 `docs/API.md` - API complete reference

### External Resources
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

### Tools
- **API Testing**: http://localhost:8000/docs (Swagger UI)
- **Database**: PostgreSQL with admin tools
- **Frontend Inspector**: Browser DevTools

---

## ✨ Features Demo

### 1. View Dashboard
http://localhost:3000 → See real-time KPIs

### 2. Test API
http://localhost:8000/docs → Interactive API testing

### 3. View Logs
```bash
docker-compose logs -f
```

### 4. Access Database
```bash
psql -U ops_user -d it_ops_center -h localhost
```

---

## 🎯 Project Status

✅ **Development Ready**
- Full-stack application complete
- All core features implemented
- Documentation comprehensive
- Docker configured
- Ready for customization

---

## 📝 Quick Commands

| Command | Purpose |
|---------|---------|
| `docker-compose up` | Start all services |
| `docker-compose down` | Stop all services |
| `docker-compose logs -f` | View logs |
| `npm start` | Frontend dev server |
| `python -m uvicorn app.main:app --reload` | Backend dev server |
| `curl http://localhost:8000/health` | Check backend health |

---

## 🎉 You're All Set!

Your IT Operations Center is ready to use and customize.

**Start by:**
1. Opening http://localhost:3000
2. Exploring the dashboard
3. Creating test tickets
4. Reading the documentation
5. Customizing for your needs

**Questions?** Check the documentation or review the code comments.

---

**Happy Coding! 🚀**

*Last Updated: June 17, 2026*
*Version: 1.0.0*
