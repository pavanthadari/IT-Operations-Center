# IT Operations Center - Architecture Guide

## System Overview

The IT Operations Center (OpsCentral) is a full-stack web application designed to manage IT operations, including ticket management, system monitoring, SLA tracking, and analytics.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React + TS)                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Dashboard │ Tickets │ Users │ Reports │ Analytics   │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP/REST
┌────────────────────▼────────────────────────────────────────┐
│              API Layer (FastAPI)                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ /api/dashboard │ /api/tickets │ /api/users         │   │
│  └─────────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │ SQL
┌────────────────────▼────────────────────────────────────────┐
│           Business Logic Layer (Services)                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ TicketService │ UserService │ AlertService          │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────────┘
                     │ SQL
┌────────────────────▼────────────────────────────────────────┐
│         Data Access Layer (SQLAlchemy ORM)                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Models: Ticket, User, Alert, Metric, AuditLog       │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────────┘
                     │ SQL
┌────────────────────▼────────────────────────────────────────┐
│              Database (PostgreSQL)                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Tables: users, tickets, metrics, alerts, audit_logs │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Components

### Backend Services

#### 1. TicketService
- CRUD operations for support tickets
- SLA breach detection
- Dashboard statistics calculation
- Ticket escalation logic

#### 2. UserService
- User management
- Role-based access control (RBAC)
- User authentication

#### 3. AlertService
- Alert creation and management
- Alert resolution tracking
- Alert severity classification

### Database Schema

#### Users Table
```sql
- id (PK)
- username (UNIQUE)
- email (UNIQUE)
- full_name
- hashed_password
- is_active
- role (user, analyst, admin)
- created_at, updated_at
```

#### Tickets Table
```sql
- id (PK)
- ticket_number (UNIQUE)
- title
- description
- priority (low, medium, high, critical)
- status (open, in_progress, on_hold, resolved, closed)
- category
- assigned_to_id (FK -> users.id)
- created_at, updated_at
- resolved_at
- resolution_time_minutes
- sla_breached
```

#### System Metrics Table
```sql
- id (PK)
- metric_type
- metric_name
- value
- unit
- resource_id
- timestamp (indexed)
```

#### Alerts Table
```sql
- id (PK)
- alert_type
- severity (info, warning, critical)
- message
- is_resolved
- created_at, updated_at
- resolved_at
```

#### Audit Logs Table
```sql
- id (PK)
- user_id (FK -> users.id)
- action
- resource_type
- resource_id
- changes (JSON)
- timestamp (indexed)
```

## API Endpoints

### Dashboard
- `GET /api/dashboard/stats` - Get KPI statistics
- `GET /api/dashboard/alerts` - Get active alerts
- `GET /health` - Health check

### Tickets
- `GET /api/tickets` - List all tickets (paginated)
- `GET /api/tickets/{id}` - Get specific ticket
- `POST /api/tickets` - Create new ticket
- `PUT /api/tickets/{id}` - Update ticket
- `DELETE /api/tickets/{id}` - Soft delete ticket

### Users
- `GET /api/users` - List all users
- `GET /api/users/{id}` - Get specific user
- `POST /api/users` - Create new user

## Technology Stack

| Component | Technology |
|-----------|------------|
| Frontend | React 18, TypeScript, Tailwind CSS, Recharts |
| Backend | FastAPI, SQLAlchemy, Pydantic |
| Database | PostgreSQL 15 |
| Authentication | JWT (JSON Web Tokens) |
| API Documentation | Swagger UI (auto-generated) |
| Containerization | Docker, Docker Compose |

## Authentication Flow

1. User logs in with credentials
2. Backend validates and returns JWT token
3. Frontend stores token in localStorage
4. Frontend includes token in Authorization header for all requests
5. Backend validates token and processes request

## SLA Compliance Logic

Resolution times by priority:
- **Critical**: 4 hours (240 minutes)
- **High**: 8 hours (480 minutes)
- **Medium**: 24 hours (1440 minutes)
- **Low**: 48 hours (2880 minutes)

If resolution time exceeds the limit, ticket is marked as `sla_breached = true`.

## Deployment Strategy

### Development
- Use `docker-compose up` for local development
- Hot reload enabled for frontend and backend

### Production
- Build Docker images
- Deploy using container orchestration (Kubernetes/Docker Swarm)
- Use managed PostgreSQL database
- Configure environment variables
- Enable logging and monitoring

## Future Enhancements

1. **AWS Integration**
   - CloudWatch metrics integration
   - S3 for report storage
   - SNS for notifications

2. **Advanced Features**
   - Real-time notifications (WebSocket)
   - Bulk ticket operations
   - Custom report generation
   - Email notifications
   - Role-based dashboard customization

3. **Performance**
   - Redis caching layer
   - Query optimization
   - Pagination improvements

4. **Security**
   - OAuth2 integration
   - API rate limiting
   - CORS hardening
