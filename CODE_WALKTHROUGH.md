# 📚 IT Operations Dashboard - Code Walkthrough

**Purpose:** Understand the codebase structure and how components work together  
**Level:** Intermediate to Advanced  
**Time:** 20-30 minutes

---

## Table of Contents

1. [Frontend Overview](#frontend-overview)
2. [Backend Overview](#backend-overview)
3. [Database Overview](#database-overview)
4. [Data Flow](#data-flow)
5. [Key Implementation Patterns](#key-implementation-patterns)
6. [Code Examples](#code-examples)

---

## Frontend Overview

### Entry Point: `frontend/src/index.tsx`

```typescript
// This is the React entry point
// It renders the App component into the DOM root element
// Standard React 18 setup with strict mode
```

### Main App: `frontend/src/App.tsx`

**Purpose:** Main application component that orchestrates everything

**Key Features:**
- State management for dashboard data
- API data fetching on component mount
- 30-second auto-refresh interval
- Error handling with fallback mock data
- Responsive layout with Navbar and Sidebar

**State Variables:**
```typescript
- isMenuOpen: boolean          // Mobile menu toggle
- stats: DashboardStats | null // KPI statistics
- tickets: Ticket[]            // List of tickets
- alerts: Alert[]              // List of alerts
- loading: boolean             // Loading state
- error: string | null         // Error message
```

**Data Flow:**
1. Component mounts → useEffect runs
2. Fetches stats, tickets, alerts via API
3. Updates state with response data
4. Sets up 30-second refresh interval
5. Renders components with data as props

### Core Components

#### 1. **Navbar.tsx** - Header Navigation
- Displays application title
- Shows menu toggle button
- Professional branding
- Responsive for mobile

#### 2. **Sidebar.tsx** - Left Navigation
- Quick statistics display
- Navigation menu items
- Company branding
- Collapsible on mobile

#### 3. **DashboardStatistics.tsx** - KPI Cards (4 Cards)
```
┌─────────────────────────────────────┐
│  Open Tickets  │  In Progress       │
│  Count + Icon  │  Count + Icon      │
├─────────────────────────────────────┤
│  Resolution    │  SLA Compliance    │
│  Time (hrs)    │  Percentage        │
└─────────────────────────────────────┘
```

**Each card shows:**
- Title
- Current value
- Trend indicator (up/down)
- Icon representation

#### 4. **Charts.tsx** - Data Visualization
- Line chart: Resolution time trends
- Bar chart: Tickets by category
- Uses Recharts library
- Responsive sizing
- Mock data for demo

**Charts Displayed:**
1. Resolution Time Trend (last 7 days)
2. Tickets by Category (distribution)

#### 5. **TicketsTable.tsx** - Tickets List
```
┌────────┬────────┬──────────┬──────┬────────┐
│ Ticket │ Title  │ Priority │ Status │ Date  │
├────────┼────────┼──────────┼──────┼────────┤
│ TKT-01 │ ... │ High   │ Open  │ ...   │
│ TKT-02 │ ... │ Medium │ InPrg │ ...   │
└────────┴────────┴──────────┴──────┴────────┘
```

**Features:**
- Sortable columns
- Priority badges (color-coded)
- Status badges
- Date formatting
- Pagination ready

#### 6. **AlertsWidget.tsx** - Active Alerts
```
🔴 Critical Alert - System Down
🟠 High Priority - High CPU Usage
🟡 Medium - Disk Space Low
```

**Features:**
- Severity-based icons (red/orange/yellow/blue)
- Alert message display
- Resolved status indication
- Scrollable list

#### 7. **Badge.tsx** - Reusable Badge Component
```
<Badge type="solid" color="red">High</Badge>
<Badge type="outline" color="blue">Resolved</Badge>
```

**Usage:**
- Priority levels
- Status indicators
- Severity levels
- Category tags

### API Integration: `frontend/src/services/api.ts`

**Purpose:** Centralized API client with Axios

**Key Features:**
```typescript
// API Client Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000'

// Axios instance with JWT interceptor
const client = axios.create({ baseURL: API_BASE_URL })

// Dashboard API
dashboardAPI.getStats()      // GET /api/dashboard/stats
dashboardAPI.getAlerts()     // GET /api/dashboard/alerts

// Ticket API
ticketAPI.getTickets()       // GET /api/tickets
ticketAPI.getTicket(id)      // GET /api/tickets/{id}
ticketAPI.createTicket(data) // POST /api/tickets
ticketAPI.updateTicket()     // PUT /api/tickets/{id}
ticketAPI.deleteTicket(id)   // DELETE /api/tickets/{id}

// User API
userAPI.getUsers()           // GET /api/users
userAPI.getUser(id)          // GET /api/users/{id}
userAPI.createUser(data)     // POST /api/users
```

### Custom Hook: `frontend/src/hooks/useFetch.ts`

**Purpose:** Reusable data fetching hook

**Pattern:**
```typescript
const { data, loading, error } = useFetch('/api/endpoint')
```

**Returns:**
- `data`: The fetched data
- `loading`: Loading state
- `error`: Error message if any

### TypeScript Types: `frontend/src/types/index.ts`

**Key Interfaces:**
```typescript
interface Ticket {
  id: number
  ticket_number: string
  title: string
  description: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'open' | 'in_progress' | 'resolved'
  category: string
  assigned_to_id: number | null
  created_at: string
  updated_at: string
  resolved_at: string | null
  resolution_time_minutes: number | null
  sla_breached: boolean
}

interface User {
  id: number
  username: string
  email: string
  full_name: string
  is_active: boolean
  role: 'user' | 'analyst' | 'admin'
  created_at: string
  updated_at: string
}

interface DashboardStats {
  open_tickets: number
  in_progress_tickets: number
  resolved_today: number
  avg_resolution_time: number
  sla_compliance: number
  system_health: number
  critical_alerts: number
}
```

---

## Backend Overview

### Entry Point: `backend/app/main.py`

**Purpose:** Initialize and configure FastAPI application

**Key Setup:**
```python
# 1. Create FastAPI app
app = FastAPI(title="IT Operations Center API", version="1.0.0")

# 2. Add CORS middleware for frontend communication
app.add_middleware(CORSMiddleware, ...)

# 3. Create database tables on startup
Base.metadata.create_all(bind=engine)

# 4. Include routes
app.include_router(dashboard.router)
app.include_router(tickets.router)
app.include_router(users.router)
```

### Configuration: `backend/app/config.py`

**Purpose:** Environment variable management

**Key Settings:**
```python
class Settings:
    APP_NAME: str = "IT Operations Center"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True
    
    DATABASE_URL: str              # PostgreSQL connection
    JWT_SECRET_KEY: str            # JWT signing key
    
    ALLOWED_ORIGINS: list = [
        "http://localhost:3000",   # Frontend
        "http://localhost:8000",   # Local testing
    ]
```

### Database Setup: `backend/app/database.py`

**Purpose:** SQLAlchemy configuration and session management

**Key Components:**
```python
# 1. SQLAlchemy engine for database connection
engine = create_engine(DATABASE_URL)

# 2. Session factory for creating database sessions
SessionLocal = sessionmaker(bind=engine)

# 3. Base class for all ORM models
Base = declarative_base()

# 4. Dependency injection for routes
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

### Data Models: `backend/app/models/__init__.py`

**5 Core Models:**

#### 1. **User Model**
```python
class User(Base):
    __tablename__ = "users"
    
    id: int (primary key)
    username: str (unique)
    email: str (unique)
    full_name: str
    hashed_password: str (bcrypt)
    is_active: bool
    role: str enum (user/analyst/admin)
    created_at: datetime
    updated_at: datetime
```

#### 2. **Ticket Model**
```python
class Ticket(Base):
    __tablename__ = "tickets"
    
    id: int (primary key)
    ticket_number: str (unique, format: TKT-YYYYMMDD-XXXXX)
    title: str
    description: str
    priority: str enum (low/medium/high/critical)
    status: str enum (open/in_progress/resolved)
    category: str
    assigned_to_id: int (foreign key to User)
    created_at: datetime
    updated_at: datetime
    resolved_at: datetime (nullable)
    resolution_time_minutes: int (calculated)
    sla_breached: bool
```

#### 3. **SystemMetric Model**
```python
class SystemMetric(Base):
    __tablename__ = "system_metrics"
    
    id: int (primary key)
    metric_type: str (cpu/memory/disk/etc)
    metric_name: str
    value: float
    unit: str (percentage/GB/etc)
    resource_id: str
    timestamp: datetime
```

#### 4. **Alert Model**
```python
class Alert(Base):
    __tablename__ = "alerts"
    
    id: int (primary key)
    alert_type: str
    severity: str enum (low/medium/high/critical)
    message: str
    is_resolved: bool
    created_at: datetime
    resolved_at: datetime (nullable)
```

#### 5. **AuditLog Model**
```python
class AuditLog(Base):
    __tablename__ = "audit_logs"
    
    id: int (primary key)
    user_id: int (foreign key to User)
    action: str (create/update/delete)
    resource_type: str (Ticket/User/etc)
    resource_id: int
    changes: JSON
    timestamp: datetime
```

### Validation Schemas: `backend/app/schemas/__init__.py`

**Purpose:** Pydantic models for request/response validation

**Examples:**
```python
# Request validation
class TicketCreate(BaseModel):
    title: str
    description: str
    priority: TicketPriority
    category: str

# Response schema
class TicketResponse(TicketCreate):
    id: int
    ticket_number: str
    status: TicketStatus
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True  # For SQLAlchemy compatibility
```

**All Schemas:**
- TicketBase, TicketCreate, TicketUpdate, TicketResponse
- UserBase, UserCreate, UserResponse
- MetricBase, MetricResponse
- AlertBase, AlertResponse
- DashboardStats
- TokenResponse, LoginRequest

### Routes (11 Endpoints)

#### Dashboard Routes: `backend/app/routes/dashboard.py`

```python
# 1. Health check
@router.get("/health")
def health_check():
    return {"status": "healthy", "timestamp": datetime.now()}

# 2. Dashboard statistics
@router.get("/api/dashboard/stats")
def get_dashboard_stats(db: Session = Depends(get_db)):
    # Returns DashboardStats with:
    # - open_tickets
    # - in_progress_tickets
    # - resolved_today
    # - avg_resolution_time
    # - sla_compliance
    # - system_health
    # - critical_alerts

# 3. Active alerts
@router.get("/api/dashboard/alerts")
def get_alerts(db: Session = Depends(get_db)):
    # Returns list of unresolved alerts
```

#### Tickets Routes: `backend/app/routes/tickets.py`

```python
# 1. List tickets (with pagination)
@router.get("/api/tickets")
def list_tickets(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    return paginated_tickets

# 2. Create ticket
@router.post("/api/tickets")
def create_ticket(ticket: TicketCreate, db: Session = Depends(get_db)):
    return created_ticket

# 3. Get specific ticket
@router.get("/api/tickets/{ticket_id}")
def get_ticket(ticket_id: int, db: Session = Depends(get_db)):
    return ticket

# 4. Update ticket
@router.put("/api/tickets/{ticket_id}")
def update_ticket(ticket_id: int, ticket_update: TicketUpdate, db: Session = Depends(get_db)):
    return updated_ticket

# 5. Delete ticket
@router.delete("/api/tickets/{ticket_id}")
def delete_ticket(ticket_id: int, db: Session = Depends(get_db)):
    return {"status": "deleted"}
```

#### Users Routes: `backend/app/routes/users.py`

```python
# 1. List users
@router.get("/api/users")
def list_users(db: Session = Depends(get_db)):
    return users

# 2. Create user
@router.post("/api/users")
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    return created_user

# 3. Get specific user
@router.get("/api/users/{user_id}")
def get_user(user_id: int, db: Session = Depends(get_db)):
    return user
```

### Business Services: `backend/app/services/__init__.py`

**3 Services Implementing Business Logic:**

#### 1. **TicketService**
```python
class TicketService:
    def get_dashboard_stats(db) -> DashboardStats:
        # Count open, in-progress, resolved tickets
        # Calculate average resolution time
        # Calculate SLA compliance percentage
        # Count critical alerts
        return DashboardStats(...)
    
    def create_ticket(db, ticket_data) -> Ticket:
        # Generate unique ticket number
        # Create ticket in database
        # Create audit log entry
        return ticket
    
    def calculate_sla_breach(resolution_time) -> bool:
        # Check if resolution time exceeds SLA
        # Typical SLA: 24 hours for high priority
        return is_breached
```

#### 2. **UserService**
```python
class UserService:
    def get_user_by_email(db, email) -> User:
        # Query user by email
        return user
    
    def create_user(db, user_data) -> User:
        # Hash password with bcrypt
        # Create user in database
        return user
```

#### 3. **AlertService**
```python
class AlertService:
    def create_alert(db, alert_data) -> Alert:
        # Create alert in database
        return alert
    
    def resolve_alert(db, alert_id) -> Alert:
        # Mark alert as resolved
        # Set resolved_at timestamp
        return updated_alert
```

### Utilities: `backend/app/utils/__init__.py`

**Key Utilities:**

```python
# 1. JWT Token Management
def create_access_token(data: dict, expires_delta: timedelta) -> str:
    # Encode JWT token
    return token

def verify_token(token: str) -> dict:
    # Decode and validate JWT
    return decoded_data

# 2. Password Management
def hash_password(password: str) -> str:
    # Hash with bcrypt
    return hashed

def verify_password(password: str, hash: str) -> bool:
    # Verify password against hash
    return is_valid

# 3. Ticket Number Generation
def generate_ticket_number() -> str:
    # Format: TKT-YYYYMMDD-XXXXX
    return ticket_number
```

---

## Database Overview

### Database Schema

```
┌─────────────────────────────────────────────────────────┐
│                       USERS                             │
├─────────────────────────────────────────────────────────┤
│ id (PK) │ username │ email │ full_name │ hashed_password │
│ is_active │ role │ created_at │ updated_at            │
└────────────────────┬──────────────────────────────────────┘
                     │
                     │ (foreign key)
                     │
┌────────────────────▼──────────────────────────────────────┐
│                      TICKETS                              │
├─────────────────────────────────────────────────────────┤
│ id (PK) │ ticket_number │ title │ description │ priority │
│ status │ category │ assigned_to_id (FK) │ created_at   │
│ updated_at │ resolved_at │ resolution_time_minutes     │
│ sla_breached                                             │
└────────────────────┬──────────────────────────────────────┘
                     │
                     │ (audit of)
                     │
┌────────────────────▼──────────────────────────────────────┐
│                    AUDIT_LOGS                             │
├─────────────────────────────────────────────────────────┤
│ id (PK) │ user_id (FK) │ action │ resource_type │ resource_id │
│ changes (JSON) │ timestamp                                │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                  SYSTEM_METRICS                         │
├─────────────────────────────────────────────────────────┤
│ id (PK) │ metric_type │ metric_name │ value │ unit     │
│ resource_id │ timestamp                                  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                      ALERTS                              │
├─────────────────────────────────────────────────────────┤
│ id (PK) │ alert_type │ severity │ message │ is_resolved │
│ created_at │ resolved_at                                 │
└─────────────────────────────────────────────────────────┘
```

### Key Indexes

```sql
-- Performance indexes
CREATE INDEX idx_tickets_status ON tickets(status);
CREATE INDEX idx_tickets_created ON tickets(created_at);
CREATE INDEX idx_tickets_assigned ON tickets(assigned_to_id);
CREATE INDEX idx_alerts_severity ON alerts(severity);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_audit_user ON audit_logs(user_id);
```

---

## Data Flow

### 1. Frontend Loads Dashboard

```
User opens http://localhost:3000
          ↓
React loads App.tsx
          ↓
useEffect triggers on mount
          ↓
Fetches from Backend API:
  - GET /api/dashboard/stats
  - GET /api/tickets?skip=0&limit=10
  - GET /api/dashboard/alerts
          ↓
Backend queries database:
  - SELECT COUNT(*) FROM tickets WHERE status = 'open'
  - SELECT * FROM alerts WHERE is_resolved = FALSE
  - SELECT * FROM tickets LIMIT 10
          ↓
Database returns data
          ↓
Backend returns JSON response
          ↓
Frontend receives and updates state
          ↓
React components re-render with data
          ↓
User sees dashboard
```

### 2. User Creates a Ticket

```
User fills ticket form and submits
          ↓
Frontend calls: POST /api/tickets
  {
    "title": "...",
    "description": "...",
    "priority": "high",
    "category": "..."
  }
          ↓
FastAPI validates with TicketCreate schema
          ↓
TicketService.create_ticket() called
          ↓
Generates unique ticket number
          ↓
INSERT INTO tickets (...)
          ↓
INSERT INTO audit_logs (...)
          ↓
Database returns new ticket ID
          ↓
Backend returns response: 201 Created
          ↓
Frontend receives ticket object
          ↓
Frontend updates ticket list state
          ↓
User sees new ticket in table
```

### 3. Backend Calculates Dashboard Stats

```
User views dashboard
          ↓
Frontend calls: GET /api/dashboard/stats
          ↓
TicketService.get_dashboard_stats() called
          ↓
Executes queries:
  - SELECT COUNT(*) FROM tickets WHERE status = 'open'
  - SELECT COUNT(*) FROM tickets WHERE status = 'in_progress'
  - SELECT COUNT(*) FROM tickets WHERE status = 'resolved'
    AND created_at > TODAY()
  - SELECT AVG(resolution_time_minutes) FROM tickets
    WHERE resolution_time_minutes IS NOT NULL
  - Calculate: SLA_COMPLIANCE = (Total - Breached) / Total * 100
  - SELECT COUNT(*) FROM alerts WHERE severity = 'critical'
    AND is_resolved = FALSE
          ↓
Returns DashboardStats object
          ↓
Frontend renders KPI cards
```

---

## Key Implementation Patterns

### 1. Dependency Injection (Backend)

```python
# Database session injected into routes
def get_tickets(db: Session = Depends(get_db)):
    return db.query(Ticket).all()
```

**Benefits:**
- Easy to test (mock db)
- Automatic resource cleanup
- Separation of concerns

### 2. Pagination (Backend)

```python
@router.get("/api/tickets")
def list_tickets(skip: int = 0, limit: int = 10):
    return db.query(Ticket).offset(skip).limit(limit).all()

# Frontend calls:
# GET /api/tickets?skip=0&limit=10   (page 1)
# GET /api/tickets?skip=10&limit=10  (page 2)
```

### 3. Error Handling (Backend)

```python
@router.get("/api/tickets/{ticket_id}")
def get_ticket(ticket_id: int, db: Session = Depends(get_db)):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    return ticket
```

**HTTP Status Codes:**
- 200: Success
- 201: Created
- 400: Bad Request
- 404: Not Found
- 422: Validation Error
- 500: Server Error

### 4. Type Safety

```python
# Backend: Pydantic validation
class TicketCreate(BaseModel):
    title: str           # Required, string
    priority: str        # Must be in enum
    description: str
    category: str

# Frontend: TypeScript types
interface Ticket {
    id: number
    title: string
    priority: 'low' | 'medium' | 'high' | 'critical'
    ...
}
```

### 5. Async Operations (Frontend)

```typescript
// Custom hook for async data fetching
const { data, loading, error } = useFetch('/api/endpoint')

// In App component
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await api.get('/endpoint')
      setData(response.data)
    } catch (err) {
      setError(err.message)
    }
  }
  fetchData()
}, [])
```

---

## Code Examples

### Example 1: Creating a Ticket

**Frontend (React):**
```typescript
const handleCreateTicket = async () => {
  try {
    const newTicket = {
      title: "Server Down",
      description: "Production server not responding",
      priority: "critical",
      category: "infrastructure"
    }
    
    const response = await ticketAPI.createTicket(newTicket)
    setTickets([...tickets, response.data])
  } catch (error) {
    console.error('Failed to create ticket:', error)
  }
}
```

**Backend (FastAPI):**
```python
@router.post("/api/tickets")
def create_ticket(ticket: TicketCreate, db: Session = Depends(get_db)):
    # Generate ticket number
    ticket_number = generate_ticket_number()
    
    # Create database object
    db_ticket = Ticket(
        ticket_number=ticket_number,
        title=ticket.title,
        description=ticket.description,
        priority=ticket.priority,
        category=ticket.category,
        status="open"
    )
    
    # Save to database
    db.add(db_ticket)
    db.commit()
    db.refresh(db_ticket)
    
    # Create audit log
    audit_log = AuditLog(
        action="create",
        resource_type="Ticket",
        resource_id=db_ticket.id
    )
    db.add(audit_log)
    db.commit()
    
    # Return response
    return TicketResponse.from_orm(db_ticket)
```

### Example 2: Fetching Dashboard Stats

**Frontend (React):**
```typescript
useEffect(() => {
  const fetchStats = async () => {
    try {
      const response = await dashboardAPI.getStats()
      setStats(response.data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
      // Set mock data for demo
      setStats(mockStats)
    }
  }
  
  fetchStats()
  
  // Refresh every 30 seconds
  const interval = setInterval(fetchStats, 30000)
  return () => clearInterval(interval)
}, [])
```

**Backend (FastAPI):**
```python
@router.get("/api/dashboard/stats")
def get_dashboard_stats(db: Session = Depends(get_db)):
    # Get counts
    open_tickets = db.query(Ticket).filter(Ticket.status == "open").count()
    in_progress = db.query(Ticket).filter(Ticket.status == "in_progress").count()
    
    # Get resolved today
    today = date.today()
    resolved_today = db.query(Ticket).filter(
        Ticket.status == "resolved",
        Ticket.resolved_at >= today
    ).count()
    
    # Calculate average resolution time
    avg_time = db.query(
        func.avg(Ticket.resolution_time_minutes)
    ).filter(
        Ticket.resolution_time_minutes.isnot(None)
    ).scalar() or 0
    
    # Calculate SLA compliance
    total_tickets = db.query(Ticket).count()
    breached = db.query(Ticket).filter(Ticket.sla_breached == True).count()
    sla_compliance = ((total_tickets - breached) / total_tickets * 100) if total_tickets > 0 else 100
    
    return DashboardStats(
        open_tickets=open_tickets,
        in_progress_tickets=in_progress,
        resolved_today=resolved_today,
        avg_resolution_time=avg_time,
        sla_compliance=sla_compliance,
        system_health=98.5,  # Mock for now
        critical_alerts=db.query(Alert).filter(
            Alert.severity == "critical",
            Alert.is_resolved == False
        ).count()
    )
```

---

## Summary

This IT Operations Dashboard demonstrates professional development practices:

✅ **Frontend:** React components with TypeScript, custom hooks, API integration  
✅ **Backend:** FastAPI with Pydantic validation, SQLAlchemy ORM, services  
✅ **Database:** Normalized schema with proper relationships and indexing  
✅ **Integration:** REST API with proper status codes and error handling  
✅ **Security:** Input validation, error handling, environment management  
✅ **Scalability:** Pagination, indexing, async operations  

The code is organized, well-documented, and follows industry best practices.
