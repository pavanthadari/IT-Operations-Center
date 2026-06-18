#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║     IT Operations Center - Quick Start Setup                ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo -e "${RED}✗ Docker is not installed. Please install Docker first.${NC}"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}✗ Docker Compose is not installed. Please install Docker Compose first.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Docker and Docker Compose found${NC}"
echo ""

# Navigate to project directory
cd "$(dirname "$0")" || exit 1

# Create .env files if they don't exist
echo -e "${BLUE}Setting up environment files...${NC}"

if [ ! -f "backend/.env" ]; then
    cp backend/.env.example backend/.env
    echo -e "${GREEN}✓ Created backend/.env${NC}"
else
    echo -e "${GREEN}✓ backend/.env already exists${NC}"
fi

if [ ! -f "frontend/.env" ]; then
    cp frontend/.env.example frontend/.env
    echo -e "${GREEN}✓ Created frontend/.env${NC}"
else
    echo -e "${GREEN}✓ frontend/.env already exists${NC}"
fi

echo ""
echo -e "${BLUE}Building and starting containers...${NC}"
echo ""

# Start Docker Compose
docker-compose up --build -d

echo ""
echo -e "${BLUE}Waiting for services to be ready...${NC}"
sleep 10

# Check if services are running
if docker-compose ps | grep -q "healthy\|running"; then
    echo ""
    echo -e "${GREEN}╔════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║              ✓ Services are running!                       ║${NC}"
    echo -e "${GREEN}╚════════════════════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${BLUE}Access the application at:${NC}"
    echo -e "  ${GREEN}Frontend:  http://localhost:3000${NC}"
    echo -e "  ${GREEN}Backend:   http://localhost:8000${NC}"
    echo -e "  ${GREEN}API Docs:  http://localhost:8000/docs${NC}"
    echo ""
    echo -e "${BLUE}Useful commands:${NC}"
    echo -e "  ${GREEN}View logs:${NC} docker-compose logs -f"
    echo -e "  ${GREEN}Stop:${NC}      docker-compose down"
    echo -e "  ${GREEN}Restart:${NC}   docker-compose restart"
    echo ""
else
    echo -e "${RED}✗ Services failed to start. Check logs with: docker-compose logs${NC}"
    exit 1
fi
