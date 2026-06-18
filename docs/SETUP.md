# Setup Guide - IT Operations Center

## Prerequisites

- **macOS/Linux/Windows** with terminal access
- **Docker & Docker Compose** (recommended for quick start)
- **Git** for cloning the repository
- **Python 3.11+** (if running without Docker)
- **Node.js 18+** (if running without Docker)

## Quick Start with Docker

### 1. Clone and Navigate
```bash
cd it-ops-dashboard
```

### 2. Start Services
```bash
docker-compose up --build
```

This will:
- Start PostgreSQL database
- Build and start FastAPI backend
- Build and start React frontend

### 3. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

---

## Manual Setup (Without Docker)

### Backend Setup

1. **Create Python virtual environment**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. **Install dependencies**
```bash
pip install -r requirements.txt
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Create database** (requires PostgreSQL running)
```bash
# Make sure PostgreSQL is running locally
# Update DATABASE_URL in .env if needed
```

5. **Run migrations** (if using Alembic)
```bash
alembic upgrade head
```

6. **Start backend server**
```bash
python -m uvicorn app.main:app --reload
```

Backend will be available at: `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env if needed
```

4. **Start development server**
```bash
npm start
```

Frontend will be available at: `http://localhost:3000`

---

## Database Setup

### Option 1: Using Docker (Easiest)
PostgreSQL will automatically start with `docker-compose up`

### Option 2: Local PostgreSQL
```bash
# macOS with Homebrew
brew install postgresql@15
brew services start postgresql@15

# Create database
createdb -U postgres it_ops_center

# Create user
psql -U postgres -c "CREATE USER ops_user WITH PASSWORD 'ops_password';"
psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE it_ops_center TO ops_user;"
```

### Option 3: Docker PostgreSQL only
```bash
docker run --name it-ops-postgres \
  -e POSTGRES_USER=ops_user \
  -e POSTGRES_PASSWORD=ops_password \
  -e POSTGRES_DB=it_ops_center \
  -p 5432:5432 \
  -d postgres:15-alpine
```

---

## Environment Configuration

### Backend (.env)
```env
DATABASE_URL=postgresql://ops_user:ops_password@localhost:5432/it_ops_center
JWT_SECRET_KEY=your-secret-key-change-this-in-production
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_REGION=us-east-1
ENV=development
DEBUG=true
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:8000
```

---

## API Testing

### Using Swagger UI
Navigate to: `http://localhost:8000/docs`

This provides interactive API documentation where you can:
- See all available endpoints
- Test endpoints directly
- View request/response schemas

### Using cURL
```bash
# Get dashboard stats
curl -X GET "http://localhost:8000/api/dashboard/stats" \
  -H "Content-Type: application/json"

# Create a ticket
curl -X POST "http://localhost:8000/api/tickets" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Network Issue",
    "description": "Network connectivity problem in office",
    "priority": "high",
    "category": "network"
  }'

# Get all tickets
curl -X GET "http://localhost:8000/api/tickets?skip=0&limit=10" \
  -H "Content-Type: application/json"
```

### Using Postman
1. Import API endpoints from http://localhost:8000/openapi.json
2. Create requests for testing
3. Save collections for later use

---

## Common Issues

### Issue: "Port 8000 already in use"
```bash
# Find process using port 8000
lsof -i :8000
# Kill the process
kill -9 <PID>
```

### Issue: "Port 3000 already in use"
```bash
lsof -i :3000
kill -9 <PID>
```

### Issue: Database connection error
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env is correct
- Verify PostgreSQL credentials

### Issue: Frontend cannot connect to backend
- Ensure backend is running on port 8000
- Check REACT_APP_API_URL in frontend .env
- Check CORS configuration in backend

### Issue: "ModuleNotFoundError" in backend
```bash
pip install -r requirements.txt
```

---

## Stopping Services

### With Docker Compose
```bash
docker-compose down
```

### Manual Setup
- Press `Ctrl+C` in both terminal windows
- Stop PostgreSQL service if running locally

---

## Development Workflow

### Backend Development
1. Make changes in `backend/app/`
2. Backend auto-reloads with `--reload` flag
3. Check logs for errors

### Frontend Development
1. Make changes in `frontend/src/`
2. Frontend auto-reloads with hot module replacement
3. Check browser console for errors

### Database Changes
1. Create new migrations (if using Alembic)
2. Run migrations with `alembic upgrade head`
3. Update models in `app/models/__init__.py`
4. Update schemas in `app/schemas/__init__.py`

---

## Production Deployment

### Using Docker
```bash
# Build images
docker build -t it-ops-backend ./backend
docker build -t it-ops-frontend ./frontend

# Run with docker-compose (production config)
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

### Using Cloud Platforms

#### Render.com
1. Push code to GitHub
2. Create web services on Render for backend and frontend
3. Configure environment variables
4. Connect PostgreSQL database
5. Deploy

#### Vercel (Frontend only)
1. Push code to GitHub
2. Import project to Vercel
3. Configure environment variables
4. Deploy

#### AWS/Azure/GCP
See cloud-specific deployment guides in `docs/`

---

## Next Steps

1. Explore API documentation at http://localhost:8000/docs
2. Create test tickets in the dashboard
3. Review code structure in `backend/app/` and `frontend/src/`
4. Implement custom features as needed
5. Set up CI/CD pipeline
6. Configure monitoring and alerting

---

## Support & Resources

- **API Docs**: http://localhost:8000/docs
- **Architecture**: See `docs/ARCHITECTURE.md`
- **GitHub**: [Link to your repository]
- **Issues**: Report bugs in GitHub Issues

---

## License

MIT License - See LICENSE file for details
