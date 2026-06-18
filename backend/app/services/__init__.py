import logging
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime, timedelta
from app.models import Ticket, User, TicketStatus, TicketPriority, Alert
from app.schemas import TicketCreate, TicketUpdate
from app.utils import generate_ticket_number

logger = logging.getLogger(__name__)


class TicketService:
    """Service for ticket operations"""
    
    @staticmethod
    def create_ticket(db: Session, ticket_data: TicketCreate, user_id: int) -> Ticket:
        """Create a new ticket"""
        ticket = Ticket(
            ticket_number=generate_ticket_number(),
            title=ticket_data.title,
            description=ticket_data.description,
            priority=ticket_data.priority,
            category=ticket_data.category,
        )
        db.add(ticket)
        db.commit()
        db.refresh(ticket)
        
        logger.info(f"Ticket created: {ticket.ticket_number}")
        return ticket
    
    @staticmethod
    def get_ticket(db: Session, ticket_id: int) -> Ticket:
        """Get a ticket by ID"""
        return db.query(Ticket).filter(Ticket.id == ticket_id).first()
    
    @staticmethod
    def get_all_tickets(db: Session, skip: int = 0, limit: int = 10, status: str = None) -> tuple:
        """Get all tickets with optional filtering"""
        query = db.query(Ticket)
        
        if status:
            query = query.filter(Ticket.status == status)
        
        total = query.count()
        tickets = query.offset(skip).limit(limit).all()
        
        return tickets, total
    
    @staticmethod
    def update_ticket(db: Session, ticket_id: int, ticket_data: TicketUpdate) -> Ticket:
        """Update a ticket"""
        ticket = TicketService.get_ticket(db, ticket_id)
        
        if not ticket:
            return None
        
        # Update fields if provided
        update_data = ticket_data.dict(exclude_unset=True)
        
        for field, value in update_data.items():
            if value is not None:
                setattr(ticket, field, value)
        
        # If status is being set to resolved, calculate resolution time
        if ticket_data.status == TicketStatus.RESOLVED and ticket.status != TicketStatus.RESOLVED:
            ticket.resolved_at = datetime.utcnow()
            resolution_time = (ticket.resolved_at - ticket.created_at).total_seconds() / 60
            ticket.resolution_time_minutes = int(resolution_time)
        
        db.commit()
        db.refresh(ticket)
        
        logger.info(f"Ticket updated: {ticket.ticket_number}")
        return ticket
    
    @staticmethod
    def get_dashboard_stats(db: Session) -> dict:
        """Get dashboard statistics"""
        now = datetime.utcnow()
        today_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
        
        # Count tickets by status
        open_tickets = db.query(func.count(Ticket.id)).filter(
            Ticket.status == TicketStatus.OPEN
        ).scalar()
        
        in_progress = db.query(func.count(Ticket.id)).filter(
            Ticket.status == TicketStatus.IN_PROGRESS
        ).scalar()
        
        resolved_today = db.query(func.count(Ticket.id)).filter(
            Ticket.status == TicketStatus.RESOLVED,
            Ticket.resolved_at >= today_start
        ).scalar()
        
        # Calculate average resolution time
        avg_resolution = db.query(func.avg(Ticket.resolution_time_minutes)).filter(
            Ticket.status == TicketStatus.RESOLVED
        ).scalar()
        
        # Calculate SLA compliance
        total_resolved = db.query(func.count(Ticket.id)).filter(
            Ticket.status == TicketStatus.RESOLVED
        ).scalar()
        
        sla_compliant = db.query(func.count(Ticket.id)).filter(
            Ticket.status == TicketStatus.RESOLVED,
            Ticket.sla_breached == False
        ).scalar()
        
        sla_compliance = (sla_compliant / total_resolved * 100) if total_resolved > 0 else 0
        
        # Count critical alerts
        critical_alerts = db.query(func.count(Alert.id)).filter(
            Alert.severity == "critical",
            Alert.is_resolved == False
        ).scalar()
        
        return {
            "open_tickets": open_tickets or 0,
            "in_progress_tickets": in_progress or 0,
            "resolved_today": resolved_today or 0,
            "avg_resolution_time": float(avg_resolution) if avg_resolution else 0,
            "sla_compliance": float(sla_compliance),
            "system_health": 98.5,  # Placeholder - would integrate with monitoring service
            "critical_alerts": critical_alerts or 0
        }


class UserService:
    """Service for user operations"""
    
    @staticmethod
    def get_user_by_email(db: Session, email: str) -> User:
        """Get user by email"""
        return db.query(User).filter(User.email == email).first()
    
    @staticmethod
    def get_user_by_username(db: Session, username: str) -> User:
        """Get user by username"""
        return db.query(User).filter(User.username == username).first()
    
    @staticmethod
    def get_user(db: Session, user_id: int) -> User:
        """Get user by ID"""
        return db.query(User).filter(User.id == user_id).first()
    
    @staticmethod
    def get_all_users(db: Session, skip: int = 0, limit: int = 10) -> tuple:
        """Get all users"""
        total = db.query(User).count()
        users = db.query(User).offset(skip).limit(limit).all()
        return users, total


class AlertService:
    """Service for alert operations"""
    
    @staticmethod
    def create_alert(db: Session, alert_type: str, severity: str, message: str):
        """Create an alert"""
        alert = Alert(
            alert_type=alert_type,
            severity=severity,
            message=message
        )
        db.add(alert)
        db.commit()
        db.refresh(alert)
        
        logger.info(f"Alert created: {alert_type} - {severity}")
        return alert
    
    @staticmethod
    def get_active_alerts(db: Session) -> list:
        """Get all active (unresolved) alerts"""
        return db.query(Alert).filter(Alert.is_resolved == False).order_by(Alert.created_at.desc()).all()
    
    @staticmethod
    def resolve_alert(db: Session, alert_id: int):
        """Resolve an alert"""
        alert = db.query(Alert).filter(Alert.id == alert_id).first()
        
        if alert:
            alert.is_resolved = True
            alert.resolved_at = datetime.utcnow()
            db.commit()
            db.refresh(alert)
        
        return alert
