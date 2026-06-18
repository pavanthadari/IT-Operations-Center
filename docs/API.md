# IT Operations Center - API Reference

## Base URL
```
http://localhost:8000
```

## Authentication
All endpoints (except health check) require JWT bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Health Check

### GET /health
Check API health status

**Response (200)**
```json
{
  "status": "healthy",
  "timestamp": "2026-06-17T10:30:45.123456",
  "service": "IT Operations Center"
}
```

---

## Dashboard

### GET /api/dashboard/stats
Get dashboard statistics and KPIs

**Query Parameters**: None

**Response (200)**
```json
{
  "open_tickets": 12,
  "in_progress_tickets": 5,
  "resolved_today": 8,
  "avg_resolution_time": 4.5,
  "sla_compliance": 94.2,
  "system_health": 98.5,
  "critical_alerts": 2
}
```

---

### GET /api/dashboard/alerts
Get all active (unresolved) alerts

**Response (200)**
```json
{
  "total": 3,
  "alerts": [
    {
      "id": 1,
      "alert_type": "sla_breach",
      "severity": "critical",
      "message": "Ticket TKT-20260617-ABC123 SLA breached",
      "is_resolved": false,
      "created_at": "2026-06-17T10:00:00",
      "resolved_at": null
    }
  ]
}
```

---

## Tickets

### GET /api/tickets
List all tickets with pagination and filtering

**Query Parameters**
- `skip` (integer, optional): Number of records to skip (default: 0)
- `limit` (integer, optional): Number of records to return (default: 10, max: 100)
- `status` (string, optional): Filter by status (open, in_progress, on_hold, resolved, closed)

**Example**
```
GET /api/tickets?skip=0&limit=10&status=open
```

**Response (200)**
```json
{
  "total": 45,
  "skip": 0,
  "limit": 10,
  "tickets": [
    {
      "id": 1,
      "ticket_number": "TKT-20260617-ABC123",
      "title": "Network connectivity issue",
      "description": "Users unable to connect to VPN",
      "priority": "high",
      "status": "in_progress",
      "category": "network",
      "assigned_to_id": 2,
      "created_at": "2026-06-17T09:30:00",
      "updated_at": "2026-06-17T10:00:00",
      "resolved_at": null,
      "resolution_time_minutes": null,
      "sla_breached": false
    }
  ]
}
```

---

### GET /api/tickets/{id}
Get a specific ticket by ID

**Path Parameters**
- `id` (integer, required): Ticket ID

**Response (200)**
```json
{
  "id": 1,
  "ticket_number": "TKT-20260617-ABC123",
  "title": "Network connectivity issue",
  "description": "Users unable to connect to VPN",
  "priority": "high",
  "status": "in_progress",
  "category": "network",
  "assigned_to_id": 2,
  "created_at": "2026-06-17T09:30:00",
  "updated_at": "2026-06-17T10:00:00",
  "resolved_at": null,
  "resolution_time_minutes": null,
  "sla_breached": false
}
```

**Response (404)**
```json
{
  "detail": "Ticket not found"
}
```

---

### POST /api/tickets
Create a new support ticket

**Request Body**
```json
{
  "title": "Network connectivity issue",
  "description": "Users unable to connect to VPN",
  "priority": "high",
  "category": "network"
}
```

**Required Fields**
- `title` (string, 5-200 chars)
- `description` (string, min 10 chars)
- `category` (string, min 3 chars)

**Optional Fields**
- `priority` (string): low, medium (default), high, critical

**Response (200)**
```json
{
  "id": 1,
  "ticket_number": "TKT-20260617-XYZ789",
  "title": "Network connectivity issue",
  "description": "Users unable to connect to VPN",
  "priority": "high",
  "status": "open",
  "category": "network",
  "assigned_to_id": null,
  "created_at": "2026-06-17T10:45:00",
  "updated_at": "2026-06-17T10:45:00",
  "resolved_at": null,
  "resolution_time_minutes": null,
  "sla_breached": false
}
```

**Response (422)**
```json
{
  "detail": [
    {
      "loc": ["body", "title"],
      "msg": "ensure this value has at least 5 characters",
      "type": "value_error.string.too_short"
    }
  ]
}
```

---

### PUT /api/tickets/{id}
Update a ticket

**Path Parameters**
- `id` (integer, required): Ticket ID

