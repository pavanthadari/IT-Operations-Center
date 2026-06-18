from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import TicketCreate, TicketUpdate, TicketResponse
from app.services import TicketService
from typing import List

router = APIRouter(prefix="/api/tickets", tags=["tickets"])


@router.get("", response_model=dict)
def get_tickets(
    db: Session = Depends(get_db),
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    status: str = Query(None)
):
    """Get all tickets with pagination and optional filtering"""
    tickets, total = TicketService.get_all_tickets(db, skip=skip, limit=limit, status=status)
    
    return {
        "total": total,
        "skip": skip,
        "limit": limit,
        "tickets": tickets
    }


@router.post("", response_model=TicketResponse)
def create_ticket(
    ticket_data: TicketCreate,
    db: Session = Depends(get_db)
):
    """Create a new support ticket"""
    ticket = TicketService.create_ticket(db, ticket_data, user_id=None)
    return ticket


@router.get("/{ticket_id}", response_model=TicketResponse)
def get_ticket(
    ticket_id: int,
    db: Session = Depends(get_db)
):
    """Get a specific ticket by ID"""
    ticket = TicketService.get_ticket(db, ticket_id)
    
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    
    return ticket


@router.put("/{ticket_id}", response_model=TicketResponse)
def update_ticket(
    ticket_id: int,
    ticket_data: TicketUpdate,
    db: Session = Depends(get_db)
):
    """Update a ticket"""
    ticket = TicketService.update_ticket(db, ticket_id, ticket_data)
    
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    
    return ticket


@router.delete("/{ticket_id}")
def delete_ticket(
    ticket_id: int,
    db: Session = Depends(get_db)
):
    """Delete a ticket (soft delete by status)"""
    ticket = TicketService.get_ticket(db, ticket_id)
    
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    
    # Soft delete by setting status to closed
    from app.models import TicketStatus
    ticket.status = TicketStatus.CLOSED
    db.commit()
    
    return {"message": "Ticket deleted successfully"}
