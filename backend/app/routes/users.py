from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import UserResponse, UserCreate
from app.services import UserService
from app.utils import hash_password
from typing import List

router = APIRouter(prefix="/api/users", tags=["users"])


@router.get("", response_model=dict)
def get_users(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 10
):
    """Get all users"""
    users, total = UserService.get_all_users(db, skip=skip, limit=limit)
    
    return {
        "total": total,
        "users": users
    }


@router.get("/{user_id}", response_model=UserResponse)
def get_user(
    user_id: int,
    db: Session = Depends(get_db)
):
    """Get a specific user"""
    user = UserService.get_user(db, user_id)
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return user


@router.post("", response_model=UserResponse)
def create_user(
    user_data: UserCreate,
    db: Session = Depends(get_db)
):
    """Create a new user"""
    # Check if user exists
    existing_user = UserService.get_user_by_email(db, user_data.email)
    
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    existing_username = UserService.get_user_by_username(db, user_data.username)
    
    if existing_username:
        raise HTTPException(status_code=400, detail="Username already taken")
    
    # Create user
    from app.models import User
    
    new_user = User(
        username=user_data.username,
        email=user_data.email,
        full_name=user_data.full_name,
        hashed_password=hash_password(user_data.password),
        role=user_data.role
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return new_user
