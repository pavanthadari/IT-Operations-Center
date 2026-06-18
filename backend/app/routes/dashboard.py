from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import DashboardStats
from app.services import TicketService, AlertService

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/stats", response_model=DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    """Get dashboard statistics and KPIs"""
    stats = TicketService.get_dashboard_stats(db)
    return DashboardStats(**stats)


@router.get("/alerts")
def get_active_alerts(db: Session = Depends(get_db)):
    """Get all active alerts"""
    alerts = AlertService.get_active_alerts(db)
    
    return {
        "total": len(alerts),
        "alerts": alerts
    }


@router.get("/health")
def health_check():
    """Health check endpoint"""
    from datetime import datetime
    
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "service": "IT Operations Center API"
    }