**Request Body** (all fields optional)
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "priority": "critical",
  "status": "in_progress",
  "category": "software",
  "assigned_to_id": 3
}
```

**Response (200)**
```json
{
  "id": 1,
  "ticket_number": "TKT-20260617-ABC123",
  "title": "Updated title",
  "priority": "critical",
  "status": "in_progress",
  "assigned_to_id": 3,
  ...
}
```

---

### DELETE /api/tickets/{id}
Delete (soft delete) a ticket

**Path Parameters**
- `id` (integer, required): Ticket ID

**Response (200)**
```json
{
  "message": "Ticket deleted successfully"
}
```

---

## Users

### GET /api/users
List all users

**Query Parameters**
- `skip` (integer, optional): Default 0
- `limit` (integer, optional): Default 10

**Response (200)**
```json
{
  "total": 15,
  "users": [
    {
      "id": 1,
      "username": "john.doe",
      "email": "john.doe@company.com",
      "full_name": "John Doe",
      "is_active": true,
      "role": "admin",
      "created_at": "2026-01-01T00:00:00",
      "updated_at": "2026-06-17T10:00:00"
    }
  ]
}
```

---

### GET /api/users/{id}
Get a specific user

**Path Parameters**
- `id` (integer, required): User ID

**Response (200)**
```json
{
  "id": 1,
  "username": "john.doe",
  "email": "john.doe@company.com",
  "full_name": "John Doe",
  "is_active": true,
  "role": "admin",
  "created_at": "2026-01-01T00:00:00",
  "updated_at": "2026-06-17T10:00:00"
}
```

---

### POST /api/users
Create a new user

**Request Body**
```json
{
  "username": "jane.smith",
  "email": "jane.smith@company.com",
  "full_name": "Jane Smith",
  "password": "SecurePassword123!",
  "role": "analyst"
}
```

**Required Fields**
- `username` (string, 3-50 chars)
- `email` (string, valid email)
- `full_name` (string, 1-100 chars)
- `password` (string, min 8 chars)

**Optional Fields**
- `role` (string): user (default), analyst, admin

**Response (200)**
```json
{
  "id": 16,
  "username": "jane.smith",
  "email": "jane.smith@company.com",
  "full_name": "Jane Smith",
  "is_active": true,
  "role": "analyst",
  "created_at": "2026-06-17T10:50:00",
  "updated_at": "2026-06-17T10:50:00"
}
```

**Response (400)**
```json
{
  "detail": "Email already registered"
}
```

---

## Error Handling

### Common Error Responses

**400 - Bad Request**
```json
{
  "detail": "Invalid request parameters"
}
```

**401 - Unauthorized**
```json
{
  "detail": "Invalid credentials"
}
```

**404 - Not Found**
```json
{
  "detail": "Resource not found"
}
```

**422 - Validation Error**
```json
{
  "detail": [
    {
      "loc": ["body", "field_name"],
      "msg": "error message",
      "type": "error_type"
    }
  ]
}
```

**500 - Internal Server Error**
```json
{
  "detail": "Internal server error"
}
```

---

## Rate Limiting

Currently no rate limiting implemented. To be added in future versions.

---

## Pagination

All list endpoints support pagination:
- `skip`: Offset from beginning (default: 0)
- `limit`: Max results to return (default: 10, max: 100)

**Example**
```
GET /api/tickets?skip=20&limit=10
```

This returns 10 tickets starting from the 21st ticket.

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 422 | Validation Error |
| 500 | Internal Server Error |

---

## Interactive API Docs

Swagger UI: http://localhost:8000/docs
ReDoc: http://localhost:8000/redoc

---

## Code Examples

### Python - Using Requests
```python
import requests

BASE_URL = "http://localhost:8000"

# Get dashboard stats
response = requests.get(f"{BASE_URL}/api/dashboard/stats")
stats = response.json()
print(stats)

# Create a ticket
ticket_data = {
    "title": "System is slow",
    "description": "Database server is responding slowly",
    "priority": "high",
    "category": "database"
}
response = requests.post(f"{BASE_URL}/api/tickets", json=ticket_data)
ticket = response.json()
print(ticket)
```

### JavaScript - Using Fetch
```javascript
const BASE_URL = "http://localhost:8000";

// Get tickets
fetch(`${BASE_URL}/api/tickets?limit=5`)
  .then(res => res.json())
  .then(data => console.log(data));

// Create ticket
const ticketData = {
  title: "Application crashed",
  description: "Payment app is not responding",
  priority: "critical",
  category: "software"
};

fetch(`${BASE_URL}/api/tickets`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(ticketData)
})
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## Changelog

### v1.0.0 (2026-06-17)
- Initial release
- Dashboard statistics endpoint
- Ticket management (CRUD)
- User management
- Alert management
