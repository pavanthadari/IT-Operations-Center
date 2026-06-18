# IT Operations Center (OpsCentral)

A professional, full-stack IT Operations Dashboard for managing tickets, monitoring systems, tracking SLAs, and analytics.

## 🏗️ Architecture

```
it-ops-dashboard/
├── backend/                 # FastAPI Python backend
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── middleware/
│   ├── migrations/          # Alembic DB migrations
│   ├── tests/
│   ├── requirements.txt
│   ├── .env.example
│   ├── Dockerfile
│   └── docker-compose.yml
│
├── frontend/                # React TypeScript frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── styles/
│   │   └── App.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   └── .env.example
│
└── docs/                    # Documentation
    ├── API.md
    ├── ARCHITECTURE.md
    └── SETUP.md
```

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## 📦 Tech Stack

- **Frontend:** React 18, TypeScript, Tailwind CSS, Recharts, Axios
- **Backend:** FastAPI, SQLAlchemy, PostgreSQL, Pydantic
- **DevOps:** Docker, docker-compose
- **Auth:** JWT (JSON Web Tokens)
- **Cloud:** AWS SDK (CloudWatch, S3, IAM)

## 📋 Features

- ✅ Ticket management (CRUD)
- ✅ Real-time system monitoring
- ✅ SLA tracking & compliance
- ✅ User management
- ✅ Analytics & reporting
- ✅ Alert generation
- ✅ AWS CloudWatch integration

